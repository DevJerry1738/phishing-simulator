const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const generateEmailHTML = (template, trackingURL) => {
  switch (template) {
    case 'Office365':
      return `
        <p>Dear User,</p>
        <p>We’ve detected unusual sign-in activity in your Office 365 account.</p>
        <p>Please <a href="${trackingURL}">log in to verify</a>.</p>
        <p>Microsoft 365 Team</p>
      `;
    case 'HR_Payslip':
      return `
        <p>Hello,</p>
        <p>Your monthly payslip is ready. For security reasons, please <a href="${trackingURL}">log in to view it</a>.</p>
        <p>HR Department</p>
      `;
    case 'CovidNotice':
      return `
        <p>⚠️ COVID-19 Important Notice</p>
        <p>New safety guidelines have been issued. Kindly <a href="${trackingURL}">review the full notice</a>.</p>
        <p>Company Health & Safety</p>
      `;
    default:
      return `
        <p>This is a security alert. Please <a href="${trackingURL}">log in to view details</a>.</p>
      `;
  }
};

const sendPhishingEmail = async ({ to, subject, html }) => {
  try {
    const mailOptions = {
      from: `"Security Alert" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('📤 Email sent:', info.response);
  } catch (err) {
    console.error('❌ Email error:', err);
  }
};

module.exports = {
  sendPhishingEmail,
  generateEmailHTML, // ✅ Make sure this is included
};
