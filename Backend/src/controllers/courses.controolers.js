import { Course } from "../models/course.models.js";
import { CourseSyllabus } from "../models/courseSyllabus.models.js";
import { Chapter } from "../models/chapter.models.js";
import cloudinary from "../config/claudinary.js";
import fs from "fs";

const createCourse = async (req, res) => {
  // Keep track of created items for manual rollback in case of error
  const createdChapters = [];
  const createdSyllabuses = [];
  let createdCourse = null;

  try {
    console.log("--- createCourse Backend Log ---");
    console.log("req.body:", req.body);
    console.log("req.files:", req.files);
    // 1. Authorize user (Only Admins are allowed to create courses)
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized user: Admin access only" });
    }

    // 2. Extract and validate text fields
    const { 
      title, 
      description, 
      price, 
      discountPrice, 
      tag, 
      language, 
      duration, 
      level, 
      isPublished 
    } = req.body;

    if (
      [title, description, price, tag, language, duration]
        .some((field) => !field || String(field).trim() === "")
    ) {
      return res.status(400).json({ 
        success: false, 
        message: "Required course fields (title, description, price, tag, language, duration) are missing or empty" 
      });
    }

    // 3. Extract and validate uploaded files
    const imageFile = req.files?.image?.[0];
    const videoFile = req.files?.video?.[0];

    if (!imageFile) {
      return res.status(400).json({ success: false, message: "Course cover image is required" });
    }
    if (!videoFile) {
      return res.status(400).json({ success: false, message: "Course promo/intro video is required" });
    }

    // 3.5 Upload files to Cloudinary from local staged paths
    let imageUrl = "";
    let videoUrl = "";

    try {
      console.log("Reading cover image file from local path:", imageFile.path);
      const imageBuffer = fs.readFileSync(imageFile.path);
      const imageBase64 = `data:${imageFile.mimetype};base64,${imageBuffer.toString("base64")}`;

      console.log("Uploading cover image to Cloudinary (Base64)...");
      const imageUploadResult = await cloudinary.uploader.upload(imageBase64, {
        timeout: 120000,
      });
      imageUrl = imageUploadResult.secure_url;
      console.log("✅ Cover image uploaded successfully:", imageUrl);

      console.log("Reading promo video file from local path:", videoFile.path);
      const videoBuffer = fs.readFileSync(videoFile.path);
      const videoBase64 = `data:${videoFile.mimetype};base64,${videoBuffer.toString("base64")}`;

      console.log("Uploading promo video to Cloudinary (Base64)...");
      const videoUploadResult = await cloudinary.uploader.upload(videoBase64, {
        resource_type: "video",
        timeout: 120000,
      });
      videoUrl = videoUploadResult.secure_url;
      console.log("✅ Promo video uploaded successfully:", videoUrl);

    } catch (uploadError) {
      console.error("--- Cloudinary Upload Error Details ---");
      console.error("Error Keys:", Object.keys(uploadError));
      console.error("Error Message:", uploadError.message);
      console.error("Full Error Object:", uploadError);
      if (uploadError.error) {
        console.error("Nested error details:", uploadError.error);
      }
      if (uploadError.response) {
        console.error("Nested response details:", uploadError.response);
      }
      
      // Clean up local staged temp files
      try {
        if (fs.existsSync(imageFile.path)) fs.unlinkSync(imageFile.path);
        if (fs.existsSync(videoFile.path)) fs.unlinkSync(videoFile.path);
      } catch (cleanupErr) {
        console.error("Staged temp file cleanup failed:", cleanupErr);
      }

      return res.status(500).json({
        success: false,
        message: "Cloudinary media upload failed",
        error: uploadError.message || uploadError,
      });
    }

    // After uploading successfully, delete local staged temp files immediately
    try {
      if (fs.existsSync(imageFile.path)) fs.unlinkSync(imageFile.path);
      if (fs.existsSync(videoFile.path)) fs.unlinkSync(videoFile.path);
    } catch (cleanupErr) {
      console.error("Post-upload staged temp file cleanup failed:", cleanupErr);
    }

    // 4. Parse arrays and nested objects safely
    let requirements = [];
    if (req.body.requirements) {
      try {
        requirements = typeof req.body.requirements === "string"
          ? JSON.parse(req.body.requirements)
          : req.body.requirements;
      } catch (e) {
        requirements = Array.isArray(req.body.requirements) 
          ? req.body.requirements 
          : [req.body.requirements];
      }
    }

    let whatYouWillLearn = [];
    if (req.body.whatYouWillLearn) {
      try {
        whatYouWillLearn = typeof req.body.whatYouWillLearn === "string"
          ? JSON.parse(req.body.whatYouWillLearn)
          : req.body.whatYouWillLearn;
      } catch (e) {
        whatYouWillLearn = Array.isArray(req.body.whatYouWillLearn)
          ? req.body.whatYouWillLearn
          : [req.body.whatYouWillLearn];
      }
    }

    let syllabusData = [];
    if (req.body.syllabus) {
      try {
        syllabusData = typeof req.body.syllabus === "string"
          ? JSON.parse(req.body.syllabus)
          : req.body.syllabus;
      } catch (e) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid syllabus format. Must be a valid JSON array." 
        });
      }
    }

    // 5. Create Course document first
    createdCourse = await Course.create({
      owner: req.user._id,
      title,
      description,
      price: Number(price),
      discountPrice: Number(discountPrice) || 0,
      duration,
      language,
      tag,
      image: imageUrl,
      video: videoUrl,
      level: level || "Beginner",
      requirements,
      whatYouWillLearn,
      isPublished: String(isPublished) === "true",
      syllabus: [],
    });

    const finalSyllabusIds = [];

    // 6. Iterate through syllabus modules and create them
    if (Array.isArray(syllabusData)) {
      for (let mIndex = 0; mIndex < syllabusData.length; mIndex++) {
        const moduleItem = syllabusData[mIndex];
        
        if (!moduleItem.moduleTitle || String(moduleItem.moduleTitle).trim() === "") {
          throw new Error(`Module at index ${mIndex} is missing a moduleTitle`);
        }

        const createdChapterIdsForModule = [];

        // Create chapters inside this module
        if (Array.isArray(moduleItem.chapters)) {
          for (let cIndex = 0; cIndex < moduleItem.chapters.length; cIndex++) {
            const chapterItem = moduleItem.chapters[cIndex];

            if (!chapterItem.title || String(chapterItem.title).trim() === "") {
              throw new Error(`Chapter at index ${cIndex} in module "${moduleItem.moduleTitle}" is missing a title`);
            }
            if (!chapterItem.contentType) {
              throw new Error(`Chapter "${chapterItem.title}" is missing contentType`);
            }

            // Construct clean payload based on contentType to avoid Mongoose validation/casting issues
            const chapterPayload = {
              title: chapterItem.title,
              contentType: chapterItem.contentType,
              order: Number(chapterItem.order) || (cIndex + 1),
              isPreview: String(chapterItem.isPreview) === "true" || chapterItem.isPreview === true,
            };

            if (chapterItem.contentType === "recorded") {
              chapterPayload.recordedVideo = {
                url: chapterItem.recordedVideo?.url || "",
                duration: chapterItem.recordedVideo?.duration || "",
              };
            } else if (chapterItem.contentType === "live") {
              chapterPayload.liveSession = {};
              if (chapterItem.liveSession?.meetingLink) {
                chapterPayload.liveSession.meetingLink = chapterItem.liveSession.meetingLink;
              }
              if (chapterItem.liveSession?.startDate && String(chapterItem.liveSession.startDate).trim() !== "") {
                chapterPayload.liveSession.startDate = new Date(chapterItem.liveSession.startDate);
              }
              if (chapterItem.liveSession?.endDate && String(chapterItem.liveSession.endDate).trim() !== "") {
                chapterPayload.liveSession.endDate = new Date(chapterItem.liveSession.endDate);
              }
            } else if (chapterItem.contentType === "offline") {
              chapterPayload.offlineContent = {
                notes: chapterItem.offlineContent?.notes || "",
                pdfUrl: chapterItem.offlineContent?.pdfUrl || "",
              };
            }

            const chapterDoc = await Chapter.create(chapterPayload);

            createdChapters.push(chapterDoc._id);
            createdChapterIdsForModule.push(chapterDoc._id);
          }
        }

        // Create CourseSyllabus document linking to the course and created chapters
        const syllabusDoc = await CourseSyllabus.create({
          courseId: createdCourse._id,
          moduleTitle: moduleItem.moduleTitle,
          moduleDescription: moduleItem.moduleDescription || "",
          chapters: createdChapterIdsForModule,
          order: Number(moduleItem.order) || (mIndex + 1),
        });

        createdSyllabuses.push(syllabusDoc._id);
        finalSyllabusIds.push(syllabusDoc._id);
      }
    }

    // 7. Update Course with the syllabus references
    createdCourse.syllabus = finalSyllabusIds;
    await createdCourse.save();

    // 8. Fetch fully populated course detail to return to user
    const fullyPopulatedCourse = await Course.findById(createdCourse._id)
      .populate({
        path: "syllabus",
        options: { sort: { order: 1 } },
        populate: {
          path: "chapters",
          model: "Chapter",
          options: { sort: { order: 1 } }
        }
      });

    return res.status(201).json({
      success: true,
      message: "Course created successfully with all syllabus modules and chapters",
      course: fullyPopulatedCourse,
    });

  } catch (error) {
    console.error("Error in createCourse controller:", error);

    // Rollback: delete any created records to prevent orphaned documents and maintain database consistency
    console.log("Rolling back created course items due to error...");
    try {
      for (const chapterId of createdChapters) {
        await Chapter.findByIdAndDelete(chapterId);
      }
      for (const syllabusId of createdSyllabuses) {
        await CourseSyllabus.findByIdAndDelete(syllabusId);
      }
      if (createdCourse) {
        await Course.findByIdAndDelete(createdCourse._id);
      }
      console.log("Rollback completed successfully.");
    } catch (cleanupError) {
      console.error("Critical error during rollback cleanup:", cleanupError);
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error during course creation",
      error: error.message,
    });
  }
};

