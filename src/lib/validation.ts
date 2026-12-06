import { z } from "zod";

import { isValidAppointmentDate, isValidIndianPhone } from "@/lib/booking";

const requiredText = (label: string, maxLength: number) =>
  z.string().trim().min(1, `${label} is required.`).max(maxLength, `${label} is too long.`);

export const appointmentSchema = z.object({
  fullName: requiredText("Full name", 100),
  phone: z
    .string()
    .trim()
    .min(1, "Phone number is required.")
    .max(20, "Enter a valid phone number.")
    .refine(isValidIndianPhone, "Enter a valid 10-digit Indian number, with or without +91."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email is too long."),
  consultationType: z.enum(["Clinic Visit (Rajkot)", "Online Consultation"], {
    error: "Choose a consultation type.",
  }),
  preferredDate: z
    .string()
    .refine(isValidAppointmentDate, "Choose a date that is not in the past or on a Sunday."),
  preferredTime: requiredText("Preferred time", 24),
  age: z.string().trim().max(3, "Enter a valid age.").optional(),
  concern: requiredText("Main health concern", 1500),
  additionalMessage: z.string().trim().max(1500, "Message is too long.").optional(),
  consent: z.boolean().refine((value) => value, "Please agree to the privacy and terms."),
  botcheck: z.string().max(0).optional(),
});

export const contactMessageSchema = z.object({
  name: requiredText("Name", 100),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email is too long."),
  phone: z
    .string()
    .trim()
    .max(20, "Enter a valid phone number.")
    .refine((value) => value.length === 0 || isValidIndianPhone(value), "Enter a valid 10-digit Indian number, with or without +91."),
  subject: requiredText("Subject", 120),
  message: requiredText("Message", 1500),
  botcheck: z.string().max(0).optional(),
});

export const feedbackSchema = z.object({
  name: requiredText("Name", 100),
  email: z
    .union([z.string().trim().email("Enter a valid email address.").max(254, "Email is too long."), z.literal("")])
    .optional(),
  rating: z.enum(["5", "4", "3", "2", "1"], { error: "Choose a rating." }),
  message: requiredText("Feedback", 1200),
  consent: z.boolean().refine((value) => value, "Please confirm you agree to share this feedback privately."),
  botcheck: z.string().max(0).optional(),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
export type ContactMessageValues = z.infer<typeof contactMessageSchema>;
export type FeedbackFormValues = z.infer<typeof feedbackSchema>;