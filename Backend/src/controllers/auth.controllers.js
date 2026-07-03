import { User } from "../models/user.models.js";
import { OTP } from "../models/otp.models.js";
import transporter from "../config/email.js";
import { generateOTPTemplate } from "../utils/emailTemplate.js";
import jwt from "jsonwebtoken";
import cloudinary from "../config/claudinary.js";
import fs from "fs";

// Helper to generate a 6-digit OTP
const generateOTP = () => Math.floor(100000 + Math.random() * 900000).toString();

const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: "Email is required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ success: false, error: "Email already registered" });
    }

    const otp = generateOTP();

    // Store or update OTP in DB
    await OTP.findOneAndUpdate(
      { email, type: "verification" },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // Send Mail
    const mailOptions = {
      from: `"${process.env.SMTP_FROM || 'BULLRISE'}" <${process.env.SMTP_EMAIL}>`,
      to: email,
      subject: "BULLRISE - Verify Your Email Address",
      html: generateOTPTemplate(otp, "verification"),
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully to your email. Valid for 10 minutes.",
    });

  } catch (error) {
    console.error("Error sending OTP:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ success: false, error: "Email and OTP are required" });
    }

    const otpRecord = await OTP.findOne({ email, otp, type: "verification" });
    if (!otpRecord) {
      return res.status(400).json({ success: false, error: "Invalid or expired OTP" });
    }

    // Delete the verified OTP immediately
    await OTP.deleteOne({ _id: otpRecord._id });

    // Generate short-lived registration token (valid for 15 mins)
    const signupToken = jwt.sign(
      { email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    return res.status(200).json({
      success: true,
      message: "Email verified successfully",
      signupToken,
      email,
    });

  } catch (error) {
    console.error("Error verifying OTP:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const register = async (req, res) => {
  try {
    const {
      signupToken,
      firstName,
      lastName,
      mobileNo,
      password,
      confirmPassword,
      role
    } = req.body;

    if (!signupToken) {
      return res.status(400).json({
        success: false,
        error: "Verification token is required. Please verify email first.",
      });
    }

    if (
      [firstName, lastName, password, confirmPassword]
        .some((field) => !field || field.trim() === "")
    ) {
      return res.status(400).json({
        success: false,
        error: "All fields are required",
      });
    }

    if (!mobileNo) {
      return res.status(400).json({
        success: false,
        error: "Mobile number is required",
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        error: "Passwords do not match",
      });
    }

    // Verify signupToken to extract email
    let decoded;
    try {
      decoded = jwt.verify(signupToken, process.env.ACCESS_TOKEN_SECRET);
    } catch (err) {
      return res.status(400).json({
        success: false,
        error: "Registration session has expired. Please verify your email again.",
      });
    }

    const email = decoded.email;

    const existingUser = await User.findOne({
      $or: [{ email }, { mobileNo }],
    });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: "User with this email or mobile number already exists",
      });
    }

    // Create user with isAdmin: false by default
    const user = await User.create({
      firstName,
      lastName,
      email,
      mobileNo,
      password,
      role: role || "User",
      isEmailVerified: true,
      isAdmin: false
    });

    const accessToken = await user.generateAccessToken();
    const registeredUser = await User.findById(user._id).select("-password");

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      accessToken,
      user: registeredUser,
    });

  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { mobileNo, password } = req.body;

    if (!mobileNo || !password) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    const user = await User.findOne({ mobileNo });

    if (!user) {
      return res.status(400).json({ success: false, error: "User Not Found" });
    }

    if (!(await user.isPasswordCorrect(password))) {
      return res.status(400).json({ success: false, error: "Invalid Password" });
    }

    const accessToken = await user.generateAccessToken();
    const loggedInUser = await User.findById(user._id).select("-password");

    return res.status(200).json({
      success: true,
      message: "User logged in successfully",
      accessToken,
      user: loggedInUser
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) {
      return res.status(400).json({ success: false, error: "Email is required" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, error: "User with this email does not exist" });
    }

    const otp = generateOTP();

    // Store or update OTP in DB
    await OTP.findOneAndUpdate(
      { email, type: "reset" },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // Send Mail
    const mailOptions = {
      from: `"${process.env.SMTP_FROM || 'BULLRISE'}" <${process.env.SMTP_EMAIL}>`,
      to: email,
      subject: "BULLRISE - Password Reset Request",
      html: generateOTPTemplate(otp, "reset"),
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Password reset OTP sent to your email. Valid for 10 minutes.",
    });

  } catch (error) {
    console.error("Error in forgotPassword:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const verifyResetOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    if (!email || !otp) {
      return res.status(400).json({ success: false, error: "Email and OTP are required" });
    }

    const otpRecord = await OTP.findOne({ email, otp, type: "reset" });
    if (!otpRecord) {
      return res.status(400).json({ success: false, error: "Invalid or expired OTP" });
    }

    // Delete the verified OTP immediately
    await OTP.deleteOne({ _id: otpRecord._id });

    // Generate short-lived reset token (valid for 15 mins)
    const resetToken = jwt.sign(
      { email },
      process.env.ACCESS_TOKEN_SECRET,
      { expiresIn: "15m" }
    );

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully. You can now reset your password.",
      resetToken,
    });

  } catch (error) {
    console.error("Error in verifyResetOTP:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { resetToken, newPassword, confirmPassword } = req.body;
    if (!resetToken || !newPassword || !confirmPassword) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    if (newPassword !== confirmPassword) {
      return res.status(400).json({ success: false, error: "Passwords do not match" });
    }

    // Verify token
    let decoded;
    try {
      decoded = jwt.verify(resetToken, process.env.ACCESS_TOKEN_SECRET);
    } catch (err) {
      return res.status(400).json({
        success: false,
        error: "Password reset session has expired. Please start over.",
      });
    }

    const email = decoded.email;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    // Update password
    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successful. You can now log in.",
    });

  } catch (error) {
    console.error("Error in resetPassword:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const googleLogin = async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) {
      return res.status(400).json({ success: false, error: "Firebase ID Token is required" });
    }

    const firebaseApiKey = process.env.FIREBASE_API_KEY;
    if (!firebaseApiKey) {
      return res.status(500).json({ success: false, error: "Firebase API Key is not configured on server" });
    }

    const firebaseResponse = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${firebaseApiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken })
      }
    );
    
    const data = await firebaseResponse.json();
    if (!firebaseResponse.ok || !data.users || data.users.length === 0) {
      return res.status(400).json({ success: false, error: data.error?.message || "Invalid Firebase ID Token" });
    }
    
    const firebaseUser = data.users[0];
    const { email, displayName, photoUrl } = firebaseUser;

    if (!email) {
      return res.status(400).json({ success: false, error: "Google account does not provide an email" });
    }

    let user = await User.findOne({ email });
    if (!user) {
      const nameParts = (displayName || "Google User").split(" ");
      const firstName = nameParts[0] || "Google";
      const lastName = nameParts.slice(1).join(" ") || "User";
      const dummyPassword = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

      user = await User.create({
        firstName,
        lastName,
        email,
        password: dummyPassword,
        role: "User",
        isAdmin: false,
        isEmailVerified: true,
        profileImage: photoUrl || "",
      });
    }

    const accessToken = await user.generateAccessToken();
    const loggedInUser = await User.findById(user._id).select("-password");

    return res.status(200).json({
      success: true,
      message: "Google login successful",
      accessToken,
      user: loggedInUser
    });

  } catch (error) {
    console.error("Google login error:", error);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, mobileNo } = req.body;
    const userId = req.user._id;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, error: "User not found" });
    }

    if (firstName) user.firstName = firstName;
    if (lastName) user.lastName = lastName;
    
    if (mobileNo !== undefined) {
      if (mobileNo) {
        const existingMobile = await User.findOne({ mobileNo, _id: { $ne: userId } });
        if (existingMobile) {
          return res.status(409).json({ success: false, error: "Mobile number already in use" });
        }
        user.mobileNo = mobileNo;
      } else {
        user.mobileNo = undefined;
      }
    }

    const imageFile = req.file;
    if (imageFile) {
      try {
        console.log("Reading profile image file from local path:", imageFile.path);
        const imageBuffer = fs.readFileSync(imageFile.path);
        const imageBase64 = `data:${imageFile.mimetype};base64,${imageBuffer.toString("base64")}`;

        console.log("Uploading profile image to Cloudinary (Base64)...");
        const imageUploadResult = await cloudinary.uploader.upload(imageBase64, {
          timeout: 120000,
        });
        user.profileImage = imageUploadResult.secure_url;
        console.log("✅ Profile image uploaded successfully:", user.profileImage);
      } catch (uploadError) {
        console.error("Cloudinary profile image upload error:", uploadError);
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
      } catch (err) {}
    }

    await user.save();

    const updatedUser = await User.findById(userId).select("-password");

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });

  } catch (error) {
    console.error("Error updating profile:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

export { sendOTP, verifyOTP, register, login, forgotPassword, verifyResetOTP, resetPassword, googleLogin, updateProfile };