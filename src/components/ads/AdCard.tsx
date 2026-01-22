import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Maximize, Home } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatPrice, formatSurface, formatRooms } from "@/lib/utils";
import {
  PROPERTY_TYPE_LABELS,
  STATUS_LABELS,
  type PropertyType,
  type Status,
} from "@/types";

export interface AdCardProps {
  id: string;
  title: string;
  price: number;
  city: string;
  surface: number;
  rooms: number;
  bedrooms?: number | null;
  type: PropertyType;
  status: Status;
  imageUrl?: string;
  dpe?: string | null;
}

export function AdCard({
  id,
  title,
  price,
  city,
  surface,
  rooms,
  bedrooms,
  type,
  status,
  imageUrl,
  dpe,
}: AdCardProps) {
  const statusVariant =
    status === "VENDU" || status === "SOUS_OFFRE" ? "secondary" : "default";

  return (
    <Link href={`/annonces/${id}`}>
      <Card className="group overflow-hidden transition-all hover:shadow-lg">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Home className="h-16 w-16 text-muted-foreground/50" />
            </div>
          )}
          {/* Status Badge */}
          <Badge
            variant={statusVariant}
            className="absolute left-3 top-3"
          >
            {STATUS_LABELS[status]}
          </Badge>
          {/* DPE Badge */}
          {dpe && (
            <Badge
              variant="outline"
              className="absolute right-3 top-3 bg-background"
            >
              DPE {dpe}
            </Badge>
          )}
        </div>

        <CardContent className="p-4">
          {/* Price */}
          <p className="text-2xl font-bold text-primary">{formatPrice(price)}</p>

          {/* Title */}
          <h3 className="mt-1 font-semibold line-clamp-1">{title}</h3>

          {/* Location */}
          <div className="mt-2 flex items-center text-sm text-muted-foreground">
            <MapPin className="mr-1 h-4 w-4" />
            <span>{city}</span>
          </div>

          {/* Property info */}
          <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
            <Badge variant="outline">{PROPERTY_TYPE_LABELS[type]}</Badge>
            <span className="flex items-center">
              <Maximize className="mr-1 h-4 w-4" />
              {formatSurface(surface)}
            </span>
            <span className="flex items-center">
              <Home className="mr-1 h-4 w-4" />
              {formatRooms(rooms)}
            </span>
            {bedrooms && (
              <span className="flex items-center">
                <Bed className="mr-1 h-4 w-4" />
                {bedrooms}
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// Placeholder card for loading states or when no image is available
export function AdCardSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[4/3] animate-pulse bg-muted" />
      <CardContent className="p-4">
        <div className="h-8 w-32 animate-pulse rounded bg-muted" />
        <div className="mt-2 h-5 w-full animate-pulse rounded bg-muted" />
        <div className="mt-2 h-4 w-24 animate-pulse rounded bg-muted" />
        <div className="mt-3 flex gap-4">
          <div className="h-6 w-20 animate-pulse rounded bg-muted" />
          <div className="h-6 w-16 animate-pulse rounded bg-muted" />
        </div>
      </CardContent>
    </Card>
  );
}
