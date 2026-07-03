"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import api from "@/config/api";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { 
  Plus, 
  Trash, 
  Edit,
  LogOut, 
  Upload, 
  LayoutDashboard, 
  BookOpen, 
  PlusCircle, 
  Search, 
  Video, 
  Link2, 
  Calendar, 
  FileText, 
  CheckCircle, 
  AlertCircle,
  DollarSign,
  Users,
  Compass,
  FileSpreadsheet,
  X,
  Sparkles,
  Clock,
  Globe,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Eye
} from "lucide-react";

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const router = useRouter();

  // Tab control: "dashboard", "courses", "create"
  const [activeTab, setActiveTab] = useState("dashboard");
  const [courses, setCourses] = useState([]);
  const [coursesLoading, setCoursesLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  // Modal states for viewing details
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [isEnrollmentModalOpen, setIsEnrollmentModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);

  // Create Course form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [tag, setTag] = useState("");
  const [language, setLanguage] = useState("English");
  const [duration, setDuration] = useState("");
  const [level, setLevel] = useState("Beginner");
  const [isPublished, setIsPublished] = useState(false);

  // Requirements & What You Will Learn tags list
  const [reqInput, setReqInput] = useState("");
  const [requirements, setRequirements] = useState([]);
  const [learnInput, setLearnInput] = useState("");
  const [whatYouWillLearn, setWhatYouWillLearn] = useState([]);

  // File Upload State
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);

  // Syllabus state
  const [syllabus, setSyllabus] = useState([]);

  // Blogs states
  const [blogs, setBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(false);
  const [activeBlogSubTab, setActiveBlogSubTab] = useState("bullrise");
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [blogSubmitLoading, setBlogSubmitLoading] = useState(false);
  const [blogFormStatus, setBlogFormStatus] = useState(null);

  // Blog form fields
  const [editingBlogId, setEditingBlogId] = useState(null);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogSlug, setBlogSlug] = useState("");
  const [blogContent, setBlogContent] = useState("");
  const [blogExcerpt, setBlogExcerpt] = useState("");
  const [blogMetaTitle, setBlogMetaTitle] = useState("");
  const [blogMetaDescription, setBlogMetaDescription] = useState("");
  const [blogMetaKeywords, setBlogMetaKeywords] = useState("");
  const [blogAuthorName, setBlogAuthorName] = useState("Admin");
  const [blogReadTime, setBlogReadTime] = useState("5 min read");
  const [blogCategory, setBlogCategory] = useState("Technology");
  const [blogStatus, setBlogStatus] = useState("published");
  const [blogImageFile, setBlogImageFile] = useState(null);
  const [blogImagePreview, setBlogImagePreview] = useState(null);

  // Fetch blogs from DB
  const fetchBlogs = async () => {
    setBlogsLoading(true);
    try {
      const res = await api.get("/blogs?status=all");
      if (res.data?.success) {
        setBlogs(res.data.blogs || []);
      }
    } catch (err) {
      console.error("Error fetching blogs:", err);
    } finally {
      setBlogsLoading(false);
    }
  };

  const handleStartNewBlog = () => {
    setEditingBlogId(null);
    setBlogTitle("");
    setBlogSlug("");
    setBlogContent("");
    setBlogExcerpt("");
    setBlogMetaTitle("");
    setBlogMetaDescription("");
    setBlogMetaKeywords("");
    setBlogAuthorName("Admin");
    setBlogReadTime("5 min read");
    setBlogCategory("Technology");
    setBlogStatus("published");
    setBlogImageFile(null);
    setBlogImagePreview(null);
    setBlogFormStatus(null);
    setIsBlogModalOpen(true);
  };

  const handleEditBlogClick = (blog) => {
    setEditingBlogId(blog._id);
    setBlogTitle(blog.title || "");
    setBlogSlug(blog.slug || "");
    setBlogContent(blog.content || "");
    setBlogExcerpt(blog.excerpt || "");
    setBlogMetaTitle(blog.metaTitle || "");
    setBlogMetaDescription(blog.metaDescription || "");
    setBlogMetaKeywords(blog.metaKeywords || "");
    setBlogAuthorName(blog.authorName || "Admin");
    setBlogReadTime(blog.readTime || "5 min read");
    setBlogCategory(blog.category || "Technology");
    setBlogStatus(blog.status || "published");
    setBlogImageFile(null);
    setBlogImagePreview(blog.image || null);
    setBlogFormStatus(null);
    setIsBlogModalOpen(true);
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    if (!blogTitle.trim() || !blogSlug.trim() || !blogContent.trim()) {
      setBlogFormStatus({ success: false, message: "Title, Slug, and Content are required fields." });
      return;
    }

    setBlogSubmitLoading(true);
    setBlogFormStatus(null);

    try {
      const safeTitle = blogTitle.trim();
      const safeSlug = (blogSlug.trim() || safeTitle)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");
      const safeExcerpt = (blogExcerpt.trim() || (blogContent.trim().length > 160 ? `${blogContent.trim().slice(0, 157)}...` : blogContent.trim()));
      const safeMetaTitle = blogMetaTitle.trim() || safeTitle;
      const safeMetaDescription = blogMetaDescription.trim() || safeExcerpt;
      const safeMetaKeywords = blogMetaKeywords.trim() || `${blogCategory} ${activeBlogSubTab}`;

      const formData = new FormData();
      formData.append("title", safeTitle);
      formData.append("slug", safeSlug);
      formData.append("content", blogContent.trim());
      formData.append("excerpt", safeExcerpt);
      formData.append("metaTitle", safeMetaTitle);
      formData.append("metaDescription", safeMetaDescription);
      formData.append("metaKeywords", safeMetaKeywords);
      formData.append("authorName", blogAuthorName);
      formData.append("readTime", blogReadTime);
      formData.append("type", activeBlogSubTab);
      formData.append("category", blogCategory);
      formData.append("status", blogStatus);
      if (blogImageFile) {
        formData.append("image", blogImageFile);
      }

      let res;
      if (editingBlogId) {
        res = await api.put(`/blogs/${editingBlogId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      } else {
        res = await api.post("/blogs/create", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
      }

      if (res.data?.success) {
        setBlogFormStatus({ success: true, message: editingBlogId ? "Blog updated successfully!" : "Blog created successfully!" });
        fetchBlogs();
        setTimeout(() => {
          setIsBlogModalOpen(false);
          setBlogFormStatus(null);
        }, 1500);
      } else {
        setBlogFormStatus({ success: false, message: res.data?.message || "Failed to save blog" });
      }
    } catch (err) {
      console.error(err);
      setBlogFormStatus({
        success: false,
        message: err.response?.data?.message || "An error occurred during saving blog post",
      });
    } finally {
      setBlogSubmitLoading(false);
    }
  };

  const handleDeleteBlog = async (blogId) => {
    if (!window.confirm("Are you sure you want to delete this blog post?")) {
      return;
    }
    try {
      const res = await api.delete(`/blogs/${blogId}`);
      if (res.data?.success) {
        alert("Blog post deleted successfully!");
        fetchBlogs();
      }
    } catch (err) {
      console.error("Error deleting blog:", err);
      alert(err.response?.data?.message || "Failed to delete blog post");
    }
  };

  // Submit Feedback Status
  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Stepper state
  const [createStep, setCreateStep] = useState(1);
  const [collapsedModules, setCollapsedModules] = useState({});
  const [editingCourseId, setEditingCourseId] = useState(null);

  const isStepValid = (stepNum) => {
    if (stepNum === 1) {
      return (
        title.trim() !== "" &&
        description.trim() !== "" &&
        price.trim() !== "" &&
        duration.trim() !== "" &&
        tag.trim() !== ""
      );
    }
    if (stepNum === 2) {
      return true; // Requirements and outcomes are optional
    }
    if (stepNum === 3) {
      return editingCourseId ? true : (imageFile !== null && videoFile !== null);
    }
    return true;
  };

  const handleNextStep = () => {
    if (isStepValid(createStep)) {
      setCreateStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const handlePrevStep = () => {
    setCreateStep((prev) => Math.max(prev - 1, 1));
  };

  // Router guard
  useEffect(() => {
    if (!loading) {
      if (!user || !user.isAdmin) {
        router.push("/login");
      }
    }
  }, [user, loading, router]);

  // Fetch courses from DB
  const [enrollments, setEnrollments] = useState([]);
  const [enrollmentsLoading, setEnrollmentsLoading] = useState(false);

  const fetchEnrollments = async () => {
    setEnrollmentsLoading(true);
    try {
      const res = await api.get("/payments/admin/enrollments");
      if (res.data?.success) {
        setEnrollments(res.data.enrollments || []);
      }
    } catch (err) {
      console.error("Error fetching enrollments:", err);
    } finally {
      setEnrollmentsLoading(false);
    }
  };

  const fetchCourses = async () => {
    setCoursesLoading(true);
    try {
      const res = await api.get("/courses");
      if (res.data?.success) {
        setCourses(res.data.courses || []);
      }
    } catch (err) {
      console.error("Error fetching courses:", err);
    } finally {
      setCoursesLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.isAdmin) {
      fetchCourses();
      fetchEnrollments();
      fetchBlogs();
    }
  }, [user]);

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
    if (tabName === "enrollments" || tabName === "dashboard") {
      fetchEnrollments();
      fetchCourses();
    }
    if (tabName === "blogs") {
      fetchBlogs();
    }
    if (tabName !== "create") {
      setEditingCourseId(null);
      setTitle("");
      setDescription("");
      setPrice("");
      setDiscountPrice("");
      setTag("");
      setLanguage("English");
      setDuration("");
      setLevel("Beginner");
      setIsPublished(false);
      setRequirements([]);
      setWhatYouWillLearn([]);
      setImageFile(null);
      setImagePreview(null);
      setVideoFile(null);
      setVideoPreview(null);
      setSyllabus([]);
      setCreateStep(1);
      setCollapsedModules({});
    }
  };

  const handleStartNewCourse = () => {
    setEditingCourseId(null);
    setTitle("");
    setDescription("");
    setPrice("");
    setDiscountPrice("");
    setTag("");
    setLanguage("English");
    setDuration("");
    setLevel("Beginner");
    setIsPublished(false);
    setRequirements([]);
    setWhatYouWillLearn([]);
    setImageFile(null);
    setImagePreview(null);
    setVideoFile(null);
    setVideoPreview(null);
    setSyllabus([]);
    setCreateStep(1);
    setCollapsedModules({});
    setActiveTab("create");
  };

  const handleEditCourse = (course) => {
    setEditingCourseId(course._id);
    setTitle(course.title || "");
    setDescription(course.description || "");
    setPrice(String(course.price || ""));
    setDiscountPrice(String(course.discountPrice || ""));
    setTag(course.tag || "");
    setLanguage(course.language || "English");
    setDuration(course.duration || "");
    setLevel(course.level || "Beginner");
    setIsPublished(course.isPublished || false);
    setRequirements(course.requirements || []);
    setWhatYouWillLearn(course.whatYouWillLearn || []);
    
    setImageFile(null);
    setImagePreview(course.image || null);
    setVideoFile(null);
    setVideoPreview(course.video || null);

    const mappedSyllabus = (course.syllabus || []).map((moduleItem, mIdx) => ({
      _id: moduleItem._id,
      moduleTitle: moduleItem.moduleTitle || "",
      moduleDescription: moduleItem.moduleDescription || "",
      order: moduleItem.order || (mIdx + 1),
      chapters: (moduleItem.chapters || []).map((chap, cIdx) => ({
        _id: chap._id,
        title: chap.title || "",
        contentType: chap.contentType || "recorded",
        order: chap.order || (cIdx + 1),
        isPreview: chap.isPreview || false,
        recordedVideo: {
          url: chap.recordedVideo?.url || "",
          duration: chap.recordedVideo?.duration || "",
        },
        liveSession: {
          meetingLink: chap.liveSession?.meetingLink || "",
          startDate: chap.liveSession?.startDate ? new Date(chap.liveSession.startDate).toISOString().slice(0, 16) : "",
          endDate: chap.liveSession?.endDate ? new Date(chap.liveSession.endDate).toISOString().slice(0, 16) : "",
        },
        offlineContent: {
          notes: chap.offlineContent?.notes || "",
          pdfUrl: chap.offlineContent?.pdfUrl || "",
        },
      })),
    }));

    setSyllabus(mappedSyllabus);
    setCreateStep(1);
    setCollapsedModules({});
    setActiveTab("create");
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm("Are you sure you want to permanently delete this course? This action cannot be undone.")) {
      try {
        const res = await api.delete(`/courses/${courseId}`);
        if (res.data?.success) {
          alert("Course deleted successfully!");
          await fetchCourses();
        } else {
          alert(res.data?.message || "Failed to delete course");
        }
      } catch (err) {
        console.error("Error deleting course:", err);
        alert(err.response?.data?.message || "An error occurred during course deletion");
      }
    }
  };

  if (loading || !user || !user.isAdmin) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-text-main transition-colors duration-300">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-text-desc text-sm">Verifying authorization...</p>
      </div>
    );
  }

  // --- Handlers for Lists ---
  const addRequirement = () => {
    if (reqInput.trim()) {
      setRequirements([...requirements, reqInput.trim()]);
      setReqInput("");
    }
  };

  const removeRequirement = (index) => {
    setRequirements(requirements.filter((_, idx) => idx !== index));
  };

  const addLearnItem = () => {
    if (learnInput.trim()) {
      setWhatYouWillLearn([...whatYouWillLearn, learnInput.trim()]);
      setLearnInput("");
    }
  };

  const removeLearnItem = (index) => {
    setWhatYouWillLearn(whatYouWillLearn.filter((_, idx) => idx !== index));
  };

  // --- Handlers for Image and Video selection ---
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleVideoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  // --- Handlers for Syllabus Modules ---
  const addModule = () => {
    setSyllabus([
      ...syllabus,
      {
        moduleTitle: "",
        moduleDescription: "",
        order: syllabus.length + 1,
        chapters: [],
      },
    ]);
  };

  const updateModule = (mIdx, field, value) => {
    const updated = [...syllabus];
    updated[mIdx][field] = value;
    setSyllabus(updated);
  };

  const removeModule = (mIdx) => {
    setSyllabus(syllabus.filter((_, idx) => idx !== mIdx));
  };

  // --- Handlers for Chapters ---
  const addChapter = (mIdx) => {
    const updated = [...syllabus];
    updated[mIdx].chapters.push({
      title: "",
      contentType: "recorded",
      order: updated[mIdx].chapters.length + 1,
      isPreview: false,
      recordedVideo: { duration: "", url: "" },
      liveSession: { meetingLink: "", startDate: "", endDate: "" },
      offlineContent: { notes: "", pdfUrl: "" },
    });
    setSyllabus(updated);
  };

  const updateChapter = (mIdx, cIdx, field, value) => {
    const updated = [...syllabus];
    updated[mIdx].chapters[cIdx][field] = value;
    setSyllabus(updated);
  };

  const updateChapterNested = (mIdx, cIdx, group, field, value) => {
    const updated = [...syllabus];
    updated[mIdx].chapters[cIdx][group][field] = value;
    setSyllabus(updated);
  };

  const removeChapter = (mIdx, cIdx) => {
    const updated = [...syllabus];
    updated[mIdx].chapters = updated[mIdx].chapters.filter((_, idx) => idx !== cIdx);
    setSyllabus(updated);
  };

  // --- Create Course Submit ---
  const handleCreateCourseSubmit = async (e) => {
    e.preventDefault();
    setSubmitLoading(true);
    setSubmitStatus(null);

    if (!editingCourseId && (!imageFile || !videoFile)) {
      setSubmitStatus({ success: false, message: "Cover image and promo video files are both required" });
      setSubmitLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("discountPrice", discountPrice || "0");
      formData.append("tag", tag);
      formData.append("language", language);
      formData.append("duration", duration);
      formData.append("level", level);
      formData.append("isPublished", String(isPublished));

      // Append files only if selected
      if (imageFile) {
        formData.append("image", imageFile);
      }
      if (videoFile) {
        formData.append("video", videoFile);
      }

      // Append stringified arrays/objects
      formData.append("requirements", JSON.stringify(requirements));
      formData.append("whatYouWillLearn", JSON.stringify(whatYouWillLearn));
      formData.append("syllabus", JSON.stringify(syllabus));

      let res;
      if (editingCourseId) {
        res = await api.put(`/courses/${editingCourseId}`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        res = await api.post("/courses/create", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      }

      if (res.data?.success) {
        setSubmitStatus({ 
          success: true, 
          message: editingCourseId ? "Course updated successfully!" : "Course created successfully!" 
        });
        setTitle("");
        setDescription("");
        setPrice("");
        setDiscountPrice("");
        setTag("");
        setLanguage("English");
        setDuration("");
        setLevel("Beginner");
        setIsPublished(false);
        setRequirements([]);
        setWhatYouWillLearn([]);
        setImageFile(null);
        setImagePreview(null);
        setVideoFile(null);
        setVideoPreview(null);
        setSyllabus([]);
        setCreateStep(1);
        setCollapsedModules({});
        setEditingCourseId(null);
        
        await fetchCourses();
        setTimeout(() => {
          setActiveTab("courses");
          setSubmitStatus(null);
        }, 2000);
      } else {
        setSubmitStatus({ success: false, message: res.data?.message || "Failed to save course" });
      }

    } catch (err) {
      console.error(err);
      setSubmitStatus({
        success: false,
        message: err.response?.data?.message || "An error occurred during saving course",
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  const filteredCourses = courses.filter((c) =>
    c.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex transition-colors duration-300">
      {/* 1. Sidebar Nav */}
      <aside className="w-64 h-full bg-background-alt border-r border-border flex flex-col shrink-0 transition-colors duration-300">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <span className="text-xl font-black tracking-wider text-text-main">
            BULL<span className="text-primary">RISE</span>
          </span>
          <span className="bg-primary/20 text-primary text-[10px] uppercase font-bold px-2 py-0.5 rounded">
            Admin
          </span>
        </div>

        {/* User Card */}
        <div className="p-4 mx-4 my-4 bg-background border border-border rounded-xl flex items-center gap-3 transition-colors duration-300">
          <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-black uppercase text-sm">
            {user.firstName?.[0]}{user.lastName?.[0]}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold text-text-main truncate leading-tight">
              {user.firstName} {user.lastName}
            </h4>
            <p className="text-[11px] text-text-muted truncate mt-0.5">{user.email}</p>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex-grow px-4 space-y-1">
          <button
            onClick={() => handleTabChange("dashboard")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all text-left cursor-pointer ${
              activeTab === "dashboard"
                ? "bg-primary text-text-white"
                : "text-text-muted hover:bg-background-card hover:text-text-main"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => handleTabChange("courses")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all text-left cursor-pointer ${
              activeTab === "courses"
                ? "bg-primary text-text-white"
                : "text-text-muted hover:bg-background-card hover:text-text-main"
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Manage Courses
          </button>
          <button
            onClick={() => handleTabChange("enrollments")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all text-left cursor-pointer ${
              activeTab === "enrollments"
                ? "bg-primary text-text-white"
                : "text-text-muted hover:bg-background-card hover:text-text-main"
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            Course Purchases
          </button>
          <button
            onClick={handleStartNewCourse}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all text-left cursor-pointer ${
              activeTab === "create" && !editingCourseId
                ? "bg-primary text-text-white"
                : "text-text-muted hover:bg-background-card hover:text-text-main"
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            Create Course
          </button>
          <button
            onClick={() => handleTabChange("blogs")}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-all text-left cursor-pointer ${
              activeTab === "blogs"
                ? "bg-primary text-text-white"
                : "text-text-muted hover:bg-background-card hover:text-text-main"
            }`}
          >
            <FileText className="w-4 h-4" />
            Manage Blogs
          </button>
        </nav>

        {/* Footer logout */}
        <div className="p-4 border-t border-border">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 bg-red-950/15 text-red-500 hover:bg-red-950/20 border border-red-500/20 py-2.5 rounded-lg text-sm font-bold transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </aside>

      {/* 2. Main Content Area */}
      <main className="flex-grow h-full overflow-y-auto px-8 py-8 text-text-desc relative">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="flex justify-between items-center mb-8 border-b border-border pb-5">
            <div>
              <h1 className="text-3xl font-extrabold capitalize text-text-main">
                {activeTab === "dashboard" && "Dashboard Overview"}
                {activeTab === "courses" && "Manage Platform Courses"}
                {activeTab === "create" && (editingCourseId ? "Edit Existing Course" : "Create New Course")}
                {activeTab === "enrollments" && "Course Purchases & Enrollments"}
                {activeTab === "blogs" && "Manage Corporate Blogs"}
              </h1>
              <p className="text-sm text-text-muted mt-1">
                {activeTab === "dashboard" && "Quick summary statistics and analytics of your platform."}
                {activeTab === "courses" && "View, edit, search, and update details for courses."}
                {activeTab === "create" && (editingCourseId ? "Modify course fields, update attachments, or re-structure modules." : "Upload assets to Cloudinary and structure modules/chapters.")}
                {activeTab === "enrollments" && "Monitor who has purchased which course, amounts paid, transaction IDs, and timestamps."}
                {activeTab === "blogs" && "Publish, edit, and schedule blogs for BullRise and PaxTechs."}
              </p>
            </div>
            {activeTab !== "create" && activeTab !== "blogs" && (
              <Button
                variant="primary"
                onClick={handleStartNewCourse}
                className="flex items-center gap-2 cursor-pointer font-bold"
              >
                <Plus className="w-4 h-4" /> Create Course
              </Button>
            )}
            {activeTab === "blogs" && (
              <Button
                variant="primary"
                onClick={handleStartNewBlog}
                className="flex items-center gap-2 cursor-pointer font-bold"
              >
                <Plus className="w-4 h-4" /> Create Blog Post
              </Button>
            )}
          </header>

          {/* TAB CONTENT: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-8 animate-in fade-in duration-300">
              {/* Statistics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-background-card border border-border p-6 flex items-center gap-4 transition-colors duration-300">
                  <div className="p-4 bg-primary/10 text-primary rounded-xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-text-muted text-xs font-bold uppercase tracking-wider">Total Courses</h5>
                    <p className="text-2xl font-black mt-1 text-text-main">{courses.length}</p>
                  </div>
                </Card>
                <Card className="bg-background-card border border-border p-6 flex items-center gap-4 transition-colors duration-300">
                  <div className="p-4 bg-emerald-500/10 text-emerald-500 rounded-xl">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-text-muted text-xs font-bold uppercase tracking-wider">Course Purchases</h5>
                    <p className="text-2xl font-black mt-1 text-text-main">{enrollments.length}</p>
                  </div>
                </Card>
                <Card className="bg-background-card border border-border p-6 flex items-center gap-4 transition-colors duration-300">
                  <div className="p-4 bg-purple-500/10 text-purple-500 rounded-xl">
                    <Compass className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-text-muted text-xs font-bold uppercase tracking-wider">Total Modules</h5>
                    <p className="text-2xl font-black mt-1 text-text-main">
                      {courses.reduce((acc, c) => acc + (c.syllabus?.length || 0), 0)}
                    </p>
                  </div>
                </Card>
                <Card className="bg-background-card border border-border p-6 flex items-center gap-4 transition-colors duration-300">
                  <div className="p-4 bg-amber-500/10 text-amber-400 rounded-xl">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <h5 className="text-text-muted text-xs font-bold uppercase tracking-wider">Course Revenue</h5>
                    <p className="text-2xl font-black mt-1 text-text-main">
                      ₹{enrollments.reduce((sum, e) => sum + (e.amountPaid || 0), 0).toLocaleString("en-IN")}
                    </p>
                  </div>
                </Card>
              </div>

              {/* Quick List Widget */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <Card className="bg-background-card border border-border p-6 md:col-span-2 transition-colors duration-300">
                  <h3 className="text-lg font-bold text-text-main mb-4">Recently Added Courses</h3>
                  {courses.length === 0 ? (
                    <div className="text-text-muted text-sm py-8 text-center border border-dashed border-border rounded-xl bg-background-alt/50">
                      No courses available. Start by creating one.
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {courses.slice(0, 3).map((c) => (
                        <div key={c._id} className="flex justify-between items-center p-3.5 bg-background border border-border rounded-xl">
                          <div className="flex items-center gap-4 overflow-hidden pr-3">
                            <div className="w-14 h-10 rounded bg-background-alt border border-border flex-shrink-0 relative overflow-hidden">
                              {c.image && <img src={c.image} alt={c.title} className="object-cover w-full h-full" />}
                            </div>
                            <div className="overflow-hidden">
                              <h4 className="text-sm font-semibold text-text-main truncate">{c.title}</h4>
                              <p className="text-xs text-text-desc mt-0.5 truncate">{c.duration} • {c.level}</p>
                            </div>
                          </div>
                          <span className={`px-2 py-0.5 text-[10px] rounded uppercase font-bold shrink-0 ${
                            c.isPublished 
                              ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/20" 
                              : "bg-background-alt text-text-muted border border-border"
                          }`}>
                            {c.isPublished ? "Published" : "Draft"}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </Card>

                <Card className="bg-background-card border border-border p-6 flex flex-col justify-between transition-colors duration-300">
                  <div>
                    <h3 className="text-lg font-bold text-text-main mb-3">Quick Actions</h3>
                    <p className="text-xs text-text-desc leading-relaxed mb-6">
                      Instantly publish new lessons, review catalog listings, or construct standard multi-chapter curriculums.
                    </p>
                  </div>
                  <div className="space-y-3">
                    <Button 
                      onClick={() => setActiveTab("create")} 
                      className="w-full text-center font-bold cursor-pointer"
                      variant="primary"
                    >
                      Launch Course Wizard
                    </Button>
                    <Button 
                      onClick={() => setActiveTab("courses")} 
                      className="w-full text-center font-bold cursor-pointer"
                      variant="outline"
                    >
                      Audit Catalog Table
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          )}

          {/* TAB CONTENT: COURSES LIST */}
          {activeTab === "courses" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Search Bar */}
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  placeholder="Search courses by title..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-background-card border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted"
                />
              </div>

              {/* Table Card */}
              <Card className="bg-background-card border border-border overflow-hidden transition-colors duration-300">
                {coursesLoading ? (
                  <div className="py-20 text-center">
                    <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <span className="text-text-muted text-sm">Fetching catalog...</span>
                  </div>
                ) : filteredCourses.length === 0 ? (
                  <div className="py-20 text-center text-text-muted">
                    No courses found matching the search.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border text-xs font-bold text-text-muted uppercase bg-background-alt/50">
                          <th className="py-4 px-6">Thumbnail / Title</th>
                          <th className="py-4 px-6">Price</th>
                          <th className="py-4 px-6">Discount</th>
                          <th className="py-4 px-6">Level / Lang</th>
                          <th className="py-4 px-6">Syllabus Modules</th>
                          <th className="py-4 px-6">Status</th>
                          <th className="py-4 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCourses.map((c) => (
                          <tr key={c._id} className="border-b border-border/60 hover:bg-background-alt/30 transition-all">
                            <td className="py-4 px-6 flex items-center gap-4">
                              <div className="w-16 h-11 bg-background-alt border border-border rounded overflow-hidden flex-shrink-0 relative">
                                {c.image && <img src={c.image} alt={c.title} className="object-cover w-full h-full" />}
                              </div>
                              <div className="overflow-hidden">
                                <span className="font-bold text-text-main hover:text-primary transition-all block truncate max-w-xs">{c.title}</span>
                                <span className="text-[11px] text-text-muted block mt-0.5 truncate">{c.duration} • {c.tag}</span>
                              </div>
                            </td>
                            <td className="py-4 px-6 font-semibold text-text-main">${c.price}</td>
                            <td className="py-4 px-6 text-text-desc">${c.discountPrice || 0}</td>
                            <td className="py-4 px-6">
                              <span className="block text-text-main font-medium">{c.level}</span>
                              <span className="block text-[11px] text-text-muted">{c.language}</span>
                            </td>
                            <td className="py-4 px-6 font-semibold text-text-desc">
                              {c.syllabus?.length || 0} Modules
                            </td>
                            <td className="py-4 px-6">
                              <span className={`px-2 py-0.5 text-[10px] rounded uppercase font-bold ${
                                c.isPublished 
                                  ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/20" 
                                  : "bg-background-alt text-text-muted border border-border"
                              }`}>
                                {c.isPublished ? "Published" : "Draft"}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <div className="flex justify-end gap-2.5">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCourse(c);
                                    setIsCourseModalOpen(true);
                                  }}
                                  className="p-1.5 bg-slate-500/10 hover:bg-slate-500/20 border border-slate-500/20 hover:border-slate-500/30 text-text-main dark:text-text-white rounded-lg transition-all cursor-pointer shadow-sm"
                                  title="View Course Details"
                                >
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleEditCourse(c)}
                                  className="p-1.5 bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/30 text-primary rounded-lg transition-all cursor-pointer shadow-sm"
                                  title="Edit Course"
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCourse(c._id)}
                                  className="p-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/30 text-red-500 rounded-lg transition-all cursor-pointer shadow-sm"
                                  title="Delete Course"
                                >
                                  <Trash className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>
            </div>
          )}

          {/* TAB CONTENT: CREATE COURSE FORM */}
          {activeTab === "create" && (
            <form onSubmit={handleCreateCourseSubmit} className="space-y-8 animate-in fade-in duration-300">
              
              {/* Stepper Header Progress Indicator */}
              <div className="mb-6 bg-background-card border border-border p-5 rounded-2xl flex items-center justify-between shadow-sm">
                {[
                  { step: 1, title: "Course Info", desc: "Basic details & options" },
                  { step: 2, title: "Pre-requisites", desc: "Requirements & outcomes" },
                  { step: 3, title: "Media Assets", desc: "Cover image & promo video" },
                  { step: 4, title: "Curriculum", desc: "Syllabus builder" }
                ].map((s, idx) => {
                  const isActive = createStep === s.step;
                  const isCompleted = createStep > s.step;
                  const canNavigate = s.step < createStep || isStepValid(s.step - 1);

                  return (
                    <React.Fragment key={s.step}>
                      <div 
                        onClick={() => {
                          if (canNavigate) {
                            setCreateStep(s.step);
                          }
                        }}
                        className={`flex items-center gap-3 transition-all ${
                          canNavigate ? "cursor-pointer" : "cursor-not-allowed opacity-60"
                        } group`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs transition-all shadow-sm ${
                          isActive 
                            ? "bg-primary text-text-white ring-4 ring-primary/20 scale-105"
                            : isCompleted
                            ? "bg-emerald-500/20 text-emerald-500 border border-emerald-500/30"
                            : "bg-background-alt text-text-muted border border-border group-hover:border-primary/50 group-hover:text-text-main"
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            s.step
                          )}
                        </div>
                        <div className="hidden md:block">
                          <h4 className={`text-xs font-bold leading-tight ${
                            isActive ? "text-text-main" : "text-text-muted group-hover:text-text-main"
                          }`}>
                            {s.title}
                          </h4>
                          <p className="text-[10px] text-text-muted mt-0.5">{s.desc}</p>
                        </div>
                      </div>
                      {idx < 3 && (
                        <div className={`flex-grow h-[2px] mx-4 rounded-full transition-all duration-300 ${
                          isCompleted ? "bg-emerald-500/40" : "bg-border"
                        }`} />
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              {/* Feedback messages */}
              {submitStatus && (
                <div className={`p-4 rounded-xl flex items-center gap-3 border animate-in slide-in-from-top duration-300 ${
                  submitStatus.success 
                    ? "bg-emerald-950/15 border-emerald-800/30 text-emerald-500" 
                    : "bg-red-950/15 border-red-800/30 text-red-500"
                }`}>
                  {submitStatus.success ? <CheckCircle className="w-5 h-5 shrink-0" /> : <AlertCircle className="w-5 h-5 shrink-0" />}
                  <span className="text-sm font-semibold">{submitStatus.message}</span>
                </div>
              )}

              {/* STEP 1: Basic Info */}
              {createStep === 1 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <Card className="bg-background-card border border-border p-6 space-y-5 transition-colors duration-300">
                    <h3 className="text-base font-bold text-text-main pb-2 border-b border-border flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" /> 1. Course Details & Info
                    </h3>
                    
                    <div>
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                        Course Title *
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                          <FileText className="w-4 h-4" />
                        </div>
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Masterclass in Advanced Next.js Development"
                          className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm placeholder-text-muted"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                        Description *
                      </label>
                      <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Detail the course contents, timeline, expectations..."
                        rows={4}
                        className="w-full px-4 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm resize-none placeholder-text-muted"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                          Price ($) *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                            <DollarSign className="w-4 h-4" />
                          </div>
                          <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="e.g. 199"
                            className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm placeholder-text-muted"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                          Discount Price ($)
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                            <DollarSign className="w-4 h-4 text-emerald-500" />
                          </div>
                          <input
                            type="number"
                            value={discountPrice}
                            onChange={(e) => setDiscountPrice(e.target.value)}
                            placeholder="e.g. 149"
                            className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm placeholder-text-muted"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                          Duration *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                            <Clock className="w-4 h-4" />
                          </div>
                          <input
                            type="text"
                            value={duration}
                            onChange={(e) => setDuration(e.target.value)}
                            placeholder="e.g. 12.5 Hours or 8 Weeks"
                            className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm placeholder-text-muted"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                          Tag / Category *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                            <Sparkles className="w-4 h-4 text-primary" />
                          </div>
                          <input
                            type="text"
                            value={tag}
                            onChange={(e) => setTag(e.target.value)}
                            placeholder="e.g. Web Development or CyberSecurity"
                            className="w-full pl-10 pr-4 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm placeholder-text-muted"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                          Course Language *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                            <Globe className="w-4 h-4" />
                          </div>
                          <select
                            value={language}
                            onChange={(e) => setLanguage(e.target.value)}
                            className="w-full pl-10 pr-10 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm cursor-pointer appearance-none"
                          >
                            <option value="English">English</option>
                            <option value="Hindi">Hindi</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-text-muted">
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">
                          Difficulty Level *
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
                            <Compass className="w-4 h-4" />
                          </div>
                          <select
                            value={level}
                            onChange={(e) => setLevel(e.target.value)}
                            className="w-full pl-10 pr-10 py-2.5 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-text-main outline-none transition-all text-sm cursor-pointer appearance-none"
                          >
                            <option value="Beginner">Beginner</option>
                            <option value="Intermediate">Intermediate</option>
                            <option value="Advanced">Advanced</option>
                            <option value="All Levels">All Levels</option>
                          </select>
                          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-text-muted">
                            <ChevronDown className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Published Toggle */}
                    <div className="flex items-center justify-between p-4 bg-background border border-border rounded-xl mt-4 transition-all hover:border-primary/30">
                      <div>
                        <h4 className="text-sm font-semibold text-text-main flex items-center gap-1.5">
                          <Eye className="w-4 h-4 text-primary" /> Publish Directly
                        </h4>
                        <p className="text-[11px] text-text-muted mt-0.5">Toggle to make course instantly visible to registered users.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsPublished(!isPublished)}
                        className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
                          isPublished ? "bg-primary" : "bg-border-light border border-border"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded-full bg-white shadow-md transform duration-300 ${
                            isPublished ? "translate-x-6" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>
                  </Card>
                </div>
              )}

              {/* STEP 2: Requirements & Outcomes */}
              {createStep === 2 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <Card className="bg-background-card border border-border p-6 space-y-6 transition-colors duration-300">
                    <h3 className="text-base font-bold text-text-main pb-2 border-b border-border flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" /> 2. Pre-requisites & Outcomes
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Requirements Tags */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-text-main mb-1">
                            Requirements / Prerequisites
                          </label>
                          <p className="text-xs text-text-muted mb-2">What students should know before enrolling.</p>
                          <div className="flex gap-2">
                            <div className="relative flex-grow">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                                <Plus className="w-3.5 h-3.5" />
                              </div>
                              <input
                                type="text"
                                value={reqInput}
                                onChange={(e) => setReqInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    addRequirement();
                                  }
                                }}
                                placeholder="e.g. Basic understanding of JavaScript"
                                className="w-full pl-9 pr-4 py-2 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 text-sm placeholder-text-muted rounded-xl transition-all outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={addRequirement}
                              className="px-4 bg-primary text-text-white text-xs font-bold rounded-xl hover:bg-primary-hover transition-all cursor-pointer flex items-center justify-center shrink-0 shadow-sm"
                            >
                              Add
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-3 min-h-[60px] p-3.5 bg-background-alt/30 border border-dashed border-border rounded-2xl">
                          {requirements.length === 0 ? (
                            <span className="text-xs text-text-muted m-auto">No requirements added yet.</span>
                          ) : (
                            requirements.map((item, idx) => (
                              <span key={idx} className="flex items-center gap-1 bg-primary/10 border border-primary/20 text-primary text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm hover:scale-105 transition-all duration-200">
                                {item}
                                <button
                                  type="button"
                                  onClick={() => removeRequirement(idx)}
                                  className="hover:bg-red-500/10 hover:text-red-500 text-primary/70 p-0.5 rounded-full transition-colors cursor-pointer ml-1"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </span>
                            ))
                          )}
                        </div>
                      </div>

                      {/* What You Will Learn Tags */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-text-main mb-1">
                            What You Will Learn (Outcomes)
                          </label>
                          <p className="text-xs text-text-muted mb-2">Key skills and goals students will achieve.</p>
                          <div className="flex gap-2">
                            <div className="relative flex-grow">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-text-muted">
                                <Plus className="w-3.5 h-3.5" />
                              </div>
                              <input
                                type="text"
                                value={learnInput}
                                onChange={(e) => setLearnInput(e.target.value)}
                                onKeyDown={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    addLearnItem();
                                  }
                                }}
                                placeholder="e.g. Deploy full-stack apps to AWS"
                                className="w-full pl-9 pr-4 py-2 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 text-sm placeholder-text-muted rounded-xl transition-all outline-none"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={addLearnItem}
                              className="px-4 bg-primary text-text-white text-xs font-bold rounded-xl hover:bg-primary-hover transition-all cursor-pointer flex items-center justify-center shrink-0 shadow-sm"
                            >
                              Add
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-3 min-h-[60px] p-3.5 bg-background-alt/30 border border-dashed border-border rounded-2xl">
                          {whatYouWillLearn.length === 0 ? (
                            <span className="text-xs text-text-muted m-auto">No learning outcomes added yet.</span>
                          ) : (
                            whatYouWillLearn.map((item, idx) => (
                              <span key={idx} className="flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold px-3 py-1.5 rounded-full shadow-sm hover:scale-105 transition-all duration-200">
                                {item}
                                <button
                                  type="button"
                                  onClick={() => removeLearnItem(idx)}
                                  className="hover:bg-red-500/10 hover:text-red-500 text-emerald-500/70 p-0.5 rounded-full transition-colors cursor-pointer ml-1"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </span>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* STEP 3: Course Attachments */}
              {createStep === 3 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <Card className="bg-background-card border border-border p-6 space-y-5 transition-colors duration-300">
                    <h3 className="text-base font-bold text-text-main pb-2 border-b border-border flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" /> 3. Course Attachments
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      {/* Cover Image Upload */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                          Cover Image *
                        </label>
                        <p className="text-xs text-text-muted">Used for catalog preview card (16:9 ratio recommended).</p>
                        <div className="border-2 border-dashed border-border hover:border-primary/50 bg-background-alt hover:bg-background-alt/80 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden group shadow-inner min-h-[220px]">
                          {imagePreview ? (
                            <div className="absolute inset-0 w-full h-full">
                              <img src={imagePreview} alt="cover preview" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-slate-950/70 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                <span className="text-text-white text-xs font-bold flex items-center gap-1.5 bg-primary/95 px-4 py-2 rounded-xl shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
                                  <Upload className="w-4 h-4 animate-bounce" /> Change Cover Image
                                </span>
                                <span className="text-[10px] text-text-muted mt-2">Click or drag new image to replace</span>
                              </div>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                              />
                            </div>
                          ) : (
                            <>
                              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <Upload className="w-6 h-6" />
                              </div>
                              <span className="text-sm font-semibold text-text-main">Choose an Image File</span>
                              <span className="text-xs text-text-muted mt-1 text-center max-w-[200px]">Drag & drop here or click to browse files</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                required
                              />
                            </>
                          )}
                        </div>
                      </div>

                      {/* Promo Video Upload */}
                      <div className="space-y-3">
                        <label className="block text-xs font-bold text-text-muted uppercase tracking-wider">
                          Intro/Promo Video *
                        </label>
                        <p className="text-xs text-text-muted">A short 1-2 min introductory trailer for students.</p>
                        <div className="border-2 border-dashed border-border hover:border-primary/50 bg-background-alt hover:bg-background-alt/80 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 relative overflow-hidden group shadow-inner min-h-[220px]">
                          {videoPreview ? (
                            <div className="w-full h-full flex flex-col items-center justify-center">
                              <video src={videoPreview} controls className="w-full rounded-xl max-h-[140px] object-cover border border-border shadow-sm" />
                              <div className="mt-4 flex gap-3 w-full">
                                <label className="flex-grow py-2 px-3 bg-background-card hover:bg-background-alt border border-border rounded-xl text-xs font-bold text-text-main cursor-pointer flex items-center justify-center gap-1.5 transition-all shadow-sm">
                                  <Upload className="w-3.5 h-3.5" /> Replace Video
                                  <input
                                    type="file"
                                    accept="video/*"
                                    onChange={handleVideoChange}
                                    className="hidden"
                                  />
                                </label>
                                <button
                                  type="button"
                                  onClick={() => { setVideoFile(null); setVideoPreview(null); }}
                                  className="px-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-xl cursor-pointer transition-all"
                                >
                                  <Trash className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                <Video className="w-6 h-6" />
                              </div>
                              <span className="text-sm font-semibold text-text-main">Choose a Video File</span>
                              <span className="text-xs text-text-muted mt-1 text-center max-w-[200px]">Drag & drop here or click to browse (.mp4, .webm)</span>
                              <input
                                type="file"
                                accept="video/*"
                                onChange={handleVideoChange}
                                className="absolute inset-0 opacity-0 cursor-pointer"
                                required
                              />
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </Card>
                </div>
              )}

              {/* STEP 4: Syllabus Curriculum Builder */}
              {createStep === 4 && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                  <Card className="bg-background-card border border-border p-6 space-y-6 transition-colors duration-300">
                    <div className="flex justify-between items-center pb-2 border-b border-border">
                      <div>
                        <h3 className="text-base font-bold text-text-main flex items-center gap-2">
                          <FileSpreadsheet className="w-5 h-5 text-primary" /> 4. Curriculum / Syllabus Builder
                        </h3>
                        <p className="text-xs text-text-muted mt-0.5">Define modular chapters, lesson contents, zoom links, and PDFs.</p>
                      </div>
                      <button
                        type="button"
                        onClick={addModule}
                        className="flex items-center gap-1.5 px-3 py-2 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-xs font-bold rounded-xl transition-all cursor-pointer shadow-sm"
                      >
                        <Plus className="w-4 h-4" /> Add Syllabus Module
                      </button>
                    </div>

                    {syllabus.length === 0 ? (
                      <div className="text-text-muted text-sm py-16 text-center border-2 border-dashed border-border rounded-2xl bg-background-alt/30 flex flex-col items-center justify-center">
                        <FileSpreadsheet className="w-10 h-10 text-text-muted opacity-40 mb-3" />
                        <p className="font-semibold text-text-desc">Your curriculum is empty</p>
                        <p className="text-xs text-text-muted mt-1">Create a module to start adding lectures, live streams, or study notes.</p>
                        <button
                          type="button"
                          onClick={addModule}
                          className="mt-4 px-4 py-2 bg-primary hover:bg-primary-hover text-text-white text-xs font-bold rounded-xl transition-all cursor-pointer shadow"
                        >
                          Create First Module
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {syllabus.map((moduleItem, mIdx) => {
                          const isCollapsed = !!collapsedModules[mIdx];
                          return (
                            <div key={mIdx} className="bg-background border border-border rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md">
                              {/* Module Header Bar */}
                              <div className="p-4 bg-background-alt/60 border-b border-border flex items-center justify-between gap-4">
                                <div className="flex items-center gap-3 flex-grow cursor-pointer" onClick={() => setCollapsedModules({...collapsedModules, [mIdx]: !isCollapsed})}>
                                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-xs select-none">
                                    {String(mIdx + 1).padStart(2, "0")}
                                  </div>
                                  <div className="flex-grow">
                                    {isCollapsed ? (
                                      <div className="flex items-center gap-2">
                                        <span className="font-bold text-sm text-text-main">{moduleItem.moduleTitle || `Module ${mIdx + 1}: (Untitled)`}</span>
                                        <span className="text-[10px] bg-background border border-border px-2 py-0.5 rounded text-text-muted">
                                          {moduleItem.chapters?.length || 0} Lessons
                                        </span>
                                      </div>
                                    ) : (
                                      <span className="font-semibold text-xs text-text-muted">Module Details & Lessons</span>
                                    )}
                                  </div>
                                </div>

                                <div className="flex items-center gap-2">
                                  <button
                                    type="button"
                                    onClick={() => setCollapsedModules({...collapsedModules, [mIdx]: !isCollapsed})}
                                    className="p-1.5 hover:bg-background rounded-lg border border-transparent hover:border-border text-text-muted hover:text-text-main cursor-pointer transition-all"
                                  >
                                    {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => removeModule(mIdx)}
                                    className="p-1.5 hover:bg-red-500/10 rounded-lg border border-transparent hover:border-red-500/20 text-text-muted hover:text-red-500 cursor-pointer transition-all"
                                  >
                                    <Trash className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>

                              {/* Module Body Content */}
                              {!isCollapsed && (
                                <div className="p-6 space-y-6 animate-in fade-in duration-200">
                                  {/* Module Title Inputs */}
                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                      <label className="block text-[10px] font-bold text-text-muted uppercase mb-1.5">
                                        Module Title *
                                      </label>
                                      <input
                                        type="text"
                                        value={moduleItem.moduleTitle}
                                        onChange={(e) => updateModule(mIdx, "moduleTitle", e.target.value)}
                                        placeholder="e.g. Module 1: Core Fundamentals"
                                        className="w-full px-3 py-2 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-xs text-text-main outline-none placeholder-text-muted transition-all"
                                        required
                                      />
                                    </div>
                                    <div>
                                      <label className="block text-[10px] font-bold text-text-muted uppercase mb-1.5">
                                        Module Description
                                      </label>
                                      <input
                                        type="text"
                                        value={moduleItem.moduleDescription}
                                        onChange={(e) => updateModule(mIdx, "moduleDescription", e.target.value)}
                                        placeholder="Summary of this syllabus module..."
                                        className="w-full px-3 py-2 bg-background-alt border border-border/80 focus:border-primary focus:bg-background focus:ring-4 focus:ring-primary/10 rounded-xl text-xs text-text-main outline-none placeholder-text-muted transition-all"
                                      />
                                    </div>
                                  </div>

                                  {/* Chapters list inside Module */}
                                  <div className="pl-5 border-l-2 border-dashed border-border/80 space-y-4">
                                    <div className="flex justify-between items-center pb-1">
                                      <h5 className="text-[10px] font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
                                        Lessons & Chapters ({moduleItem.chapters?.length || 0})
                                      </h5>
                                      <button
                                        type="button"
                                        onClick={() => addChapter(mIdx)}
                                        className="text-[10px] text-primary hover:text-primary-hover font-bold flex items-center gap-0.5 cursor-pointer bg-primary/5 hover:bg-primary/10 px-2.5 py-1 rounded-lg border border-primary/10 transition-all"
                                      >
                                        <Plus className="w-3 h-3" /> Add Lesson Chapter
                                      </button>
                                    </div>

                                    {(!moduleItem.chapters || moduleItem.chapters.length === 0) ? (
                                      <div className="py-6 bg-background-alt/20 border border-dashed border-border rounded-xl text-center text-xs text-text-muted">
                                        No chapters in this module. Click &quot;Add Lesson Chapter&quot; to add one.
                                      </div>
                                    ) : (
                                      <div className="space-y-4">
                                        {moduleItem.chapters.map((chapterItem, cIdx) => (
                                          <div
                                            key={cIdx}
                                            className={`bg-background-card border border-border p-4 rounded-xl space-y-3 transition-all duration-300 border-l-4 shadow-sm hover:shadow-md ${
                                              chapterItem.contentType === "recorded"
                                                ? "border-l-sky-500"
                                                : chapterItem.contentType === "live"
                                                ? "border-l-emerald-500"
                                                : "border-l-amber-500"
                                            }`}
                                          >
                                            {/* Chapter Inputs Grid */}
                                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                                              <div className="md:col-span-2">
                                                <label className="block text-[9px] font-bold text-text-muted uppercase mb-1.5">
                                                  Chapter Title *
                                                </label>
                                                <input
                                                  type="text"
                                                  value={chapterItem.title}
                                                  onChange={(e) => updateChapter(mIdx, cIdx, "title", e.target.value)}
                                                  placeholder="e.g. 1.1 Intro to Promises"
                                                  className="w-full px-3 py-1.5 bg-background border border-border rounded-lg text-xs text-text-main outline-none focus:border-primary placeholder-text-muted transition-all"
                                                  required
                                                />
                                              </div>
                                              <div>
                                                <label className="block text-[9px] font-bold text-text-muted uppercase mb-1.5">
                                                  Content Type *
                                                </label>
                                                <div className="relative">
                                                  <select
                                                    value={chapterItem.contentType}
                                                    onChange={(e) => updateChapter(mIdx, cIdx, "contentType", e.target.value)}
                                                    className="w-full pl-3 pr-8 py-1.5 bg-background border border-border rounded-lg text-xs text-text-main outline-none cursor-pointer appearance-none focus:border-primary"
                                                  >
                                                    <option value="recorded">Recorded Video</option>
                                                    <option value="live">Live Stream</option>
                                                    <option value="offline">Offline notes/PDF</option>
                                                  </select>
                                                  <div className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-text-muted">
                                                    <ChevronDown className="w-3.5 h-3.5" />
                                                  </div>
                                                </div>
                                              </div>
                                              <div className="flex items-center justify-between h-9 pb-1">
                                                <label className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-text-desc select-none">
                                                  <input
                                                    type="checkbox"
                                                    checked={chapterItem.isPreview}
                                                    onChange={(e) => updateChapter(mIdx, cIdx, "isPreview", e.target.checked)}
                                                    className="w-4 h-4 bg-background-alt border-border rounded accent-primary cursor-pointer"
                                                  />
                                                  Free Preview
                                                </label>

                                                <button
                                                  type="button"
                                                  onClick={() => removeChapter(mIdx, cIdx)}
                                                  className="p-1.5 hover:bg-red-500/10 rounded-lg text-red-500 cursor-pointer transition-colors"
                                                >
                                                  <Trash className="w-3.5 h-3.5" />
                                                </button>
                                              </div>
                                            </div>

                                            {/* Dynamic Content Form Fields */}
                                            {chapterItem.contentType === "recorded" && (
                                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-background/50 rounded-xl border border-border/40 transition-all duration-300">
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1 flex items-center gap-1">
                                                    <Video className="w-3 h-3 text-sky-500" /> Video URL / Cloudinary Link
                                                  </label>
                                                  <input
                                                    type="text"
                                                    value={chapterItem.recordedVideo?.url || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "recordedVideo", "url", e.target.value)}
                                                    placeholder="https://cloudinary.com/..."
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none placeholder-text-muted focus:border-primary"
                                                  />
                                                </div>
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1">
                                                    Duration (e.g. 10:24)
                                                  </label>
                                                  <input
                                                    type="text"
                                                    value={chapterItem.recordedVideo?.duration || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "recordedVideo", "duration", e.target.value)}
                                                    placeholder="10:15"
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none placeholder-text-muted focus:border-primary"
                                                  />
                                                </div>
                                              </div>
                                            )}

                                            {chapterItem.contentType === "live" && (
                                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-3 bg-background/50 rounded-xl border border-border/40 transition-all duration-300">
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1 flex items-center gap-1">
                                                    <Link2 className="w-3 h-3 text-emerald-500" /> Zoom/Meeting Link
                                                  </label>
                                                  <input
                                                    type="text"
                                                    value={chapterItem.liveSession?.meetingLink || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "liveSession", "meetingLink", e.target.value)}
                                                    placeholder="https://zoom.us/..."
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none placeholder-text-muted focus:border-primary"
                                                  />
                                                </div>
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1 flex items-center gap-1">
                                                    <Calendar className="w-3 h-3 text-text-muted" /> Start Date & Time
                                                  </label>
                                                  <input
                                                    type="datetime-local"
                                                    value={chapterItem.liveSession?.startDate || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "liveSession", "startDate", e.target.value)}
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none focus:border-primary"
                                                  />
                                                </div>
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1 flex items-center gap-1">
                                                    <Calendar className="w-3 h-3 text-text-muted" /> End Date & Time
                                                  </label>
                                                  <input
                                                    type="datetime-local"
                                                    value={chapterItem.liveSession?.endDate || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "liveSession", "endDate", e.target.value)}
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none focus:border-primary"
                                                  />
                                                </div>
                                              </div>
                                            )}

                                            {chapterItem.contentType === "offline" && (
                                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-background/50 rounded-xl border border-border/40 transition-all duration-300">
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1 flex items-center gap-1">
                                                    <FileText className="w-3 h-3 text-amber-500" /> PDF Document Link
                                                  </label>
                                                  <input
                                                    type="text"
                                                    value={chapterItem.offlineContent?.pdfUrl || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "offlineContent", "pdfUrl", e.target.value)}
                                                    placeholder="https://..."
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none placeholder-text-muted focus:border-primary"
                                                  />
                                                </div>
                                                <div>
                                                  <label className="block text-[9px] font-bold text-text-muted uppercase mb-1">
                                                    Notes/Summary Description
                                                  </label>
                                                  <textarea
                                                    value={chapterItem.offlineContent?.notes || ""}
                                                    onChange={(e) => updateChapterNested(mIdx, cIdx, "offlineContent", "notes", e.target.value)}
                                                    placeholder="Brief notes summary..."
                                                    rows={2}
                                                    className="w-full px-3 py-1 bg-background-alt border border-border rounded-lg text-xs text-text-main outline-none resize-none placeholder-text-muted focus:border-primary"
                                                  />
                                                </div>
                                              </div>
                                            )}
                                          </div>
                                        ))}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </Card>
                </div>
              )}

              {/* Submit / Navigation Buttons */}
              <div className="flex justify-between items-center border-t border-border pt-6 mt-8 animate-in fade-in duration-300">
                <div className="flex gap-3">
                  {createStep > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handlePrevStep}
                      className="font-bold border-border text-text-desc hover:text-text-main cursor-pointer hover:bg-background-alt flex items-center gap-1"
                      disabled={submitLoading}
                    >
                      <ChevronLeft className="w-4 h-4" /> Back
                    </Button>
                  )}
                </div>
                
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => handleTabChange("courses")}
                    className="font-bold border-border text-text-desc hover:text-text-main cursor-pointer hover:bg-background-alt"
                    disabled={submitLoading}
                  >
                    Cancel
                  </Button>
                  
                  {createStep < 4 ? (
                    <Button
                      type="button"
                      variant="primary"
                      onClick={handleNextStep}
                      className={`font-bold px-6 cursor-pointer flex items-center gap-1 ${
                        !isStepValid(createStep) ? "opacity-50 cursor-not-allowed" : ""
                      }`}
                      disabled={!isStepValid(createStep)}
                    >
                      Continue <ChevronRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="primary"
                      className="font-bold px-6 cursor-pointer"
                      isLoading={submitLoading}
                    >
                      {editingCourseId ? "Update Course in Database" : "Publish Course to Database"}
                    </Button>
                  )}
                </div>
              </div>

            </form>
          )}

          {/* TAB CONTENT: ENROLLMENTS */}
          {activeTab === "enrollments" && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <Card className="bg-background-card border border-border overflow-hidden transition-colors duration-300">
                {enrollmentsLoading ? (
                  <div className="py-20 text-center">
                    <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <span className="text-text-muted text-sm">Fetching enrollments...</span>
                  </div>
                ) : enrollments.length === 0 ? (
                  <div className="py-20 text-center text-text-muted">
                    No course purchases or enrollments recorded yet.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border text-xs font-bold text-text-muted uppercase bg-background-alt/50">
                          <th className="py-4 px-6">User / Email</th>
                          <th className="py-4 px-6">Course Purchased</th>
                          <th className="py-4 px-6 text-right">Payment Details</th>
                        </tr>
                      </thead>
                      <tbody>
                        {enrollments.map((e) => (
                          <tr key={e._id} className="border-b border-border/60 hover:bg-background-alt/30 transition-all">
                            <td className="py-4 px-6 flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs uppercase shrink-0">
                                {e.user ? `${e.user.firstName?.[0] || ''}${e.user.lastName?.[0] || ''}` : '?'}
                              </div>
                              <div className="overflow-hidden">
                                <span className="font-bold text-text-main block truncate">
                                  {e.user ? `${e.user.firstName} ${e.user.lastName}` : 'Deleted User'}
                                </span>
                                <span className="text-xs text-text-muted block truncate">
                                  {e.user?.email || 'N/A'}
                                </span>
                              </div>
                            </td>
                            <td className="py-4 px-6">
                              {e.course ? (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedCourse(e.course);
                                    setIsCourseModalOpen(true);
                                  }}
                                  className="font-bold text-primary hover:underline text-left transition-all cursor-pointer block truncate max-w-[220px]"
                                  title={`View syllabus for ${e.course.title}`}
                                >
                                  {e.course.title}
                                </button>
                              ) : (
                                <span className="text-text-muted italic">Deleted Course</span>
                              )}
                            </td>
                            <td className="py-4 px-6 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedEnrollment(e);
                                  setIsEnrollmentModalOpen(true);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/30 text-primary rounded-lg transition-all cursor-pointer font-bold text-xs shadow-sm animate-in fade-in duration-200"
                                title="View Receipt & Transaction"
                              >
                                <Eye className="w-3.5 h-3.5" /> View Payment
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>
            </div>
          )}

          {/* Modal for Course Purchase Details */}
          <Modal
            isOpen={isEnrollmentModalOpen}
            onClose={() => setIsEnrollmentModalOpen(false)}
            title="Payment & Transaction Details"
          >
            {selectedEnrollment && (
              <div className="space-y-6 text-text-desc animate-in fade-in duration-200">
                {/* Payer Info */}
                <div className="border-b border-border/80 pb-4">
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Payer Details</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] text-text-muted block font-semibold">Full Name</span>
                      <span className="text-text-main font-bold text-sm">
                        {selectedEnrollment.user ? `${selectedEnrollment.user.firstName} ${selectedEnrollment.user.lastName}` : 'Deleted User'}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-muted block font-semibold">Email</span>
                      <span className="text-text-main font-bold text-sm truncate block">
                        {selectedEnrollment.user?.email || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Course Info */}
                <div className="border-b border-border/80 pb-4">
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Course Catalog Item</h4>
                  <div className="flex gap-4 items-center">
                    <div className="w-16 h-11 bg-background border border-border rounded overflow-hidden flex-shrink-0 relative">
                      {selectedEnrollment.course?.image ? (
                        <img src={selectedEnrollment.course.image} alt={selectedEnrollment.course.title} className="object-cover w-full h-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                          <BookOpen className="w-5 h-5" />
                        </div>
                      )}
                    </div>
                    <div>
                      <h5 className="font-bold text-text-main text-xs">{selectedEnrollment.course?.title || 'Deleted Course'}</h5>
                      <p className="text-[10px] text-text-muted mt-1">{selectedEnrollment.course?.duration || 'N/A'} • {selectedEnrollment.course?.level || 'N/A'}</p>
                    </div>
                  </div>
                </div>

                {/* Payment information details */}
                <div className="border-b border-border/80 pb-4">
                  <h4 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">Payment Details</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <span className="text-[10px] text-text-muted block font-semibold">Amount Charged</span>
                      <span className="text-text-main font-extrabold text-sm text-primary">
                        ₹{selectedEnrollment.amountPaid}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-muted block font-semibold">Transaction Date</span>
                      <span className="text-text-main font-bold">
                        {new Date(selectedEnrollment.enrolledAt).toLocaleString('en-IN', {
                          dateStyle: 'medium',
                          timeStyle: 'short'
                        })}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-muted block font-semibold">Payment Gateway</span>
                      <span className="text-text-main font-bold">Razorpay</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-text-muted block font-semibold">Payment Mode</span>
                      <span className="text-text-main font-bold text-emerald-500">Online Gateway (UPI / Card / NetBanking)</span>
                    </div>
                    <div className="col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-text-muted block font-semibold">Razorpay Payment ID</span>
                      <span className="text-text-main font-mono bg-background-alt border border-border px-2.5 py-1.5 rounded mt-1 block truncate select-all">
                        {selectedEnrollment.paymentId || 'N/A'}
                      </span>
                    </div>
                    <div className="col-span-1 sm:col-span-2">
                      <span className="text-[10px] text-text-muted block font-semibold">Razorpay Order ID</span>
                      <span className="text-text-main font-mono bg-background-alt border border-border px-2.5 py-1.5 rounded mt-1 block truncate select-all">
                        {selectedEnrollment.orderId || 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <div className="flex justify-end pt-2">
                  <Button
                    variant="primary"
                    onClick={() => setIsEnrollmentModalOpen(false)}
                    className="font-bold cursor-pointer"
                  >
                    Close Details
                  </Button>
                </div>
              </div>
            )}
          </Modal>

          {/* Modal for Course Details */}
          <Modal
            isOpen={isCourseModalOpen}
            onClose={() => setIsCourseModalOpen(false)}
            title="Course Details Overview"
          >
            {selectedCourse && (
              <div className="space-y-6 text-text-desc animate-in fade-in duration-200">
                {/* Header Banner */}
                <div className="flex flex-col sm:flex-row gap-5 border-b border-border/80 pb-5">
                  <div className="w-full sm:w-32 h-20 bg-background-alt border border-border rounded-xl overflow-hidden flex-shrink-0 relative">
                    {selectedCourse.image ? (
                      <img src={selectedCourse.image} alt={selectedCourse.title} className="object-cover w-full h-full" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary">
                        <BookOpen className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-black text-text-main text-base leading-snug">{selectedCourse.title}</h4>
                    <div className="flex flex-wrap gap-2 mt-2.5">
                      <span className="px-2.5 py-0.5 text-[10px] rounded uppercase font-bold bg-primary/10 text-primary border border-primary/20">
                        {selectedCourse.tag}
                      </span>
                      <span className="px-2.5 py-0.5 text-[10px] rounded uppercase font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                        {selectedCourse.level}
                      </span>
                      <span className="px-2.5 py-0.5 text-[10px] rounded uppercase font-bold bg-purple-500/10 text-purple-500 border border-purple-500/20">
                        {selectedCourse.language}
                      </span>
                      <span className={`px-2.5 py-0.5 text-[10px] rounded uppercase font-bold ${
                        selectedCourse.isPublished 
                          ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/20" 
                          : "bg-background-alt text-text-muted border border-border"
                      }`}>
                        {selectedCourse.isPublished ? "Published" : "Draft"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Metrics Card Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center border-b border-border/80 pb-5">
                  <div className="bg-background-alt p-3 rounded-xl border border-border">
                    <span className="text-[10px] text-text-muted uppercase font-bold block">Discount Price</span>
                    <span className="text-xs font-extrabold text-text-main mt-1 block">
                      ₹{selectedCourse.discountPrice || selectedCourse.price}
                    </span>
                  </div>
                  <div className="bg-background-alt p-3 rounded-xl border border-border">
                    <span className="text-[10px] text-text-muted uppercase font-bold block">Original Price</span>
                    <span className="text-xs font-extrabold text-text-muted line-through mt-1 block">
                      ₹{selectedCourse.price}
                    </span>
                  </div>
                  <div className="bg-background-alt p-3 rounded-xl border border-border">
                    <span className="text-[10px] text-text-muted uppercase font-bold block">Duration</span>
                    <span className="text-xs font-extrabold text-text-main mt-1 block truncate">
                      {selectedCourse.duration}
                    </span>
                  </div>
                  <div className="bg-background-alt p-3 rounded-xl border border-border">
                    <span className="text-[10px] text-text-muted uppercase font-bold block">Rating</span>
                    <span className="text-xs font-extrabold text-text-main mt-1 block">
                      {selectedCourse.rating || 0} / 5
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h5 className="text-xs font-bold text-text-main uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-primary" /> Description
                  </h5>
                  <p className="text-xs text-text-desc leading-relaxed bg-background-alt/50 border border-border p-3 rounded-xl max-h-32 overflow-y-auto">
                    {selectedCourse.description}
                  </p>
                </div>

                {/* Promo Video Link */}
                {selectedCourse.video && (
                  <div className="bg-background-alt/40 border border-border p-3.5 rounded-xl flex items-center justify-between">
                    <div>
                      <h5 className="text-xs font-bold text-text-main uppercase tracking-wider flex items-center gap-1.5">
                        <Video className="w-4 h-4 text-primary" /> Intro Promo Video
                      </h5>
                      <span className="text-[10px] text-text-muted block mt-0.5">Short course introduction snippet</span>
                    </div>
                    <a
                      href={selectedCourse.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-xs font-bold rounded-xl transition-all"
                    >
                      <Link2 className="w-3.5 h-3.5" /> Watch Video
                    </a>
                  </div>
                )}

                {/* Outcomes & Requirements Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 border-b border-border/80 pb-5">
                  {/* Requirements */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-text-main uppercase tracking-wider">Prerequisites</h5>
                    {selectedCourse.requirements && selectedCourse.requirements.length > 0 ? (
                      <ul className="space-y-2 text-xs text-text-desc pl-1">
                        {selectedCourse.requirements.map((req, idx) => (
                          <li key={idx} className="flex gap-2 items-start">
                            <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-xs text-text-muted italic">No requirements specified.</span>
                    )}
                  </div>

                  {/* Outcomes */}
                  <div className="space-y-3">
                    <h5 className="text-xs font-bold text-text-main uppercase tracking-wider">What You Will Learn</h5>
                    {selectedCourse.whatYouWillLearn && selectedCourse.whatYouWillLearn.length > 0 ? (
                      <ul className="space-y-2 text-xs text-text-desc pl-1">
                        {selectedCourse.whatYouWillLearn.map((outcome, idx) => (
                          <li key={idx} className="flex gap-2 items-start">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <span className="text-xs text-text-muted italic">No outcomes specified.</span>
                    )}
                  </div>
                </div>

                {/* Syllabus Modules details */}
                <div className="space-y-3">
                  <h5 className="text-xs font-bold text-text-main uppercase tracking-wider">
                    Curriculum Syllabus ({selectedCourse.syllabus?.length || 0} Modules)
                  </h5>
                  {selectedCourse.syllabus && selectedCourse.syllabus.length > 0 ? (
                    <div className="space-y-4 max-h-80 overflow-y-auto pr-2">
                      {selectedCourse.syllabus.map((mod, mIdx) => (
                        <div key={mIdx} className="bg-background border border-border rounded-xl overflow-hidden shadow-sm text-left">
                          {/* Module title header */}
                          <div className="p-3 bg-background-alt/60 border-b border-border flex justify-between items-start gap-4">
                            <div>
                              <h6 className="text-xs font-extrabold text-text-main">
                                Module {mIdx + 1}: {mod.moduleTitle}
                              </h6>
                              {mod.moduleDescription && (
                                <p className="text-[10px] text-text-muted mt-0.5 leading-relaxed">{mod.moduleDescription}</p>
                              )}
                            </div>
                            <span className="text-[10px] bg-background border border-border px-2 py-0.5 rounded text-text-muted font-bold whitespace-nowrap">
                              {mod.chapters?.length || 0} Lessons
                            </span>
                          </div>

                          {/* Module chapters (lessons) */}
                          <div className="p-3 space-y-3">
                            {mod.chapters && mod.chapters.length > 0 ? (
                              mod.chapters.map((chap, cIdx) => (
                                <div key={cIdx} className="text-xs p-3 bg-background-card border border-border/80 rounded-xl space-y-2.5 shadow-inner">
                                  <div className="flex justify-between items-start gap-3">
                                    <div className="flex gap-2.5 items-start">
                                      <span className="font-bold text-text-muted">{mIdx + 1}.{cIdx + 1}</span>
                                      <div>
                                        <span className="font-bold text-text-main block">{chap.title}</span>
                                        <span className="flex items-center gap-1.5 text-[10px] text-text-muted mt-1 uppercase font-semibold">
                                          {chap.contentType === "recorded" && <Video className="w-3 h-3 text-sky-500" />}
                                          {chap.contentType === "live" && <Calendar className="w-3 h-3 text-emerald-500" />}
                                          {chap.contentType === "offline" && <FileText className="w-3 h-3 text-amber-500" />}
                                          <span>{chap.contentType} lesson</span>
                                          {chap.isPreview && (
                                            <span className="bg-emerald-500/10 text-emerald-500 px-1.5 py-0.2 rounded border border-emerald-500/20 text-[9px] lowercase font-bold ml-2">
                                              free preview
                                            </span>
                                          )}
                                        </span>
                                      </div>
                                    </div>
                                  </div>

                                  {/* Recorded Video Lesson Details */}
                                  {chap.contentType === "recorded" && chap.recordedVideo && (
                                    <div className="text-[10px] bg-background-alt/50 border border-border p-2 rounded-lg flex justify-between items-center text-text-desc">
                                      <span className="font-medium">Video Duration: {chap.recordedVideo.duration || 'N/A'}</span>
                                      {chap.recordedVideo.url && (
                                        <a
                                          href={chap.recordedVideo.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-primary font-bold hover:underline inline-flex items-center gap-1"
                                        >
                                          <Link2 className="w-3 h-3" /> Watch Video
                                        </a>
                                      )}
                                    </div>
                                  )}

                                  {/* Live Stream Lesson Details */}
                                  {chap.contentType === "live" && chap.liveSession && (
                                    <div className="text-[10px] bg-background-alt/50 border border-border p-2.5 rounded-lg space-y-1.5 text-text-desc">
                                      <div className="flex justify-between">
                                        <span className="font-semibold text-text-muted">Start:</span>
                                        <span className="font-bold text-text-main">
                                          {chap.liveSession.startDate ? new Date(chap.liveSession.startDate).toLocaleString('en-IN', {
                                            dateStyle: 'medium',
                                            timeStyle: 'short'
                                          }) : 'N/A'}
                                        </span>
                                      </div>
                                      <div className="flex justify-between items-center pt-1 border-t border-border/40">
                                        <span className="font-semibold text-text-muted">Meeting URL:</span>
                                        {chap.liveSession.meetingLink ? (
                                          <a
                                            href={chap.liveSession.meetingLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-emerald-500 font-bold hover:underline"
                                          >
                                            Join Live Session
                                          </a>
                                        ) : (
                                          <span className="text-text-muted italic">Link not provided</span>
                                        )}
                                      </div>
                                    </div>
                                  )}

                                  {/* Offline Content Notes & PDF Details */}
                                  {chap.contentType === "offline" && chap.offlineContent && (
                                    <div className="text-[10px] bg-background-alt/50 border border-border p-2.5 rounded-lg space-y-1.5 text-text-desc">
                                      {chap.offlineContent.notes && (
                                        <p className="leading-relaxed">
                                          <span className="font-bold text-text-muted block mb-0.5">Notes:</span>
                                          {chap.offlineContent.notes}
                                        </p>
                                      )}
                                      {chap.offlineContent.pdfUrl && (
                                        <div className="flex justify-between items-center pt-1 border-t border-border/40">
                                          <span className="font-semibold text-text-muted">PDF Resource:</span>
                                          <a
                                            href={chap.offlineContent.pdfUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-amber-500 font-bold hover:underline inline-flex items-center gap-1"
                                          >
                                            <FileText className="w-3 h-3" /> Download PDF
                                          </a>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              ))
                            ) : (
                              <p className="text-[10px] text-text-muted italic text-center py-2">No chapters in this module.</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-text-muted italic bg-background-alt/30 border border-dashed border-border p-4 rounded-xl text-center">
                      No curriculum modules defined.
                    </p>
                  )}
                </div>

                {/* Close Button */}
                <div className="flex justify-end pt-2">
                  <Button
                    variant="primary"
                    onClick={() => setIsCourseModalOpen(false)}
                    className="font-bold cursor-pointer"
                  >
                    Close Details
                  </Button>
                </div>
              </div>
            )}
          </Modal>

          {/* TAB CONTENT: MANAGE BLOGS */}
          {activeTab === "blogs" && (
            <div className="space-y-6 animate-in fade-in duration-300 text-left">
              {/* Top sub-navigation tabs (BullRise vs PaxTechs) */}
              <div className="flex gap-4 border-b border-border/80 pb-0.5">
                <button
                  type="button"
                  onClick={() => setActiveBlogSubTab("bullrise")}
                  className={`pb-3 font-bold text-sm tracking-wide border-b-2 px-1 cursor-pointer transition-all ${
                    activeBlogSubTab === "bullrise"
                      ? "border-primary text-primary"
                      : "border-transparent text-text-muted hover:text-text-main"
                  }`}
                >
                  BullRise Blogs
                </button>
                <button
                  type="button"
                  onClick={() => setActiveBlogSubTab("paxtechs")}
                  className={`pb-3 font-bold text-sm tracking-wide border-b-2 px-1 cursor-pointer transition-all ${
                    activeBlogSubTab === "paxtechs"
                      ? "border-primary text-primary"
                      : "border-transparent text-text-muted hover:text-text-main"
                  }`}
                >
                  PaxTechs Blogs
                </button>
              </div>

              {/* Table Card for blogs */}
              <Card className="bg-background-card border border-border overflow-hidden transition-colors duration-300">
                {blogsLoading ? (
                  <div className="py-20 text-center">
                    <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
                    <span className="text-text-muted text-sm">Fetching blogs...</span>
                  </div>
                ) : blogs.filter(b => b.type === activeBlogSubTab).length === 0 ? (
                  <div className="py-20 text-center text-text-muted">
                    No blog posts found for this platform. Click "Create Blog Post" to add one!
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-border text-xs font-bold text-text-muted uppercase bg-background-alt/50">
                          <th className="py-4 px-6">Image / Title</th>
                          <th className="py-4 px-6">Slug</th>
                          <th className="py-4 px-6">Category / Read Time</th>
                          <th className="py-4 px-6">Author</th>
                          <th className="py-4 px-6">Status</th>
                          <th className="py-4 px-6 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {blogs
                          .filter(b => b.type === activeBlogSubTab)
                          .map((blog) => (
                            <tr key={blog._id} className="border-b border-border/60 hover:bg-background-alt/30 transition-all">
                              <td className="py-4 px-6 flex items-center gap-4">
                                <div className="w-16 h-11 bg-background-alt border border-border rounded overflow-hidden flex-shrink-0 relative">
                                  {blog.image && <img src={blog.image} alt={blog.title} className="object-cover w-full h-full" />}
                                </div>
                                <div className="overflow-hidden">
                                  <span className="font-bold text-text-main hover:text-primary transition-all block truncate max-w-xs">{blog.title}</span>
                                  <span className="text-[11px] text-text-muted block mt-0.5">{new Date(blog.createdAt).toLocaleDateString()}</span>
                                </div>
                              </td>
                              <td className="py-4 px-6 font-mono text-xs text-text-desc">{blog.slug}</td>
                              <td className="py-4 px-6">
                                <span className="block text-text-main font-medium">{blog.category}</span>
                                <span className="block text-[11px] text-text-muted">{blog.readTime}</span>
                              </td>
                              <td className="py-4 px-6 text-text-desc font-medium">{blog.authorName}</td>
                              <td className="py-4 px-6">
                                <span className={`px-2 py-0.5 text-[10px] rounded uppercase font-bold ${
                                  blog.status === "published" 
                                    ? "bg-emerald-500/15 text-emerald-500 border border-emerald-500/20" 
                                    : "bg-amber-500/15 text-amber-500 border border-amber-500/20"
                                }`}>
                                  {blog.status}
                                </span>
                              </td>
                              <td className="py-4 px-6 text-right">
                                <div className="flex justify-end gap-2.5">
                                  <button
                                    type="button"
                                    onClick={() => handleEditBlogClick(blog)}
                                    className="p-1.5 bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/30 text-primary rounded-lg transition-all cursor-pointer shadow-sm"
                                    title="Edit Blog"
                                  >
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteBlog(blog._id)}
                                    className="p-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/30 text-red-500 rounded-lg transition-all cursor-pointer shadow-sm"
                                    title="Delete Blog"
                                  >
                                    <Trash className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </Card>
            </div>
          )}

          {/* Blog Add/Edit Modal */}
          <Modal
            isOpen={isBlogModalOpen}
            onClose={() => setIsBlogModalOpen(false)}
            title={editingBlogId ? "Edit Blog Post" : "Create New Blog Post"}
          >
            <form onSubmit={handleBlogSubmit} className="p-6 space-y-6 text-left max-h-[80vh] overflow-y-auto">
              {blogFormStatus && (
                <div className={`p-4 rounded-xl flex items-center gap-3 border animate-in slide-in-from-top duration-300 ${
                  blogFormStatus.success 
                    ? "bg-emerald-950/15 border-emerald-800/30 text-emerald-500" 
                    : "bg-red-950/15 border-red-800/30 text-red-500"
                }`}>
                  {blogFormStatus.success ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                  <span className="text-xs font-bold leading-snug">{blogFormStatus.message}</span>
                </div>
              )}

              {/* Title & Slug */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Blog Title</label>
                  <input
                    type="text"
                    value={blogTitle}
                    onChange={(e) => {
                      setBlogTitle(e.target.value);
                      if (!editingBlogId) {
                        setBlogSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, ""));
                      }
                    }}
                    placeholder="e.g. Next.js 14 Speed Tuning"
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Blog Slug</label>
                  <input
                    type="text"
                    value={blogSlug}
                    onChange={(e) => setBlogSlug(e.target.value.toLowerCase().replace(/[^a-z0-9\-]+/g, ""))}
                    placeholder="e.g. nextjs-14-speed-tuning"
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                    required
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Excerpt (Short Description)</label>
                <textarea
                  value={blogExcerpt}
                  onChange={(e) => setBlogExcerpt(e.target.value)}
                  placeholder="Provide a brief summary snippet for the blog card grid..."
                  className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5 min-h-[70px]"
                />
              </div>

              {/* Main Content */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Blog Body Content</label>
                <textarea
                  value={blogContent}
                  onChange={(e) => setBlogContent(e.target.value)}
                  placeholder="Write your main article content here..."
                  className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5 min-h-[180px]"
                  required
                />
              </div>

              {/* Category & Read Time & Status */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Category</label>
                  <input
                    type="text"
                    value={blogCategory}
                    onChange={(e) => setBlogCategory(e.target.value)}
                    placeholder="e.g. Web Development"
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Read Time</label>
                  <input
                    type="text"
                    value={blogReadTime}
                    onChange={(e) => setBlogReadTime(e.target.value)}
                    placeholder="e.g. 5 min read"
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Status</label>
                  <select
                    value={blogStatus}
                    onChange={(e) => setBlogStatus(e.target.value)}
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm p-3.5 cursor-pointer"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              {/* Author Name & Type (Read-only, matches active tab) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Author Name</label>
                  <input
                    type="text"
                    value={blogAuthorName}
                    onChange={(e) => setBlogAuthorName(e.target.value)}
                    placeholder="Admin"
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Target Platform</label>
                  <input
                    type="text"
                    value={activeBlogSubTab.toUpperCase()}
                    className="w-full bg-background border border-border rounded-xl text-text-muted outline-none transition-all text-sm p-3.5 cursor-not-allowed opacity-70 font-bold"
                    disabled
                  />
                </div>
              </div>

              {/* SEO FIELDS (Meta Title, Description, Keywords) */}
              <div className="border-t border-border/80 pt-6 space-y-6">
                <h4 className="text-sm font-black text-text-main flex items-center gap-2">
                  <Globe className="w-4 h-4 text-primary" /> SEO Metadata Settings
                </h4>
                
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Meta Title</label>
                  <input
                    type="text"
                    value={blogMetaTitle}
                    onChange={(e) => setBlogMetaTitle(e.target.value)}
                    placeholder="Recommended: Under 60 characters..."
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Meta Description</label>
                  <textarea
                    value={blogMetaDescription}
                    onChange={(e) => setBlogMetaDescription(e.target.value)}
                    placeholder="Recommended: Under 160 characters to optimize Google search snippet..."
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5 min-h-[70px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Meta Keywords</label>
                  <input
                    type="text"
                    value={blogMetaKeywords}
                    onChange={(e) => setBlogMetaKeywords(e.target.value)}
                    placeholder="Comma separated values, e.g. web dev, speed, seo"
                    className="w-full bg-background border border-border rounded-xl text-text-main outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm placeholder-text-muted p-3.5"
                  />
                </div>
              </div>

              {/* Thumbnail Image upload */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Cover Thumbnail Image</label>
                <div className="flex flex-col md:flex-row items-center gap-6 p-5 border border-dashed border-border rounded-2xl bg-background-alt/50">
                  <div className="w-32 h-20 bg-background border border-border rounded overflow-hidden relative shrink-0">
                    {blogImagePreview ? (
                      <img src={blogImagePreview} alt="Blog cover preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-muted text-[10px] uppercase font-bold">No Image</div>
                    )}
                  </div>
                  <div className="flex-grow w-full text-left">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (file) {
                          setBlogImageFile(file);
                          setBlogImagePreview(URL.createObjectURL(file));
                        }
                      }}
                      className="hidden"
                      id="blog-image-input"
                    />
                    <label
                      htmlFor="blog-image-input"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-border hover:border-primary/50 hover:bg-background-card rounded-xl text-xs font-bold text-text-main cursor-pointer transition-all shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5 text-primary" /> Select New Image
                    </label>
                    <p className="text-[10px] text-text-muted mt-2">Recommended resolution: 1200x800. Format: PNG, JPG, WEBP.</p>
                  </div>
                </div>
              </div>

              {/* Submit Actions */}
              <div className="border-t border-border/80 pt-6 flex justify-end gap-3.5">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsBlogModalOpen(false)}
                  className="font-bold px-6 cursor-pointer"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  disabled={blogSubmitLoading}
                  className="font-bold px-8 cursor-pointer"
                >
                  {blogSubmitLoading ? "Saving Changes..." : editingBlogId ? "Save Post" : "Publish Post"}
                </Button>
              </div>
            </form>
          </Modal>
        </div>
      </main>
    </div>
  );
}
