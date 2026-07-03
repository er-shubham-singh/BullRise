import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false,
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASS,
  },
});

// Verify SMTP Connection
transporter.verify((error, success) => {
  if (error) {
    console.error("❌ SMTP Configuration Error:");
    console.error(error);
  } else {
    console.log("✅ SMTP Server is ready to send emails");
    console.log("📧 Email:", process.env.SMTP_EMAIL);
    console.log("🚀 Success:", success);
  }
});

export default transporter;