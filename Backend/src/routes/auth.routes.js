import express from 'express'
import {
  login,
  register,
  sendOTP,
  verifyOTP,
  forgotPassword,
  verifyResetOTP,
  resetPassword,
  googleLogin,
  updateProfile
} from "../controllers/auth.controllers.js"
import { protect } from "../middlewere/auth.middlewere.js"
import upload from "../middlewere/upload.middlewere.js"

const router = express.Router()

router.post("/send-otp", sendOTP)
router.post("/verify-otp", verifyOTP)
router.post("/register", register)
router.post("/login", login)
router.post("/forgot-password", forgotPassword)
router.post("/verify-reset-otp", verifyResetOTP)
router.post("/reset-password", resetPassword)
router.post("/google", googleLogin)
router.put("/profile", protect, upload.single("profileImage"), updateProfile)

export default router
