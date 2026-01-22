export const siteConfig = {
  name: "Home Provence Sanary",
  description:
    "Agence immobilière à Sanary-sur-Mer. Achat, vente, location de biens immobiliers en Provence. Estimation gratuite et accompagnement personnalisé.",
  url: process.env.NEXT_PUBLIC_BASE_URL || "https://homeprovencesanary.fr",

  // Contact
  contact: {
    email: "homeprovencesanary@gmail.com",
    phone: "04 98 18 17 76",
    phoneHref: "tel:+33498181776",
  },

  // Address
  address: {
    street: "9 rue Guy Moquet",
    city: "Sanary-sur-Mer",
    zipCode: "83110",
    country: "France",
    full: "9 rue Guy Moquet, 83110 Sanary-sur-Mer",
    googleMapsUrl: "https://maps.google.com/?q=9+rue+Guy+Moquet+Sanary+sur+Mer",
  },

  // Opening hours
  hours: {
    monday: { open: "09:00", close: "12:00", afternoon: { open: "14:00", close: "18:00" } },
    tuesday: { open: "09:00", close: "12:00", afternoon: { open: "14:00", close: "18:00" } },
    wednesday: { open: "09:00", close: "12:00", afternoon: { open: "14:00", close: "18:00" } },
    thursday: { open: "09:00", close: "12:00", afternoon: { open: "14:00", close: "18:00" } },
    friday: { open: "09:00", close: "12:00", afternoon: { open: "14:00", close: "18:00" } },
    saturday: null, // Fermé
    sunday: null, // Fermé
  },

  // Formatted hours for display
  hoursDisplay: [
    { day: "Lundi", hours: "09:00–12:00, 14:00–18:00" },
    { day: "Mardi", hours: "09:00–12:00, 14:00–18:00" },
    { day: "Mercredi", hours: "09:00–12:00, 14:00–18:00" },
    { day: "Jeudi", hours: "09:00–12:00, 14:00–18:00" },
    { day: "Vendredi", hours: "09:00–12:00, 14:00–18:00" },
    { day: "Samedi", hours: "Fermé" },
    { day: "Dimanche", hours: "Fermé" },
  ],

  // Social links (à remplir si disponible)
  social: {
    facebook: "",
    instagram: "",
    linkedin: "",
  },

  // SEO
  keywords: [
    "immobilier",
    "sanary-sur-mer",
    "sanary",
    "var",
    "provence",
    "achat",
    "vente",
    "location",
    "appartement",
    "maison",
    "villa",
    "agence immobilière",
  ],
};

export type SiteConfig = typeof siteConfig;
