import { z } from "zod";

export const propertySchema = z.object({
  title: z
    .string()
    .min(5, "Le titre doit contenir au moins 5 caractères")
    .max(200, "Le titre ne doit pas dépasser 200 caractères"),
  description: z
    .string()
    .min(20, "La description doit contenir au moins 20 caractères"),
  type: z.enum(["APPARTEMENT", "MAISON", "TERRAIN", "COMMERCE"], {
    message: "Veuillez sélectionner un type de bien",
  }),
  status: z.enum(["A_VENDRE", "A_LOUER", "SOUS_OFFRE", "VENDU"], {
    message: "Veuillez sélectionner un statut",
  }),
  address: z.string().min(5, "L'adresse est requise"),
  city: z.string().min(2, "La ville est requise"),
  zipCode: z
    .string()
    .regex(/^\d{5}$/, "Le code postal doit contenir 5 chiffres"),
  lat: z.number().nullable().optional(),
  lng: z.number().nullable().optional(),
  price: z
    .number()
    .positive("Le prix doit être supérieur à 0")
    .max(100000000, "Le prix semble trop élevé"),
  surface: z
    .number()
    .positive("La surface doit être supérieure à 0")
    .max(10000, "La surface semble trop élevée"),
  rooms: z
    .number()
    .int()
    .min(1, "Le nombre de pièces doit être au moins 1")
    .max(50, "Le nombre de pièces semble trop élevé"),
  bedrooms: z.number().int().min(0).max(30).nullable().optional(),
  floor: z.number().int().min(-5).max(100).nullable().optional(),
  hasElevator: z.boolean().default(false),
  hasGarden: z.boolean().default(false),
  dpe: z
    .string()
    .regex(/^[A-G]$/, "Le DPE doit être une lettre de A à G")
    .nullable()
    .optional(),
  source: z.string().default("INTERNE"),
  externalRef: z.string().nullable().optional(),
});

export type PropertyFormData = z.infer<typeof propertySchema>;

export const propertyFormDefaults: Partial<PropertyFormData> = {
  type: "APPARTEMENT",
  status: "A_VENDRE",
  hasElevator: false,
  hasGarden: false,
  source: "INTERNE",
  bedrooms: null,
  floor: null,
  dpe: null,
  lat: null,
  lng: null,
  externalRef: null,
};
