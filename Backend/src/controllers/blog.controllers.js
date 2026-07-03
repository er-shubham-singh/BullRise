import { Blog } from "../models/blog.models.js";
import cloudinary from "../config/claudinary.js";
import fs from "fs";

const normalizeSlug = (value) => {
  return String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
};

const createExcerpt = (content, fallback = "") => {
  const plainText = String(content || fallback || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plainText) return "";
  return plainText.length > 160 ? `${plainText.slice(0, 157)}...` : plainText;
};

const createMetaTitle = (title, metaTitle) => {
  return String(metaTitle || title || "").trim();
};

const createMetaDescription = (metaDescription, excerpt, content) => {
  const fallbackText = excerpt || createExcerpt(content, "");
  return String(metaDescription || fallbackText || "").trim();
};

const createMetaKeywords = (metaKeywords, category) => {
  const keywords = [metaKeywords, category].filter(Boolean).join(", ");
  return String(keywords).trim();
};

// Create a new blog post
export const createBlog = async (req, res) => {
  try {
    // 1. Authenticate user
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized: Admin access only" });
    }

    // 2. Extract input fields
    const { 
      title, 
      slug, 
      content, 
      excerpt, 
      metaTitle, 
      metaDescription, 
      metaKeywords, 
      authorName, 
      readTime, 
      type, 
      category, 
      status 
    } = req.body;

    if (!title || !content || !type) {
      return res.status(400).json({ 
        success: false, 
        message: "Required blog fields (title, content, type) are missing or empty" 
      });
    }

    const normalizedSlug = normalizeSlug(slug || title);
    if (!normalizedSlug) {
      return res.status(400).json({
        success: false,
        message: "A valid slug is required"
      });
    }

    // Check if slug is unique
    const existingBlog = await Blog.findOne({ slug: normalizedSlug });
    if (existingBlog) {
      return res.status(400).json({ success: false, message: "A blog post with this slug already exists" });
    }

    // 3. Upload image if present
    let imageUrl = "";
    const imageFile = req.files?.image?.[0];

    if (imageFile) {
      try {
        const imageBuffer = fs.readFileSync(imageFile.path);
        const imageBase64 = `data:${imageFile.mimetype};base64,${imageBuffer.toString("base64")}`;
        
        const imageUploadResult = await cloudinary.uploader.upload(imageBase64, {
          timeout: 120000,
        });
        imageUrl = imageUploadResult.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Blog Image Upload Error:", uploadError);
      } finally {
        // Clean up local temp file
        if (fs.existsSync(imageFile.path)) {
          fs.unlinkSync(imageFile.path);
        }
      }
    }

    const finalExcerpt = excerpt || createExcerpt(content, "");
    const finalMetaTitle = createMetaTitle(title, metaTitle);
    const finalMetaDescription = createMetaDescription(metaDescription, finalExcerpt, content);
    const finalMetaKeywords = createMetaKeywords(metaKeywords, category);

    // 4. Create Blog
    const newBlog = await Blog.create({
      title,
      slug: normalizedSlug,
      content,
      excerpt: finalExcerpt,
      metaTitle: finalMetaTitle,
      metaDescription: finalMetaDescription,
      metaKeywords: finalMetaKeywords,
      image: imageUrl,
      authorName: authorName || "Admin",
      readTime: readTime || "5 min read",
      type: type.toLowerCase(),
      category: category || "Technology",
      status: status || "published"
    });

    return res.status(201).json({
      success: true,
      message: "Blog post created successfully",
      blog: newBlog
    });

  } catch (error) {
    console.error("Create Blog Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to create blog post",
      error: error.message
    });
  }
};

// Get all blog posts (with optional category and type filtering)
export const getBlogs = async (req, res) => {
  try {
    const { type, category, status } = req.query;
    const filter = {};

    if (type) {
      filter.type = type.toLowerCase();
    }
    if (category) {
      filter.category = category;
    }
    
    // Default to published unless requesting admin views
    if (status && status !== "all") {
      filter.status = status;
    } else if (!status) {
      filter.status = "published";
    }

    const blogs = await Blog.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: blogs.length,
      blogs
    });

  } catch (error) {
    console.error("Get Blogs Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blogs",
      error: error.message
    });
  }
};

