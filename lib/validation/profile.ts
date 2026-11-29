import { z } from "zod";

export const profileSchema = z.object({
  image: z.string().url("Enter a valid image URL"),
  skills: z
    .string()
    .transform((value) =>
      value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    )
    .pipe(z.array(z.string()).min(1, "Add at least one skill")),
  pricing: z.string().trim().min(1, "Pricing is required"),
  experience: z.coerce
    .number()
    .int("Use a whole number")
    .min(0, "Experience can't be negative"),
});
