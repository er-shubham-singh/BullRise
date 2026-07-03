import express from "express";
import { createOrder, verifyPayment, getMyCourses, getAllEnrollments } from "../controllers/payment.controllers.js";
import { protect } from "../middlewere/auth.middlewere.js";

const router = express.Router();

router.post("/create-order", protect, createOrder);
router.post("/verify-payment", protect, verifyPayment);
router.get("/my-courses", protect, getMyCourses);
router.get("/admin/enrollments", protect, getAllEnrollments);

export default router;
