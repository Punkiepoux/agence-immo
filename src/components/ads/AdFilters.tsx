"use client";

import { useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { PROPERTY_TYPE_LABELS, STATUS_LABELS } from "@/types";

const PRICE_RANGES = [
  { label: "Tous les prix", value: "all" },
  { label: "Moins de 200 000 €", value: "0-200000" },
  { label: "200 000 € - 400 000 €", value: "200000-400000" },
  { label: "400 000 € - 600 000 €", value: "400000-600000" },
  { label: "600 000 € - 800 000 €", value: "600000-800000" },
  { label: "Plus de 800 000 €", value: "800000-" },
];

const SURFACE_RANGES = [
  { label: "Toutes surfaces", value: "all" },
  { label: "Moins de 30 m²", value: "0-30" },
  { label: "30 - 50 m²", value: "30-50" },
  { label: "50 - 80 m²", value: "50-80" },
  { label: "80 - 120 m²", value: "80-120" },
  { label: "Plus de 120 m²", value: "120-" },
];

const ROOMS_OPTIONS = [
  { label: "Tous", value: "all" },
  { label: "1 pièce", value: "1" },
  { label: "2 pièces", value: "2" },
  { label: "3 pièces", value: "3" },
  { label: "4 pièces", value: "4" },
  { label: "5+ pièces", value: "5" },
];

interface AdFiltersProps {
  cities?: string[];
}

export function AdFilters({ cities = [] }: AdFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentType = searchParams.get("type") || "all";
  const currentStatus = searchParams.get("status") || "all";
  const currentCity = searchParams.get("city") || "all";
  const currentPrice = searchParams.get("price") || "all";
  const currentSurface = searchParams.get("surface") || "all";
  const currentRooms = searchParams.get("rooms") || "all";
  const currentSearch = searchParams.get("q") || "";

  const activeFiltersCount = [
    currentType !== "all" ? currentType : "",
    currentStatus !== "all" ? currentStatus : "",
    currentCity !== "all" ? currentCity : "",
    currentPrice !== "all" ? currentPrice : "",
    currentSurface !== "all" ? currentSurface : "",
    currentRooms !== "all" ? currentRooms : "",
  ].filter(Boolean).length;

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== "all") {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`/annonces?${params.toString()}`);
    },
    [router, searchParams]
  );

  const clearAllFilters = useCallback(() => {
    router.push("/annonces");
  }, [router]);

  const handleSearch = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const formData = new FormData(e.currentTarget);
      const query = formData.get("q") as string;
      updateFilter("q", query);
    },
    [updateFilter]
  );

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Type de bien */}
      <div className="space-y-2">
        <Label>Type de bien</Label>
        <Select value={currentType} onValueChange={(v) => updateFilter("type", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Tous les types" />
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
      </div>

      {/* Statut */}
      <div className="space-y-2">
        <Label>Transaction</Label>
        <Select value={currentStatus} onValueChange={(v) => updateFilter("status", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Achat ou Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tous</SelectItem>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Ville */}
      {cities.length > 0 && (
        <div className="space-y-2">
          <Label>Ville</Label>
          <Select value={currentCity} onValueChange={(v) => updateFilter("city", v)}>
            <SelectTrigger>
              <SelectValue placeholder="Toutes les villes" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les villes</SelectItem>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      )}

      <Separator />

      {/* Prix */}
      <div className="space-y-2">
        <Label>Budget</Label>
        <Select value={currentPrice} onValueChange={(v) => updateFilter("price", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Tous les prix" />
          </SelectTrigger>
          <SelectContent>
            {PRICE_RANGES.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Surface */}
      <div className="space-y-2">
        <Label>Surface</Label>
        <Select value={currentSurface} onValueChange={(v) => updateFilter("surface", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Toutes surfaces" />
          </SelectTrigger>
          <SelectContent>
            {SURFACE_RANGES.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Nombre de pièces */}
      <div className="space-y-2">
        <Label>Nombre de pièces</Label>
        <Select value={currentRooms} onValueChange={(v) => updateFilter("rooms", v)}>
          <SelectTrigger>
            <SelectValue placeholder="Tous" />
          </SelectTrigger>
          <SelectContent>
            {ROOMS_OPTIONS.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {activeFiltersCount > 0 && (
        <>
          <Separator />
          <Button variant="outline" onClick={clearAllFilters} className="w-full">
            <X className="mr-2 h-4 w-4" />
            Effacer les filtres ({activeFiltersCount})
          </Button>
        </>
      )}
    </div>
  );

  return (
    <div className="space-y-4">
      {/* Search bar + Mobile filter button */}
      <div className="flex gap-2">
        <form onSubmit={handleSearch} className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              name="q"
              placeholder="Rechercher par ville, quartier..."
              defaultValue={currentSearch}
              className="pl-10"
            />
          </div>
        </form>

        {/* Mobile filter button */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="lg:hidden">
              <SlidersHorizontal className="h-4 w-4" />
              {activeFiltersCount > 0 && (
                <Badge variant="secondary" className="ml-2">
                  {activeFiltersCount}
                </Badge>
              )}
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-[300px] overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filtres</SheetTitle>
            </SheetHeader>
            <div className="mt-6">
              <FilterContent />
            </div>
          </SheetContent>
        </Sheet>
      </div>

      {/* Active filters badges */}
      {activeFiltersCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {currentType && (
            <Badge variant="secondary" className="gap-1">
              {PROPERTY_TYPE_LABELS[currentType as keyof typeof PROPERTY_TYPE_LABELS]}
              <button onClick={() => updateFilter("type", "")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {currentStatus && (
            <Badge variant="secondary" className="gap-1">
              {STATUS_LABELS[currentStatus as keyof typeof STATUS_LABELS]}
              <button onClick={() => updateFilter("status", "")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {currentCity && (
            <Badge variant="secondary" className="gap-1">
              {currentCity}
              <button onClick={() => updateFilter("city", "")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {currentPrice && (
            <Badge variant="secondary" className="gap-1">
              {PRICE_RANGES.find((r) => r.value === currentPrice)?.label}
              <button onClick={() => updateFilter("price", "")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {currentSurface && (
            <Badge variant="secondary" className="gap-1">
              {SURFACE_RANGES.find((r) => r.value === currentSurface)?.label}
              <button onClick={() => updateFilter("surface", "")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
          {currentRooms && (
            <Badge variant="secondary" className="gap-1">
              {ROOMS_OPTIONS.find((r) => r.value === currentRooms)?.label}
              <button onClick={() => updateFilter("rooms", "")}>
                <X className="h-3 w-3" />
              </button>
            </Badge>
          )}
        </div>
      )}

      {/* Desktop sidebar filters */}
      <div className="hidden lg:block">
        <FilterContent />
      </div>
    </div>
  );
}
