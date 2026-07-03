import mongoose from 'mongoose';

const otpSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
    },
    otp: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ["verification", "reset"],
        default: "verification"
    },
    createdAt: {
        type: Date,
        default: Date.now,
        expires: 600 // 600 seconds = 10 minutes
    }
});

export const OTP = mongoose.model("OTP", otpSchema);
