// Re-export Prisma types for convenience
export type {
  Property,
  Image,
  Agent,
  Review,
  Lead,
  PropertyType,
  Status,
} from "@prisma/client";

// Additional utility types
export interface PropertyWithImages {
  id: string;
  title: string;
  description: string;
  type: PropertyType;
  status: Status;
  address: string;
  city: string;
  zipCode: string;
  lat: number | null;
  lng: number | null;
  price: number;
  surface: number;
  rooms: number;
  bedrooms: number | null;
  floor: number | null;
  hasElevator: boolean;
  hasGarden: boolean;
  dpe: string | null;
  images: ImageData[];
  source: string;
  externalRef: string | null;
  agentId: string | null;
  agent?: AgentData | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface ImageData {
  id: string;
  url: string;
  alt: string | null;
  isMain: boolean;
}

export interface AgentData {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  photo: string | null;
  bio: string | null;
}

export interface ReviewData {
  id: string;
  authorName: string;
  rating: number;
  content: string;
  source: string;
  createdAt: Date;
}

// Form types
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  message: string;
  propertyId?: string;
  consentGiven: boolean;
}

// Filter types
export interface PropertyFilters {
  type?: PropertyType;
  status?: Status;
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  minSurface?: number;
  maxSurface?: number;
  minRooms?: number;
  maxRooms?: number;
}

// Enums for client-side use
import { PropertyType, Status } from "@prisma/client";

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  APPARTEMENT: "Appartement",
  MAISON: "Maison",
  TERRAIN: "Terrain",
  COMMERCE: "Commerce",
};

export const STATUS_LABELS: Record<Status, string> = {
  A_VENDRE: "À vendre",
  A_LOUER: "À louer",
  SOUS_OFFRE: "Sous offre",
  VENDU: "Vendu",
};

export const DPE_COLORS: Record<string, string> = {
  A: "bg-green-600",
  B: "bg-green-500",
  C: "bg-yellow-400",
  D: "bg-yellow-500",
  E: "bg-orange-400",
  F: "bg-orange-500",
  G: "bg-red-500",
};
