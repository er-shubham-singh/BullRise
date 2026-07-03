import express from "express";
import { 
  createBlog, 
  getBlogs, 
  getBlogBySlug, 
  getBlogById, 
  updateBlog, 
  deleteBlog 
} from "../controllers/blog.controllers.js";
import { protect } from "../middlewere/auth.middlewere.js";
import upload from "../middlewere/upload.middlewere.js";

const router = express.Router();

// Public routes
router.get("/", getBlogs);
router.get("/slug/:slug", getBlogBySlug);
router.get("/:id", getBlogById);

// Admin-only protected routes (accepts multipart/form-data with cover image)
router.post(
  "/create",
  protect,
  upload.fields([{ name: "image", maxCount: 1 }]),
  createBlog
);

router.put(
  "/:id",
  protect,
  upload.fields([{ name: "image", maxCount: 1 }]),
  updateBlog
);

router.delete("/:id", protect, deleteBlog);

export default router;