// Get single blog post by Slug
export const getBlogBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const blog = await Blog.findOne({ slug: slug.toLowerCase() });

    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    return res.status(200).json({
      success: true,
      blog
    });

  } catch (error) {
    console.error("Get Blog By Slug Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog post",
      error: error.message
    });
  }
};

// Get single blog post by ID
export const getBlogById = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    return res.status(200).json({
      success: true,
      blog
    });

  } catch (error) {
    console.error("Get Blog By ID Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch blog post",
      error: error.message
    });
  }
};

// Update an existing blog post
export const updateBlog = async (req, res) => {
  try {
    // 1. Authenticate user
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized: Admin access only" });
    }

    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    // 2. Extract fields
    const { 
      title, 
      slug, 
      content, 
      excerpt, 
      metaTitle, 
      metaDescription, 
      metaKeywords, 
      authorName, 
      readTime, 
      type, 
      category, 
      status 
    } = req.body;

    const nextSlug = normalizeSlug(slug || title || blog.slug);

    // Check slug uniqueness if changed
    if (nextSlug && nextSlug !== blog.slug) {
      const existingBlog = await Blog.findOne({ slug: nextSlug });
      if (existingBlog) {
        return res.status(400).json({ success: false, message: "A blog post with this slug already exists" });
      }
      blog.slug = nextSlug;
    }

    // 3. Upload new image if present
    let imageUrl = blog.image;
    const imageFile = req.files?.image?.[0];

    if (imageFile) {
      try {
        const imageBuffer = fs.readFileSync(imageFile.path);
        const imageBase64 = `data:${imageFile.mimetype};base64,${imageBuffer.toString("base64")}`;
        
        const imageUploadResult = await cloudinary.uploader.upload(imageBase64, {
          timeout: 120000,
        });
        imageUrl = imageUploadResult.secure_url;
      } catch (uploadError) {
        console.error("Cloudinary Blog Image Upload Error:", uploadError);
      } finally {
        // Clean up local temp file
        if (fs.existsSync(imageFile.path)) {
          fs.unlinkSync(imageFile.path);
        }
      }
    }

    const finalExcerpt = excerpt !== undefined ? excerpt : createExcerpt(content || blog.content, blog.excerpt || "");
    const finalMetaTitle = metaTitle !== undefined ? metaTitle : createMetaTitle(title || blog.title, blog.metaTitle || "");
    const finalMetaDescription = metaDescription !== undefined ? metaDescription : createMetaDescription(blog.metaDescription || "", finalExcerpt, content || blog.content);
    const finalMetaKeywords = metaKeywords !== undefined ? metaKeywords : createMetaKeywords(blog.metaKeywords || "", category || blog.category);

    // 4. Update fields
    if (title) blog.title = title;
    if (content) blog.content = content;
    blog.excerpt = finalExcerpt;
    blog.metaTitle = finalMetaTitle;
    blog.metaDescription = finalMetaDescription;
    blog.metaKeywords = finalMetaKeywords;
    if (imageFile) blog.image = imageUrl;
    if (authorName) blog.authorName = authorName;
    if (readTime) blog.readTime = readTime;
    if (type) blog.type = type.toLowerCase();
    if (category) blog.category = category;
    if (status) blog.status = status;

    await blog.save();

    return res.status(200).json({
      success: true,
      message: "Blog post updated successfully",
      blog
    });

  } catch (error) {
    console.error("Update Blog Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to update blog post",
      error: error.message
    });
  }
};

// Delete a blog post
export const deleteBlog = async (req, res) => {
  try {
    // 1. Authenticate user
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Authentication required" });
    }

    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized: Admin access only" });
    }

    const { id } = req.params;
    const blog = await Blog.findById(id);

    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog post not found" });
    }

    await Blog.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Blog post deleted successfully"
    });

  } catch (error) {
    console.error("Delete Blog Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete blog post",
      error: error.message
    });
  }
};
