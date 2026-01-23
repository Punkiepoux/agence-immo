export const dynamic = "force-dynamic";

import { Metadata } from "next";
import { Suspense } from "react";
import { Building } from "lucide-react";
import { AdCard, AdCardSkeleton, AdFilters } from "@/components/ads";
import { prisma } from "@/lib/prisma";
import type { PropertyType, Status } from "@prisma/client";

export const metadata: Metadata = {
  title: "Nos biens immobiliers",
  description:
    "Découvrez tous nos biens immobiliers à vendre et à louer à Sanary-sur-Mer et dans le Var. Appartements, maisons, terrains et commerces.",
};

interface PageProps {
  searchParams: Promise<{
    type?: string;
    status?: string;
    city?: string;
    price?: string;
    surface?: string;
    rooms?: string;
    q?: string;
  }>;
}

async function getProperties(params: {
  type?: string;
  status?: string;
  city?: string;
  price?: string;
  surface?: string;
  rooms?: string;
  q?: string;
}) {
  const where: Record<string, unknown> = {
    status: { in: ["A_VENDRE", "A_LOUER", "SOUS_OFFRE"] as Status[] },
  };

  // Filter by type
  if (params.type && params.type !== "all") {
    where.type = params.type as PropertyType;
  }

  // Filter by status
  if (params.status && params.status !== "all") {
    where.status = params.status as Status;
  }

  // Filter by city
  if (params.city && params.city !== "all") {
    where.city = params.city;
  }

  // Filter by price
  if (params.price) {
    const maxPrice = parseInt(params.price);
    if (!isNaN(maxPrice)) {
      where.price = { lte: maxPrice };
    }
  }

  // Filter by surface
  if (params.surface) {
    const minSurface = parseInt(params.surface);
    if (!isNaN(minSurface)) {
      where.surface = { gte: minSurface };
    }
  }

  // Filter by rooms
  if (params.rooms) {
    const minRooms = parseInt(params.rooms);
    if (!isNaN(minRooms)) {
      where.rooms = { gte: minRooms };
    }
  }

  // Search query
  if (params.q) {
    where.OR = [
      { title: { contains: params.q, mode: "insensitive" } },
      { city: { contains: params.q, mode: "insensitive" } },
      { description: { contains: params.q, mode: "insensitive" } },
    ];
  }

  const properties = await prisma.property.findMany({
    where,
    include: { images: true },
    orderBy: { createdAt: "desc" },
  });

  return properties;
}

async function getUniqueCities() {
  const cities = await prisma.property.findMany({
    where: {
      status: { in: ["A_VENDRE", "A_LOUER", "SOUS_OFFRE"] },
    },
    select: { city: true },
    distinct: ["city"],
    orderBy: { city: "asc" },
  });

  return cities.map((c) => c.city);
}

async function PropertyGrid({
  type,
  status,
  city,
  price,
  surface,
  rooms,
  q,
}: {
  type?: string;
  status?: string;
  city?: string;
  price?: string;
  surface?: string;
  rooms?: string;
  q?: string;
}) {
  const filteredProperties = await getProperties({
    type,
    status,
    city,
    price,
    surface,
    rooms,
    q,
  });

  if (filteredProperties.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <Building className="h-16 w-16 text-muted-foreground/50" />
        <h3 className="mt-4 text-lg font-semibold">Aucun bien trouvé</h3>
        <p className="mt-2 text-muted-foreground">
          Essayez de modifier vos critères de recherche
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="mb-6 text-muted-foreground">
        {filteredProperties.length} bien{filteredProperties.length > 1 ? "s" : ""}{" "}
        trouvé{filteredProperties.length > 1 ? "s" : ""}
      </p>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filteredProperties.map((property) => (
          <AdCard
            key={property.id}
            id={property.id}
            title={property.title}
            price={property.price}
            city={property.city}
            surface={property.surface}
            rooms={property.rooms}
            bedrooms={property.bedrooms}
            type={property.type}
            status={property.status}
            imageUrl={property.images.find((img) => img.isMain)?.url || property.images[0]?.url}
            dpe={property.dpe}
          />
        ))}
      </div>
    </>
  );
}

function PropertyGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <AdCardSkeleton key={i} />
      ))}
    </div>
  );
}

export default async function AnnoncesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const cities = await getUniqueCities();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold md:text-4xl">Nos biens immobiliers</h1>
        <p className="mt-2 text-muted-foreground">
          Découvrez notre sélection de biens à vendre et à louer
        </p>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar filters (desktop) */}
        <aside className="lg:w-72 lg:flex-shrink-0">
          <div className="sticky top-20">
            <Suspense fallback={<div className="h-96 animate-pulse bg-muted rounded-lg" />}>
              <AdFilters cities={cities} />
            </Suspense>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1">
          <Suspense fallback={<PropertyGridSkeleton />}>
            <PropertyGrid
              type={params.type}
              status={params.status}
              city={params.city}
              price={params.price}
              surface={params.surface}
              rooms={params.rooms}
              q={params.q}
            />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
