

const transporter = require("../config/mail");

exports.createContactService = async (data) => {
  const { name, email, inquiryType, phone, message } = data;

  // Send notification to Admin
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: process.env.RECEIVER_EMAIL,
    replyTo: email,
    subject: "New Contact Enquiry - Zervia Tech Solutions",
    html: `
      <h2>New Contact Enquiry</h2>
      <p><b>Name:</b> ${name}</p>
      <p><b>Email:</b> ${email}</p>
      <p><b>Inquiry Type:</b> ${inquiryType}</p>
      <p><b>Phone:</b> ${phone || "N/A"}</p>
      <p><b>Message:</b> ${message}</p>
    `,
  });

  // Send Thank You email to Customer
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Thank You for Contacting Zervia Tech Solutions",
    html: `
      <h2>Hello ${name},</h2>
      <p>Thank you for contacting Zervia Tech Solutions!</p>
      <p>We have received your enquiry successfully.</p>
      <p>Our team will contact you soon.</p>
      <br/>
      <p>Best Regards,</p>
      <h3>Zervia Tech Solutions</h3>
      <p>contactus@zerviatech.com</p>
    `,
  });

  return { success: true };
};
