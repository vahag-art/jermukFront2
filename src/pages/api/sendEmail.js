import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { to, subject, text, html } = req.body;

  // Create transporter
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: 465, // SSL port
    secure: true, // true for port 465, false for port 2525
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
  });

  try {
    await transporter.sendMail({
      from: '"Moselle Armenia" <noreply@mosellearmenia.com>',
      to: to, // receiver
      subject: subject, // Subject line
      text: text, // plain text body
      html: html, // html body
    });

    res.status(200).json({ message: "Email sent successfully" });
  } catch (error) {
    console.error("Email send error:", error);
    res.status(500).json({ message: "Failed to send email", error });
  }
}