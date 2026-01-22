import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price)
}

export function formatSurface(surface: number): string {
  return `${surface.toLocaleString("fr-FR")} m²`
}

export function formatRooms(rooms: number): string {
  return rooms === 1 ? "1 pièce" : `${rooms} pièces`
}

export function formatBedrooms(bedrooms: number | null): string {
  if (bedrooms === null) return ""
  return bedrooms === 1 ? "1 chambre" : `${bedrooms} chambres`
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}
