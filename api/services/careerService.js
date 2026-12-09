

const transporter = require("../config/mail");
const fs = require("fs/promises");

exports.createCareerService = async (data, file) => {
  const {
    name,
    email,
    phone,
    location,
    experience,
    qualification,
    job,
  } = data;

  if (!name || !email || !phone || !job) {
    throw new Error("Required application details are missing");
  }

  if (!file) {
    throw new Error("Please upload your resume");
  }

  try {
    // Send application notification to Admin
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.RECEIVER_EMAIL,
      replyTo: email,
      subject: `New Career Application: ${job} - ${name}`,
      html: `
        <h2>New Career Application Received</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Position:</b> ${job}</p>
        <p><b>Experience:</b> ${experience || "N/A"}</p>
        <p><b>Qualification:</b> ${qualification || "N/A"}</p>
        <p><b>Location:</b> ${location || "N/A"}</p>
      `,
      attachments: [
        {
          filename: file.originalname,
          path: file.path,
        },
      ],
    });

    // Send confirmation email to Applicant
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Application Received - Zervia Tech Solutions",
      html: `
        <h2>Hello ${name},</h2>
        <p>Thank you for applying to Zervia Tech Solutions.</p>
        <p>We have successfully received your application for the <b>${job}</b> position.</p>
        <p>Our HR team will review your profile and contact you if your application is shortlisted.</p>
        <br/>
        <p>Best Regards,</p>
        <h3>HR Team - Zervia Tech Solutions</h3>
        <p>zerviatechsoltions@gmail.com</p>
      `,
    });

    return {
      success: true,
      message: "Career application submitted successfully",
    };

  } finally {
    // Remove temporary uploaded resume after email processing
    if (file?.path) {
      await fs.unlink(file.path).catch((error) => {
        console.error("Temporary resume cleanup failed:", error.message);
      });
    }
  }
};
