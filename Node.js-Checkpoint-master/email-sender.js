// email-sender.js
const nodemailer = require('nodemailer');

// Set up the transporter config
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR-EMAIL@gmail.com',     // Put your actual email here
    pass: 'your-app-password'         // Put your generated Google App Password here
  }
});

// Configure the email details
const mailOptions = {
  from: 'your-email@gmail.com',
  to: 'example@gmail.com',         // Sending to yourself
  subject: 'Node.js Checkpoint Email',
  text: 'Hello, this is a test email sent from my junior dev Node.js app!'
};

// Send the email
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log('Error occurred:', error);
  } else {
    console.log('Email sent successfully: ' + info.response);
  }
});