import { z } from "zod";

export const reviewSchema = z.object({
  authorName: z
    .string()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(100, "Le nom ne doit pas dépasser 100 caractères"),
  rating: z
    .number()
    .int()
    .min(1, "La note doit être au moins 1")
    .max(5, "La note doit être au maximum 5"),
  content: z
    .string()
    .min(10, "L'avis doit contenir au moins 10 caractères")
    .max(1000, "L'avis ne doit pas dépasser 1000 caractères"),
  source: z.string().default("INTERNE"),
  isVisible: z.boolean().default(true),
});

export type ReviewFormData = z.infer<typeof reviewSchema>;

export const reviewFormDefaults: ReviewFormData = {
  authorName: "",
  rating: 5,
  content: "",
  source: "INTERNE",
  isVisible: true,
};
