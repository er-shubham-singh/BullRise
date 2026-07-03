export const generateOTPTemplate = (otp, type = "verification") => {
  const isReset = type === "reset";
  const title = isReset ? "Reset Your Password" : "Verify Your Email";
  const message = isReset
    ? "We received a request to reset your password. Use the following 6-digit One-Time Password (OTP) to complete the process. This OTP is valid for 10 minutes."
    : "Thank you for joining BULLRISE! To complete your registration, please verify your email address using the following 6-digit One-Time Password (OTP). This OTP is valid for 10 minutes.";

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>${title}</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f4f8fc;
          margin: 0;
          padding: 0;
          color: #4b5563;
        }
        .container {
          max-width: 600px;
          margin: 40px auto;
          background-color: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e5e7eb;
        }
        .header {
          background-color: #090d16;
          padding: 30px;
          text-align: center;
        }
        .logo {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #ffffff;
        }
        .logo span {
          color: #0080ff;
        }
        .content {
          padding: 40px 30px;
          text-align: center;
        }
        .title {
          font-size: 24px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 20px;
        }
        .message {
          font-size: 16px;
          line-height: 1.6;
          color: #4b5563;
          margin-bottom: 30px;
        }
        .otp-container {
          background-color: #f4f8fc;
          border: 1px dashed #0080ff;
          border-radius: 12px;
          padding: 20px 40px;
          margin: 30px 0;
          display: inline-block;
        }
        .otp-code {
          font-size: 36px;
          font-weight: 800;
          letter-spacing: 6px;
          color: #0080ff;
        }
        .footer {
          background-color: #f4f8fc;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #9ca3af;
          border-top: 1px solid #e5e7eb;
        }
        .footer a {
          color: #0080ff;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">BULL<span>RISE</span></div>
        </div>
        <div class="content">
          <div class="title">${title}</div>
          <p class="message">${message}</p>
          <div class="otp-container">
            <span class="otp-code">${otp}</span>
          </div>
          <p style="font-size: 14px; color: #9ca3af; margin-top: 20px;">
            If you did not make this request, you can safely ignore this email.
          </p>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} BULLRISE. All rights reserved.<br>
          For support, contact <a href="mailto:support@bullrise.com">support@bullrise.com</a>
        </div>
      </div>
    </body>
    </html>
  `;
};

export const generateEnrollmentTemplate = (courseTitle, userName, amount, orderId) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Course Enrollment Confirmed</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f4f8fc;
          margin: 0;
          padding: 0;
          color: #4b5563;
        }
        .container {
          max-width: 600px;
          margin: 40px auto;
          background-color: #ffffff;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
          border: 1px solid #e5e7eb;
        }
        .header {
          background-color: #090d16;
          padding: 30px;
          text-align: center;
        }
        .logo {
          font-size: 28px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #ffffff;
        }
        .logo span {
          color: #0080ff;
        }
        .content {
          padding: 40px 30px;
        }
        .title {
          font-size: 22px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 20px;
          text-align: center;
        }
        .message {
          font-size: 15px;
          line-height: 1.6;
          color: #4b5563;
          margin-bottom: 25px;
        }
        .receipt-card {
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          padding: 20px;
          margin: 25px 0;
        }
        .receipt-title {
          font-weight: 700;
          font-size: 14px;
          color: #111827;
          border-bottom: 1px solid #e2e8f0;
          padding-bottom: 8px;
          margin-bottom: 12px;
          text-transform: uppercase;
        }
        .receipt-row {
          display: flex;
          justify-content: space-between;
          font-size: 13px;
          margin-bottom: 8px;
        }
        .receipt-row:last-child {
          margin-bottom: 0;
          font-weight: 700;
          color: #111827;
        }
        .cta-container {
          text-align: center;
          margin: 30px 0;
        }
        .btn {
          background-color: #0080ff;
          color: #ffffff !important;
          text-decoration: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-weight: 700;
          font-size: 14px;
          display: inline-block;
        }
        .footer {
          background-color: #f4f8fc;
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #9ca3af;
          border-top: 1px solid #e5e7eb;
        }
        .footer a {
          color: #0080ff;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <div class="logo">BULL<span>RISE</span></div>
        </div>
        <div class="content">
          <div class="title">Enrollment Confirmed!</div>
          <p class="message">Hi ${userName},</p>
          <p class="message">
            Congratulations! You have successfully enrolled in <strong>${courseTitle}</strong>. You now have lifetime access to the course content. Click the button below to start learning.
          </p>
          
          <div class="receipt-card">
            <div class="receipt-title">Payment Summary</div>
            <div class="receipt-row">
              <span>Course Name</span>
              <strong>${courseTitle}</strong>
            </div>
            <div class="receipt-row">
              <span>Order ID</span>
              <span>${orderId}</span>
            </div>
            <div class="receipt-row">
              <span>Amount Paid</span>
              <strong>₹${amount}</strong>
            </div>
          </div>

          <div class="cta-container">
            <a href="http://localhost:3000/courses" class="btn">Start Learning Now</a>
          </div>
        </div>
        <div class="footer">
          &copy; ${new Date().getFullYear()} BULLRISE. All rights reserved.<br>
          For support, contact <a href="mailto:support@bullrise.com">support@bullrise.com</a>
        </div>
      </div>
    </body>
    </html>
  `;
};
