import { z } from "zod";

export const productSchema = z.object({
  name: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  reference: z.string().trim().min(2),
  category: z.string().trim().min(2),
  brand: z.string().trim().min(2),
  description: z.string().trim().min(2),
  price: z.number().positive().nullable(),
  availability: z.string().trim().min(2),
  initials: z.string().trim().min(1).max(5),
  image: z.string().trim(),
  images: z.array(z.string().url()).default([]),
  featured: z.boolean(),
  specifications: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        value: z.string().trim().min(1),
      }),
    )
    .default([]),
});

export type ProductInput = z.infer<typeof productSchema>;
