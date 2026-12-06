import type {
  AppointmentFormValues,
  ContactMessageValues,
  FeedbackFormValues,
} from "@/lib/validation";
import { siteConfig } from "@/data/siteConfig";

type SubmissionKind = "appointment" | "contact" | "feedback";
type EmailResult = { success: boolean; message: string };

const lastSubmissionAt = new Map<SubmissionKind, number>();
const rateLimitMs = 30_000;
const endpoint = "https://api.web3forms.com/submit";

function cleanSubject(value: string) {
  return value.replace(/[\r\n]/g, " ").trim().slice(0, 100);
}

async function submitForm(
  kind: SubmissionKind,
  data: Record<string, string | boolean | undefined>,
  subject: string,
  replyTo: string,
): Promise<EmailResult> {
  const accessKey = import.meta.env["VITE_WEB3FORMS_KEY"];
  if (!accessKey) {
    return {
      success: false,
      message: "Email forms are not active yet. Please call or WhatsApp the clinic to reach Dr. Ruchi.",
    };
  }

  const now = Date.now();
  const previous = lastSubmissionAt.get(kind);
  if (previous !== undefined && now - previous < rateLimitMs) {
    return {
      success: false,
      message: "Please wait 30 seconds before sending another message from this form.",
    };
  }
  lastSubmissionAt.set(kind, now);

  const readableMessage = Object.entries(data)
    .filter(([key, value]) => key !== "botcheck" && value !== undefined && value !== "")
    .map(([key, value]) => `${key.replace(/([A-Z])/g, " $1")}: ${String(value)}`)
    .join("\n");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject: cleanSubject(subject),
        from_name: "Nirvaya Website",
        replyto: replyTo || siteConfig.contact.email,
        message: readableMessage,
        botcheck: data["botcheck"] ?? "",
      }),
    });

    const result = (await response.json()) as { success?: boolean; message?: string };
    if (!response.ok || result.success !== true) {
      return {
        success: false,
        message: "Your message could not be sent right now. Please try again later or contact the clinic directly.",
      };
    }

    return { success: true, message: "Your message has been sent to the clinic." };
  } catch {
    return {
      success: false,
      message: "We could not connect right now. Please try again later or contact the clinic directly.",
    };
  }
}

export function sendAppointmentRequest(data: AppointmentFormValues) {
  return submitForm(
    "appointment",
    data,
    `New Appointment Request - ${data.fullName}`,
    data.email,
  );
}

export function sendContactMessage(data: ContactMessageValues) {
  return submitForm("contact", data, `New Contact Message - ${data.name}`, data.email);
}

export function sendFeedback(data: FeedbackFormValues) {
  return submitForm(
    "feedback",
    data,
    `New Patient Feedback - ${data.name}`,
    data.email ?? "",
  );
}