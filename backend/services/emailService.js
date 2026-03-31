// You'll need to install nodemailer: npm install nodemailer
const nodemailer = require('nodemailer');
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});
const sendPurchaseConfirmation = async (userEmail, userName, courseTitle) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: userEmail,
    subject: 'Course Purchase Confirmation - EduHub',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #2563eb;">Thank You for Your Purchase!</h1>
        <p>Dear ${userName},</p>
        <p>You have successfully purchased the course: <strong>${courseTitle}</strong></p>
        <p>You can now access this course from your dashboard.</p>
        <a href="${process.env.FRONTEND_URL}/my-courses" style="background-color: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block; margin-top: 20px;">
          Access Your Course
        </a>
        <p style="margin-top: 30px; color: #666;">Happy Learning!<br/>The EduHub Team</p>
      </div>
    `,
  };
  try {
    await transporter.sendMail(mailOptions);
    console.log('Email sent successfully');
  } catch (error) {
    console.error('Error sending email:', error);
  }
};
module.exports = { sendPurchaseConfirmation };