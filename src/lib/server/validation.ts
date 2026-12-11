import { z } from "zod";
import { BLOOD_GROUPS, PATIENT_RELATIONSHIPS } from "@/data/blood-community";
import { normalizeBangladeshMobile } from "@/lib/server/phone";

export const contactInquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone number.")
    .max(24, "Phone number is too long."),
  service: z
    .string()
    .trim()
    .min(2, "Please select a service.")
    .max(80),
  message: z
    .string()
    .trim()
    .min(10, "Please share a brief message (at least 10 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().max(0).optional().default(""),
});

const mobileSchema = z
  .string()
  .trim()
  .refine((value) => normalizeBangladeshMobile(value) !== null, {
    message: "Please enter a valid Bangladeshi mobile number (e.g. 017XXXXXXXX).",
  });

export const bloodRequestPayloadSchema = z.object({
  flow: z.literal("request"),
  requesterName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  mobile: mobileSchema,
  relationship: z.enum(PATIENT_RELATIONSHIPS, {
    message: "Please select your relationship with the patient.",
  }),
  requesterLocation: z
    .string()
    .trim()
    .min(2, "Please enter your current location.")
    .max(160),
  patientName: z
    .string()
    .trim()
    .min(2, "Please enter the patient's full name.")
    .max(100),
  bloodGroup: z.enum(BLOOD_GROUPS, {
    message: "Please select the required blood group.",
  }),
  unitsRequired: z.coerce
    .number()
    .int("Units required must be a whole number.")
    .min(1, "Please specify at least 1 bag.")
    .max(20, "Units required cannot exceed 20 bags."),
  hospitalLocation: z
    .string()
    .trim()
    .min(2, "Please enter the hospital or treatment location.")
    .max(200),
  consent: z.literal(true, {
    message: "Please acknowledge the privacy notice before continuing.",
  }),
  website: z.string().max(0).optional().default(""),
});

export const bloodDonorPayloadSchema = z.object({
  flow: z.literal("donor"),
  donorName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100),
  mobile: mobileSchema,
  bloodGroup: z.enum(BLOOD_GROUPS, {
    message: "Please select your blood group.",
  }),
  donorLocation: z
    .string()
    .trim()
    .min(2, "Please enter your current location.")
    .max(160),
  consent: z.literal(true, {
    message: "Please acknowledge the privacy notice before continuing.",
  }),
  website: z.string().max(0).optional().default(""),
});

export const sendOtpSchema = z.discriminatedUnion("flow", [
  bloodRequestPayloadSchema,
  bloodDonorPayloadSchema,
]);

export const resendOtpSchema = z.object({
  challengeId: z.string().uuid("Invalid verification session."),
});

export const verifyOtpSchema = z.object({
  challengeId: z.string().uuid("Invalid verification session."),
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the 6-digit verification code."),
});
