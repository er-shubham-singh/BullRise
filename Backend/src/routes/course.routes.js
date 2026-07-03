import express from "express";
import { createCourse, getCourses, getCourseById, updateCourse, deleteCourse } from "../controllers/courses.controolers.js";
import { protect } from "../middlewere/auth.middlewere.js";
import upload from "../middlewere/upload.middlewere.js";

const router = express.Router();

// Route to get all courses
router.get("/", getCourses);

// Route to get a single course by ID
router.get("/:id", getCourseById);

// Route to create a new course
// Expects multipart/form-data with fields:
// - text fields: title, description, price, discountPrice, tag, language, duration
// - files: image (single file), video (single file)
router.post(
  "/create",
  protect,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  createCourse
);

// Route to update an existing course
router.put(
  "/:id",
  protect,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  updateCourse
);

// Route to delete a course
router.delete("/:id", protect, deleteCourse);

export default router;
