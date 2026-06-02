import nodemailer from "nodemailer";
import type { ContactInput } from "../schemas/contact.schema";

function logStartupDiagnostics() {
  console.log("[mail] SMTP config loaded:");
  console.log(`  SMTP_HOST: ${process.env.SMTP_HOST}`);
  console.log(`  SMTP_PORT: ${process.env.SMTP_PORT}`);
  console.log(`  SMTP_USER set: ${Boolean(process.env.SMTP_USER)}`);
  console.log(`  SMTP_PASS set: ${Boolean(process.env.SMTP_PASS)}`);
  console.log(`  MAIL_FROM: ${process.env.MAIL_FROM || "(not set, will use SMTP_USER)"}`);
  console.log(`  CONTACT_TO: ${process.env.CONTACT_TO}`);
}

if (process.env.NODE_ENV !== "test") {
  logStartupDiagnostics();
}

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

async function ensureConnection(): Promise<void> {
  try {
    await transporter.verify();
    console.log("[mail] SMTP connection verified successfully");
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown";
    console.error(`[mail] SMTP verify failed: ${message}`);
    throw new Error(`SMTP connection failed: ${message}`);
  }
}

export async function sendContactEmails(data: ContactInput): Promise<void> {
  const ownerEmail = process.env.CONTACT_TO;
  if (!ownerEmail) {
    throw new Error("CONTACT_TO is not configured");
  }

  const mailFrom = process.env.MAIL_FROM || process.env.SMTP_USER;

  await ensureConnection();

  const ownerHtml = `
    <h2>Новая заявка с сайта</h2>
    <p><strong>Имя:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Телефон:</strong> ${escapeHtml(data.phone || '—')}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Комментарий:</strong></p>
    <p>${escapeHtml(data.comment)}</p>
  `;

  const userHtml = `
    <h2>Спасибо за обращение!</h2>
    <p>${escapeHtml(data.name)}, я получил ваше сообщение и свяжусь с вами в ближайшее время.</p>
    <hr />
    <p><strong>Ваше сообщение:</strong></p>
    <p>${escapeHtml(data.comment)}</p>
  `;

  await Promise.all([
    transporter.sendMail({
      from: mailFrom,
      to: ownerEmail,
      subject: `Новая заявка от ${data.name}`,
      html: ownerHtml,
    }),
    transporter.sendMail({
      from: mailFrom,
      to: data.email,
      subject: "Ваше обращение получено",
      html: userHtml,
    }),
  ]);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
