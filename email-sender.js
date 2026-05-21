const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "your_email@gmail.com",
    pass: "your_app_password"
  }
});

// Email options
const mailOptions = {
  from: "your_email@gmail.com",
  to: "receiver_email@gmail.com",
  subject: "Node.js Test Email",
  text: "Hello from Node.js using Nodemailer!"
};

// Send email
transporter.sendMail(mailOptions, (error, info) => {

  if (error) {
    console.log(error);
  } else {
    console.log("Email sent:", info.response);
  }

});