const getCourses = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const query = {};
    if (req.query.isPublished) {
      query.isPublished = req.query.isPublished === "true";
    }

    const totalCourses = await Course.countDocuments(query);
    const totalPages = Math.ceil(totalCourses / limit);

    const courses = await Course.find(query)
      .populate("owner", "firstName lastName email")
      .populate({
        path: "syllabus",
        options: { sort: { order: 1 } },
        populate: {
          path: "chapters",
          model: "Chapter",
          options: { sort: { order: 1 } }
        }
      })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      courses,
      pagination: {
        totalCourses,
        totalPages,
        currentPage: page,
        limit,
      },
    });
  } catch (error) {
    console.error("Error in getCourses controller:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    const course = await Course.findById(id)
      .populate("owner", "firstName lastName email")
      .populate({
        path: "syllabus",
        options: { sort: { order: 1 } },
        populate: {
          path: "chapters",
          model: "Chapter",
          options: { sort: { order: 1 } }
        }
      });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    return res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    console.error("Error in getCourseById controller:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

const updateCourse = async (req, res) => {
  const { id } = req.params;
  const createdChapters = [];
  const createdSyllabuses = [];

  try {
    console.log("--- updateCourse Backend Log ---");
    console.log("req.body:", req.body);
    console.log("req.files:", req.files);

    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized user: Admin access only" });
    }

    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    const { 
      title, 
      description, 
      price, 
      discountPrice, 
      tag, 
      language, 
      duration, 
      level, 
      isPublished 
    } = req.body;

    if (
      [title, description, price, tag, language, duration]
        .some((field) => !field || String(field).trim() === "")
    ) {
      return res.status(400).json({ 
        success: false, 
        message: "Required course fields (title, description, price, tag, language, duration) are missing or empty" 
      });
    }

    const imageFile = req.files?.image?.[0];
    const videoFile = req.files?.video?.[0];

    let imageUrl = course.image;
    let videoUrl = course.video;

    // Optional Image upload
    if (imageFile) {
      try {
        console.log("Reading new cover image file from local path:", imageFile.path);
        const imageBuffer = fs.readFileSync(imageFile.path);
        const imageBase64 = `data:${imageFile.mimetype};base64,${imageBuffer.toString("base64")}`;

        console.log("Uploading cover image to Cloudinary (Base64)...");
        const imageUploadResult = await cloudinary.uploader.upload(imageBase64, {
          timeout: 120000,
        });
        imageUrl = imageUploadResult.secure_url;
        console.log("✅ Cover image updated successfully:", imageUrl);
      } catch (uploadError) {
        console.error("Cloudinary Image upload error:", uploadError);
        try {
          if (fs.existsSync(imageFile.path)) fs.unlinkSync(imageFile.path);
        } catch (err) {}
        return res.status(500).json({
          success: false,
          message: "Cloudinary image upload failed",
          error: uploadError.message || uploadError,
        });
      }

      try {
        if (fs.existsSync(imageFile.path)) fs.unlinkSync(imageFile.path);
      } catch (cleanupErr) {}
    }

    // Optional Video upload
    if (videoFile) {
      try {
        console.log("Reading new promo video file from local path:", videoFile.path);
        const videoBuffer = fs.readFileSync(videoFile.path);
        const videoBase64 = `data:${videoFile.mimetype};base64,${videoBuffer.toString("base64")}`;

        console.log("Uploading promo video to Cloudinary (Base64)...");
        const videoUploadResult = await cloudinary.uploader.upload(videoBase64, {
          resource_type: "video",
          timeout: 120000,
        });
        videoUrl = videoUploadResult.secure_url;
        console.log("✅ Promo video updated successfully:", videoUrl);
      } catch (uploadError) {
        console.error("Cloudinary Video upload error:", uploadError);
        try {
          if (fs.existsSync(videoFile.path)) fs.unlinkSync(videoFile.path);
        } catch (err) {}
        return res.status(500).json({
          success: false,
          message: "Cloudinary video upload failed",
          error: uploadError.message || uploadError,
        });
      }

      try {
        if (fs.existsSync(videoFile.path)) fs.unlinkSync(videoFile.path);
      } catch (cleanupErr) {}
    }

    // Parse requirements & whatYouWillLearn
    let requirements = [];
    if (req.body.requirements) {
      try {
        requirements = typeof req.body.requirements === "string"
          ? JSON.parse(req.body.requirements)
          : req.body.requirements;
      } catch (e) {
        requirements = Array.isArray(req.body.requirements) 
          ? req.body.requirements 
          : [req.body.requirements];
      }
    }

    let whatYouWillLearn = [];
    if (req.body.whatYouWillLearn) {
      try {
        whatYouWillLearn = typeof req.body.whatYouWillLearn === "string"
          ? JSON.parse(req.body.whatYouWillLearn)
          : req.body.whatYouWillLearn;
      } catch (e) {
        whatYouWillLearn = Array.isArray(req.body.whatYouWillLearn)
          ? req.body.whatYouWillLearn
          : [req.body.whatYouWillLearn];
      }
    }

    let syllabusData = [];
    if (req.body.syllabus) {
      try {
        syllabusData = typeof req.body.syllabus === "string"
          ? JSON.parse(req.body.syllabus)
          : req.body.syllabus;
      } catch (e) {
        return res.status(400).json({ 
          success: false, 
          message: "Invalid syllabus format. Must be a valid JSON array." 
        });
      }
    }

    // Fetch existing syllabus modules and chapters to identify deleted items
    const existingSyllabuses = await CourseSyllabus.find({ courseId: id });
    const existingSyllabusIds = existingSyllabuses.map(s => s._id.toString());
    const existingChapterIds = [];
    for (const syllabusModule of existingSyllabuses) {
      if (syllabusModule.chapters) {
        for (const chapId of syllabusModule.chapters) {
          existingChapterIds.push(chapId.toString());
        }
      }
    }

    const finalSyllabusIds = [];
    const processedChapterIds = [];

    // Iterate through syllabus modules and save/update them
    if (Array.isArray(syllabusData)) {
      for (let mIndex = 0; mIndex < syllabusData.length; mIndex++) {
        const moduleItem = syllabusData[mIndex];
        
        if (!moduleItem.moduleTitle || String(moduleItem.moduleTitle).trim() === "") {
          throw new Error(`Module at index ${mIndex} is missing a moduleTitle`);
        }

        const chapterIdsForModule = [];

        // Create/Update chapters inside this module
        if (Array.isArray(moduleItem.chapters)) {
          for (let cIndex = 0; cIndex < moduleItem.chapters.length; cIndex++) {
            const chapterItem = moduleItem.chapters[cIndex];

            if (!chapterItem.title || String(chapterItem.title).trim() === "") {
              throw new Error(`Chapter at index ${cIndex} in module "${moduleItem.moduleTitle}" is missing a title`);
            }
            if (!chapterItem.contentType) {
              throw new Error(`Chapter "${chapterItem.title}" is missing contentType`);
            }

            const chapterPayload = {
              title: chapterItem.title,
              contentType: chapterItem.contentType,
              order: Number(chapterItem.order) || (cIndex + 1),
              isPreview: String(chapterItem.isPreview) === "true" || chapterItem.isPreview === true,
            };

            if (chapterItem.contentType === "recorded") {
              chapterPayload.recordedVideo = {
                url: chapterItem.recordedVideo?.url || "",
                duration: chapterItem.recordedVideo?.duration || "",
              };
            } else if (chapterItem.contentType === "live") {
              chapterPayload.liveSession = {};
              if (chapterItem.liveSession?.meetingLink) {
                chapterPayload.liveSession.meetingLink = chapterItem.liveSession.meetingLink;
              }
              if (chapterItem.liveSession?.startDate && String(chapterItem.liveSession.startDate).trim() !== "") {
                chapterPayload.liveSession.startDate = new Date(chapterItem.liveSession.startDate);
              }
              if (chapterItem.liveSession?.endDate && String(chapterItem.liveSession.endDate).trim() !== "") {
                chapterPayload.liveSession.endDate = new Date(chapterItem.liveSession.endDate);
              }
            } else if (chapterItem.contentType === "offline") {
              chapterPayload.offlineContent = {
                notes: chapterItem.offlineContent?.notes || "",
                pdfUrl: chapterItem.offlineContent?.pdfUrl || "",
              };
            }

            let chapterDoc;
            // If it's an existing chapter, update it
            if (chapterItem._id && existingChapterIds.includes(chapterItem._id.toString())) {
              chapterDoc = await Chapter.findById(chapterItem._id);
              if (chapterDoc) {
                chapterDoc.title = chapterPayload.title;
                chapterDoc.contentType = chapterPayload.contentType;
                chapterDoc.order = chapterPayload.order;
                chapterDoc.isPreview = chapterPayload.isPreview;

                // Reset dynamic content fields in document
                chapterDoc.recordedVideo = undefined;
                chapterDoc.liveSession = undefined;
                chapterDoc.offlineContent = undefined;

                if (chapterItem.contentType === "recorded") {
                  chapterDoc.recordedVideo = chapterPayload.recordedVideo;
                } else if (chapterItem.contentType === "live") {
                  chapterDoc.liveSession = chapterPayload.liveSession;
                } else if (chapterItem.contentType === "offline") {
                  chapterDoc.offlineContent = chapterPayload.offlineContent;
                }
                await chapterDoc.save();
              }
            } else {
              // Create a new chapter
              chapterDoc = await Chapter.create(chapterPayload);
              createdChapters.push(chapterDoc._id);
            }

            if (chapterDoc) {
              chapterIdsForModule.push(chapterDoc._id);
              processedChapterIds.push(chapterDoc._id.toString());
            }
          }
        }

        let syllabusDoc;
        const syllabusPayload = {
          moduleTitle: moduleItem.moduleTitle,
          moduleDescription: moduleItem.moduleDescription || "",
          chapters: chapterIdsForModule,
          order: Number(moduleItem.order) || (mIndex + 1),
        };

        // If it's an existing module, update it
        if (moduleItem._id && existingSyllabusIds.includes(moduleItem._id.toString())) {
          syllabusDoc = await CourseSyllabus.findByIdAndUpdate(
            moduleItem._id,
            syllabusPayload,
            { new: true }
          );
        } else {
          // Create new CourseSyllabus document
          syllabusPayload.courseId = id;
          syllabusDoc = await CourseSyllabus.create(syllabusPayload);
          createdSyllabuses.push(syllabusDoc._id);
        }

        if (syllabusDoc) {
          finalSyllabusIds.push(syllabusDoc._id);
        }
      }
    }

    // Identify deleted modules and chapters to clean them up from DB
    const finalSyllabusIdStrings = finalSyllabusIds.map(s => s.toString());
    const deletedSyllabusIds = existingSyllabusIds.filter(sid => !finalSyllabusIdStrings.includes(sid));
    const deletedChapterIds = existingChapterIds.filter(cid => !processedChapterIds.includes(cid));

    for (const dChapId of deletedChapterIds) {
      await Chapter.findByIdAndDelete(dChapId);
    }
    for (const dSylId of deletedSyllabusIds) {
      await CourseSyllabus.findByIdAndDelete(dSylId);
    }

    // Update Course with new values
    course.title = title;
    course.description = description;
    course.price = Number(price);
    course.discountPrice = Number(discountPrice) || 0;
    course.duration = duration;
    course.language = language;
    course.tag = tag;
    course.image = imageUrl;
    course.video = videoUrl;
    course.level = level || "Beginner";
    course.requirements = requirements;
    course.whatYouWillLearn = whatYouWillLearn;
    course.isPublished = String(isPublished) === "true";
    course.syllabus = finalSyllabusIds;
    
    await course.save();

    const fullyPopulatedCourse = await Course.findById(id)
      .populate({
        path: "syllabus",
        options: { sort: { order: 1 } },
        populate: {
          path: "chapters",
          model: "Chapter",
          options: { sort: { order: 1 } }
        }
      });

    return res.status(200).json({
      success: true,
      message: "Course updated successfully",
      course: fullyPopulatedCourse,
    });

  } catch (error) {
    console.error("Error in updateCourse controller:", error);

    // Rollback ONLY newly created items during this failed request to keep consistency
    try {
      for (const chapterId of createdChapters) {
        await Chapter.findByIdAndDelete(chapterId);
      }
      for (const syllabusId of createdSyllabuses) {
        await CourseSyllabus.findByIdAndDelete(syllabusId);
      }
    } catch (cleanupError) {
      console.error("Error cleaning up created items during update fail:", cleanupError);
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error during course update",
      error: error.message,
    });
  }
};

const deleteCourse = async (req, res) => {
  const { id } = req.params;
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized user: Admin access only" });
    }

    const course = await Course.findById(id);
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    // Find and delete syllabus modules and their chapters
    const syllabusModules = await CourseSyllabus.find({ courseId: id });
    const chapterIds = [];
    for (const syllabusModule of syllabusModules) {
      if (syllabusModule.chapters) {
        for (const chapId of syllabusModule.chapters) {
          chapterIds.push(chapId);
        }
      }
    }

    if (chapterIds.length > 0) {
      await Chapter.deleteMany({ _id: { $in: chapterIds } });
    }

    await CourseSyllabus.deleteMany({ courseId: id });
    await Course.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Course and associated syllabus modules and chapters deleted successfully",
    });

  } catch (error) {
    console.error("Error in deleteCourse controller:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error during course deletion",
      error: error.message,
    });
  }
};

export { createCourse, getCourses, getCourseById, updateCourse, deleteCourse };