import { z } from "zod";

const name = z.string().trim().min(2, "Please enter your full name");
const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s-]{10,15}$/, "Enter a valid WhatsApp number (10–15 digits)");
const email = z.string().trim().email("Enter a valid email address");
const optionalEmail = z.union([z.literal(""), email]);
const qty = z.coerce.number({ message: "Enter a quantity" }).int().min(1, "Minimum quantity is 1");

export const bulkSchema = z.object({
  fullName: name,
  company: z.string().trim().min(2, "Please enter your company name"),
  email,
  whatsapp: phone,
  requirement: z.string().trim().min(3, "Tell us what you are looking for"),
  quantity: qty,
  occasion: z.string().trim().min(2, "Please share the occasion"),
  city: z.string().trim().min(2, "Please enter the delivery city"),
  notes: z.string().trim().max(1000).optional(),
});
export type BulkValues = z.infer<typeof bulkSchema>;

export const customSchema = z.object({
  fullName: name,
  whatsapp: phone,
  email: optionalEmail,
  candleType: z.string().trim().min(1, "Choose a candle type"),
  colours: z.string().trim().min(2, "Share your colour preference"),
  theme: z.string().trim().min(2, "Describe the design or theme"),
  quantity: qty,
  occasion: z.string().trim().min(2, "Please share the occasion"),
  instructions: z.string().trim().max(1000).optional(),
});
export type CustomValues = z.infer<typeof customSchema>;

export const orderSchema = z.object({
  fullName: name,
  whatsapp: phone,
  address: z.string().trim().min(8, "Please enter your full delivery address").max(300),
  city: z.string().trim().min(2, "Please enter your city"),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a 6-digit PIN code"),
  notes: z.string().trim().max(500).optional(),
});
export type OrderValues = z.infer<typeof orderSchema>;

export const contactSchema = z.object({
  fullName: name,
  whatsapp: phone,
  email: optionalEmail,
  message: z.string().trim().min(5, "Please write a short message").max(1000),
});
export type ContactValues = z.infer<typeof contactSchema>;
