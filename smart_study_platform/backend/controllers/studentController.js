const nodemailer = require("nodemailer");
const Student = require("../models/Student");

exports.getMaterials = async (req, res) => {
  try {
    const { studentId, email } = req.body;

    const student = await Student.findOne({ studentId });
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // setup transporter
    let transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // send mail
    await transporter.sendMail({
      from: `"Smart Study Platform" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "Your Study Materials",
      text: `Here are your materials: ${student.materials.join(", ")}`,
    });

    res.json({ message: "Materials sent successfully to your email!" });
  } catch (error) {
    console.error("Email error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
