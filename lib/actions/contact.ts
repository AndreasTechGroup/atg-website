"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { z } from "zod";
import { isRateLimited } from "@/lib/rate-limit";
import { industryChoices, helpTopicChoices } from "@/lib/contact-options";

const ContactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120),
  email: z.string().trim().min(1, "Enter your work email.").email("Enter a valid work email."),
  company: z.string().trim().min(1, "Enter your company name.").max(160),
  industry: z
    .string()
    .refine((v) => industryChoices.includes(v), { message: "Select an industry." }),
  helpTopic: z
    .string()
    .refine((v) => helpTopicChoices.includes(v), { message: "Select what you need help with." }),
  message: z.string().trim().min(10, "Add a few details about what you need.").max(4000),
});

export interface ContactFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Record<string, string[]>;
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Honeypot — real visitors never see or fill this field. If it's filled,
  // pretend success without sending anything.
  if (String(formData.get("company_website") ?? "").length > 0) {
    return { status: "success" };
  }

  const headerList = await headers();
  const ip = headerList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many submissions. Please wait a minute and try again.",
    };
  }

  const parsed = ContactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    industry: formData.get("industry"),
    helpTopic: formData.get("helpTopic"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const data = parsed.data;

  if (!process.env.RESEND_API_KEY) {
    console.error("submitContactForm: RESEND_API_KEY is not configured.");
    return {
      status: "error",
      message: "The contact form isn't fully configured yet. Please email contact@andreastechgroup.com directly.",
    };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const fromAddress = process.env.RESEND_FROM_EMAIL || "ATG Website <onboarding@resend.dev>";

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: "contact@andreastechgroup.com",
      replyTo: data.email,
      subject: `New inquiry from ${data.name} (${data.company})`,
      text: [
        `Name: ${data.name}`,
        `Work email: ${data.email}`,
        `Company: ${data.company}`,
        `Industry: ${data.industry}`,
        `Needs help with: ${data.helpTopic}`,
        "",
        "Message:",
        data.message,
      ].join("\n"),
    });

    if (error) {
      console.error("submitContactForm: Resend error", error);
      return {
        status: "error",
        message: "Something went wrong sending your message. Please email contact@andreastechgroup.com directly.",
      };
    }

    return { status: "success" };
  } catch (err) {
    console.error("submitContactForm: unexpected error", err);
    return {
      status: "error",
      message: "Something went wrong sending your message. Please email contact@andreastechgroup.com directly.",
    };
  }
}
