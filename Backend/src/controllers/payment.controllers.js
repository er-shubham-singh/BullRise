import razorpay from "../config/razorpay.js";
import crypto from "crypto";
import { Course } from "../models/course.models.js";
import { User } from "../models/user.models.js";
import { Enrollment } from "../models/enrollment.models.js";
import transporter from "../config/email.js";
import { generateEnrollmentTemplate } from "../utils/emailTemplate.js";

const createOrder = async (req, res) => {
  try {
    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ success: false, error: "Course ID is required" });
    }

    const userId = req.user._id;

    // Check if already enrolled
    const user = await User.findById(userId);
    if (user.enrolledCourses.includes(courseId)) {
      return res.status(400).json({ success: false, error: "You are already enrolled in this course" });
    }

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, error: "Course not found" });
    }

    const price = course.discountPrice > 0 && course.discountPrice < course.price 
      ? course.discountPrice 
      : course.price;

    const amount = Math.round(price * 100); // Razorpay requires amount in paisa

    // Auto-enroll if free
    if (amount <= 0) {
      user.enrolledCourses.push(courseId);
      await user.save();

      await Enrollment.create({
        user: userId,
        course: courseId,
        paymentId: "FREE_ENROLLMENT",
        orderId: "FREE_ORDER",
        amountPaid: 0
      });

      const mailOptions = {
        from: `"${process.env.SMTP_FROM || 'BULLRISE'}" <${process.env.SMTP_EMAIL}>`,
        to: user.email,
        subject: "BULLRISE - Enrollment Successful (Free Course)",
        html: generateEnrollmentTemplate(course.title, `${user.firstName} ${user.lastName}`, 0, "FREE_ORDER"),
      };
      await transporter.sendMail(mailOptions);

      const updatedUser = await User.findById(userId).select("-password");
      return res.status(200).json({
        success: true,
        message: "Successfully enrolled in free course",
        isFree: true,
        user: updatedUser
      });
    }

    const options = {
      amount,
      currency: "INR",
      receipt: `rcpt_${courseId.toString().slice(-8)}_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    return res.status(200).json({
      success: true,
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      courseId
    });

  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const verifyPayment = async (req, res) => {
  try {
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, courseId } = req.body;

    if (!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !courseId) {
      return res.status(400).json({ success: false, error: "All payment verification fields are required" });
    }

    const userId = req.user._id;

    // Verify HMAC-SHA256 signature
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET_KEY)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return res.status(400).json({ success: false, error: "Payment verification failed (invalid signature)" });
    }

    const user = await User.findById(userId);
    if (!user.enrolledCourses.includes(courseId)) {
      user.enrolledCourses.push(courseId);
      await user.save();
    }

    const course = await Course.findById(courseId);
    const amountPaid = course.discountPrice > 0 && course.discountPrice < course.price 
      ? course.discountPrice 
      : course.price;

    const enrollment = await Enrollment.create({
      user: userId,
      course: courseId,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      amountPaid
    });

    const mailOptions = {
      from: `"${process.env.SMTP_FROM || 'BULLRISE'}" <${process.env.SMTP_EMAIL}>`,
      to: user.email,
      subject: `BULLRISE - Enrollment Confirmed: ${course.title}`,
      html: generateEnrollmentTemplate(course.title, `${user.firstName} ${user.lastName}`, amountPaid, razorpay_order_id),
    };

    try {
      await transporter.sendMail(mailOptions);
    } catch (mailError) {
      console.error("Payment confirmation mail failed:", mailError);
    }

    const updatedUser = await User.findById(userId).select("-password");

    return res.status(200).json({
      success: true,
      message: "Payment verified and enrollment successful",
      user: updatedUser,
      enrollment
    });

  } catch (error) {
    console.error("Error verifying payment:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getMyCourses = async (req, res) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId).populate({
      path: "enrolledCourses",
      populate: {
        path: "owner",
        select: "firstName lastName email"
      }
    });

    return res.status(200).json({
      success: true,
      courses: user.enrolledCourses || []
    });

  } catch (error) {
    console.error("Error fetching enrolled courses:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

const getAllEnrollments = async (req, res) => {
  try {
    if (req.user.role?.toLowerCase() !== "admin") {
      return res.status(403).json({ success: false, error: "Unauthorized user: Admin access only" });
    }

    const enrollments = await Enrollment.find()
      .populate({
        path: "user",
        select: "firstName lastName email profileImage"
      })
      .populate({
        path: "course",
        select: "title price discountPrice image"
      })
      .sort({ enrolledAt: -1 });

    return res.status(200).json({
      success: true,
      enrollments: enrollments || []
    });

  } catch (error) {
    console.error("Error fetching all enrollments for admin:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

export { createOrder, verifyPayment, getMyCourses, getAllEnrollments };
