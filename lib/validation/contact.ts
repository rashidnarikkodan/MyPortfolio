import { z } from "zod";

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  email: z
    .email("Please enter a valid email address.")
    .trim()
    .max(254, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please enter a brief subject (at least 3 characters).")
    .max(180, "Subject must be 180 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(15, "Please include at least 15 characters so I have enough context.")
    .max(4000, "Message must be 4000 characters or fewer."),
  // Honeypot field: must remain empty for legitimate users
  website: z.string().max(0).optional().default(""),
  // Client timestamp (epoch ms) to detect instant automated form bots
  startedAt: z.number().int().positive().optional(),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
