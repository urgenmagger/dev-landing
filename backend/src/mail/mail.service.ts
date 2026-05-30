import nodemailer from 'nodemailer';
import type { ContactInput } from '../schemas/contact.schema';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  secure: Number(process.env.SMTP_PORT) === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendContactEmails(data: ContactInput): Promise<void> {
  const ownerEmail = process.env.CONTACT_TO;
  if (!ownerEmail) {
    throw new Error('CONTACT_TO is not configured');
  }

  const ownerHtml = `
    <h2>Новая заявка с сайта</h2>
    <p><strong>Имя:</strong> ${escapeHtml(data.name)}</p>
    <p><strong>Телефон:</strong> ${escapeHtml(data.phone)}</p>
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
      from: process.env.SMTP_USER,
      to: ownerEmail,
      subject: `Новая заявка от ${data.name}`,
      html: ownerHtml,
    }),
    transporter.sendMail({
      from: process.env.SMTP_USER,
      to: data.email,
      subject: 'Ваше обращение получено',
      html: userHtml,
    }),
  ]);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
