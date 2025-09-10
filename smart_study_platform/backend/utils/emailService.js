const nodemailer = require("nodemailer");

function assertEmailConfig() {
  const { EMAIL_USER, EMAIL_PASS, SMTP_HOST, SMTP_PORT } = process.env;
  if (SMTP_HOST && SMTP_PORT && EMAIL_USER && EMAIL_PASS) {
    return; // custom SMTP provided
  }
  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error(
      "Email not configured: set EMAIL_USER and EMAIL_PASS (Gmail App Password) or provide SMTP_HOST/SMTP_PORT."
    );
  }
}

function createTransport() {
  const { SMTP_HOST, SMTP_PORT, EMAIL_USER, EMAIL_PASS } = process.env;
  if (SMTP_HOST && SMTP_PORT) {
    return nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: Number(SMTP_PORT) === 465,
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });
  }
  return nodemailer.createTransport({
    service: "gmail",
    auth: { user: EMAIL_USER, pass: EMAIL_PASS },
  });
}

let transporter;

const getTransporter = () => {
  if (!transporter) {
    assertEmailConfig();
    transporter = createTransport();
  }
  return transporter;
};

const sendEmail = async (to, subject, text) => {
  try {
    const t = getTransporter();
    await t.sendMail({ from: process.env.EMAIL_USER, to, subject, text });
  } catch (err) {
    console.error("sendEmail error:", err && err.message ? err.message : err);
    throw new Error("Failed to send email");
  }
};

module.exports = sendEmail;
