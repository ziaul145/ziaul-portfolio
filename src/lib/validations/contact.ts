import { z } from "zod";

/**
 * Shared client/server contact-form schema.
 * Strings are trimmed (and email lower-cased) before validation so pasted
 * values with stray spaces never fail unexpectedly.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Your name should be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Please enter a valid email address."))
    .pipe(z.string().max(160, "That email address is too long.")),
  subject: z
    .string()
    .trim()
    .min(3, "Add a short subject (at least 3 characters).")
    .max(120, "Keep the subject to 120 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(20, "Tell me a little more — at least 20 characters.")
    .max(4000, "Keep your message to 4,000 characters or fewer."),
  // Honeypot: real visitors never see or fill this field.
  company: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export type ContactApiResponse =
  | {
      ok: true;
      message: string;
    }
  | {
      ok: false;
      error: string;
      fieldErrors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
    };
