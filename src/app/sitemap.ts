import { MetadataRoute } from "next";
import { mockProperties } from "@/lib/mock-data";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://agence-immo.fr";

export default function sitemap(): MetadataRoute.Sitemap {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${BASE_URL}/annonces`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic property pages
  const propertyPages: MetadataRoute.Sitemap = mockProperties
    .filter((p) => p.status !== "VENDU") // Don't index sold properties
    .map((property) => ({
      url: `${BASE_URL}/annonces/${property.id}`,
      lastModified: property.createdAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));

  return [...staticPages, ...propertyPages];
}
