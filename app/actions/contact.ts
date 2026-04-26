"use server";

import { Resend } from "resend";

export type ContactFormState = {
  success: boolean;
  message: string;
};

const fallbackFrom = "DY Electrical Website <onboarding@resend.dev>";

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = clean(formData.get("name"));
  const phone = clean(formData.get("phone"));
  const email = clean(formData.get("email"));
  const serviceType = clean(formData.get("serviceType"));
  const message = clean(formData.get("message"));
  const honeypot = clean(formData.get("website"));

  if (honeypot) {
    return { success: true, message: "Thanks, we will be in touch soon." };
  }

  if (!name || !phone || !message) {
    return { success: false, message: "Please fill in your name, phone and job details." };
  }

  if (phone.replace(/\D/g, "").length < 8) {
    return { success: false, message: "Please enter a valid phone number." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL ?? process.env.EMAIL_TO;

  if (!apiKey || !to) {
    console.error("Missing RESEND_API_KEY or ENQUIRY_TO_EMAIL/EMAIL_TO.");
    return {
      success: false,
      message: "The enquiry form is not configured yet. Please call 0477 766 678.",
    };
  }

  const resend = new Resend(apiKey);
  const subject = `New website enquiry: ${serviceType || "General electrical"} - ${name}`;

  try {
    const { error } = await resend.emails.send({
      from: process.env.ENQUIRY_FROM_EMAIL ?? fallbackFrom,
      to,
      replyTo: email || undefined,
      subject,
      text: [
        "New DY Electrical Services enquiry",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        email ? `Email: ${email}` : "Email: Not provided",
        serviceType ? `Service: ${serviceType}` : "Service: Not selected",
        "",
        "Job details:",
        message,
      ].join("\n"),
      html: buildEmailHtml({ name, phone, email, serviceType, message }),
    });

    if (error) {
      console.error("Resend email error:", error);
      return {
        success: false,
        message: "Something went wrong. Please call us directly on 0477 766 678.",
      };
    }

    return {
      success: true,
      message: "Thanks. Your enquiry has been sent and we will get back to you shortly.",
    };
  } catch (error) {
    console.error("Contact form error:", error);
    return {
      success: false,
      message: "Something went wrong. Please call us directly on 0477 766 678.",
    };
  }
}

function clean(value: FormDataEntryValue | null) {
  return value?.toString().trim() ?? "";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function buildEmailHtml({
  name,
  phone,
  email,
  serviceType,
  message,
}: {
  name: string;
  phone: string;
  email: string;
  serviceType: string;
  message: string;
}) {
  const safe = {
    name: escapeHtml(name),
    phone: escapeHtml(phone),
    email: escapeHtml(email),
    serviceType: escapeHtml(serviceType),
    message: escapeHtml(message).replaceAll("\n", "<br />"),
  };

  return `
    <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; color: #1a1a1a;">
      <div style="background: #1a1a1a; padding: 24px;">
        <h1 style="color: #C9A96E; font-size: 22px; margin: 0;">New Website Enquiry</h1>
        <p style="color: #ffffff; margin: 6px 0 0;">DY Electrical Services</p>
      </div>
      <div style="border: 1px solid #e8e8e8; padding: 28px; background: #ffffff;">
        <p><strong>Name:</strong> ${safe.name}</p>
        <p><strong>Phone:</strong> <a href="tel:${safe.phone}" style="color: #A8843C;">${safe.phone}</a></p>
        ${safe.email ? `<p><strong>Email:</strong> ${safe.email}</p>` : ""}
        ${safe.serviceType ? `<p><strong>Service:</strong> ${safe.serviceType}</p>` : ""}
        <hr style="border: none; border-top: 1px solid #e8e8e8; margin: 22px 0;" />
        <p style="margin-bottom: 8px;"><strong>Job details:</strong></p>
        <p style="line-height: 1.6;">${safe.message}</p>
      </div>
    </div>
  `;
}
