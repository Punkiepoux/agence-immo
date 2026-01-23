export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { PropertyTable } from "@/components/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search } from "lucide-react";
import Link from "next/link";
import { STATUS_LABELS, PROPERTY_TYPE_LABELS } from "@/types";
import type { PropertyType, Status } from "@prisma/client";

interface PageProps {
  searchParams: Promise<{
    search?: string;
    type?: PropertyType;
    status?: Status;
    page?: string;
  }>;
}

async function getProperties(params: {
  search?: string;
  type?: PropertyType;
  status?: Status;
  page?: string;
}) {
  const page = parseInt(params.page || "1");
  const pageSize = 20;
  const skip = (page - 1) * pageSize;

  const where = {
    ...(params.search && {
      OR: [
        { title: { contains: params.search, mode: "insensitive" as const } },
        { city: { contains: params.search, mode: "insensitive" as const } },
        { address: { contains: params.search, mode: "insensitive" as const } },
      ],
    }),
    ...(params.type && { type: params.type }),
    ...(params.status && { status: params.status }),
  };

  const [properties, total] = await Promise.all([
    prisma.property.findMany({
      where,
      include: { images: true },
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
    }),
    prisma.property.count({ where }),
  ]);

  return {
    properties,
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
  };
}

export default async function PropertiesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const { properties, total, page, totalPages } = await getProperties(params);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#02325e]">Annonces</h1>
          <p className="text-muted-foreground">{total} annonce(s) au total</p>
        </div>
        <Link href="/admin/properties/new">
          <Button className="bg-[#02325e]">
            <Plus className="mr-2 h-4 w-4" />
            Nouvelle annonce
          </Button>
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 bg-white p-4 rounded-lg border">
        <form className="flex-1 flex gap-4" action="/admin/properties">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              name="search"
              placeholder="Rechercher par titre, ville..."
              defaultValue={params.search}
              className="pl-10"
            />
          </div>

          <Select name="type" defaultValue={params.type || "all"}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les types</SelectItem>
              {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select name="status" defaultValue={params.status || "all"}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Statut" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous les statuts</SelectItem>
              {Object.entries(STATUS_LABELS).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button type="submit" variant="secondary">
            Filtrer
          </Button>
        </form>
      </div>

      {/* Table */}
      <PropertyTable properties={properties} />

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          {page > 1 && (
            <Link
              href={{
                pathname: "/admin/properties",
                query: { ...params, page: page - 1 },
              }}
            >
              <Button variant="outline">Précédent</Button>
            </Link>
          )}
          <span className="flex items-center px-4 text-sm text-muted-foreground">
            Page {page} sur {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={{
                pathname: "/admin/properties",
                query: { ...params, page: page + 1 },
              }}
            >
              <Button variant="outline">Suivant</Button>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
