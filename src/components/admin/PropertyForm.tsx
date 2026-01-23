"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageUploader } from "./ImageUploader";
import { useToast } from "@/hooks/use-toast";
import {
  createProperty,
  updateProperty,
  setMainImage,
} from "@/app/admin/(dashboard)/properties/actions";
import {
  propertySchema,
  propertyFormDefaults,
  type PropertyFormData,
} from "@/lib/validations/property";
import { PROPERTY_TYPE_LABELS, STATUS_LABELS } from "@/types";
import type { Property, Image as PropertyImage } from "@prisma/client";
import { Loader2, Save } from "lucide-react";

type PropertyWithImages = Property & {
  images: PropertyImage[];
};

interface PropertyFormProps {
  property?: PropertyWithImages;
}

interface ImageData {
  id?: string;
  url: string;
  isMain: boolean;
  isNew?: boolean;
}

export function PropertyForm({ property }: PropertyFormProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<Partial<PropertyFormData>>({
    title: property?.title || "",
    description: property?.description || "",
    type: property?.type || propertyFormDefaults.type,
    status: property?.status || propertyFormDefaults.status,
    address: property?.address || "",
    city: property?.city || "",
    zipCode: property?.zipCode || "",
    price: property?.price || 0,
    surface: property?.surface || 0,
    rooms: property?.rooms || 1,
    bedrooms: property?.bedrooms ?? null,
    floor: property?.floor ?? null,
    hasElevator: property?.hasElevator || false,
    hasGarden: property?.hasGarden || false,
    dpe: property?.dpe || null,
    source: property?.source || "INTERNE",
  });

  const [images, setImages] = useState<ImageData[]>(
    property?.images.map((img) => ({
      id: img.id,
      url: img.url,
      isMain: img.isMain,
    })) || []
  );

  const [imagesToDelete, setImagesToDelete] = useState<string[]>([]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "number"
          ? value === ""
            ? null
            : parseFloat(value)
          : value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSelectChange = (name: string, value: string | null) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (name: string, checked: boolean) => {
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handleImagesChange = (newImages: ImageData[]) => {
    // Track deleted images (only those that have IDs)
    const deletedIds = images
      .filter((img) => img.id && !newImages.find((ni) => ni.id === img.id))
      .map((img) => img.id!)
      .filter((id) => !imagesToDelete.includes(id));

    setImagesToDelete((prev) => [...prev, ...deletedIds]);
    setImages(newImages);
  };

  const handleSetMainImage = async (imageId: string) => {
    if (property) {
      try {
        await setMainImage(property.id, imageId);
        toast({
          title: "Image principale mise à jour",
        });
      } catch {
        toast({
          title: "Erreur",
          description: "Impossible de définir l'image principale.",
          variant: "destructive",
        });
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setIsSubmitting(true);

    try {
      // Validate form data
      const validatedData = propertySchema.parse(formData);

      // Get new image URLs
      const newImageUrls = images
        .filter((img) => img.isNew)
        .map((img) => img.url);

      if (property) {
        // Update existing property
        await updateProperty(
          property.id,
          validatedData,
          newImageUrls,
          imagesToDelete
        );
        toast({
          title: "Annonce mise à jour",
          description: "Les modifications ont été enregistrées.",
        });
      } else {
        // Create new property
        if (images.length === 0) {
          toast({
            title: "Images requises",
            description: "Veuillez ajouter au moins une image.",
            variant: "destructive",
          });
          setIsSubmitting(false);
          return;
        }
        const imageUrls = images.map((img) => img.url);
        await createProperty(validatedData, imageUrls);
        toast({
          title: "Annonce créée",
          description: "L'annonce a été créée avec succès.",
        });
        router.push("/admin/properties");
      }

      router.refresh();
    } catch (error) {
      if (error instanceof Error && "issues" in error) {
        // Zod validation error
        const zodError = error as { issues: Array<{ path: string[]; message: string }> };
        const fieldErrors: Record<string, string> = {};
        zodError.issues.forEach((issue) => {
          const path = issue.path.join(".");
          fieldErrors[path] = issue.message;
        });
        setErrors(fieldErrors);
        toast({
          title: "Erreur de validation",
          description: "Veuillez corriger les erreurs du formulaire.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Erreur",
          description:
            error instanceof Error
              ? error.message
              : "Une erreur est survenue.",
          variant: "destructive",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Images */}
      <Card>
        <CardHeader>
          <CardTitle>Photos</CardTitle>
        </CardHeader>
        <CardContent>
          <ImageUploader
            images={images}
            onChange={handleImagesChange}
            onSetMain={property ? handleSetMainImage : undefined}
          />
        </CardContent>
      </Card>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Informations générales</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Titre de l&apos;annonce *</Label>
            <Input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Ex: Bel appartement T3 avec terrasse"
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Décrivez le bien en détail..."
              rows={6}
              className={errors.description ? "border-red-500" : ""}
            />
            {errors.description && (
              <p className="text-sm text-red-500">{errors.description}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="type">Type de bien *</Label>
              <Select
                value={formData.type}
                onValueChange={(v) => handleSelectChange("type", v)}
              >
                <SelectTrigger className={errors.type ? "border-red-500" : ""}>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PROPERTY_TYPE_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.type && (
                <p className="text-sm text-red-500">{errors.type}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="status">Statut *</Label>
              <Select
                value={formData.status}
                onValueChange={(v) => handleSelectChange("status", v)}
              >
                <SelectTrigger className={errors.status ? "border-red-500" : ""}>
                  <SelectValue placeholder="Sélectionner" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STATUS_LABELS).map(([value, label]) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.status && (
                <p className="text-sm text-red-500">{errors.status}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location */}
      <Card>
        <CardHeader>
          <CardTitle>Localisation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Adresse *</Label>
            <Input
              id="address"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              placeholder="Numéro et nom de rue"
              className={errors.address ? "border-red-500" : ""}
            />
            {errors.address && (
              <p className="text-sm text-red-500">{errors.address}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">Ville *</Label>
              <Input
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                placeholder="Sanary-sur-Mer"
                className={errors.city ? "border-red-500" : ""}
              />
              {errors.city && (
                <p className="text-sm text-red-500">{errors.city}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="zipCode">Code postal *</Label>
              <Input
                id="zipCode"
                name="zipCode"
                value={formData.zipCode}
                onChange={handleInputChange}
                placeholder="83110"
                className={errors.zipCode ? "border-red-500" : ""}
              />
              {errors.zipCode && (
                <p className="text-sm text-red-500">{errors.zipCode}</p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Characteristics */}
      <Card>
        <CardHeader>
          <CardTitle>Caractéristiques</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Prix (€) *</Label>
              <Input
                id="price"
                name="price"
                type="number"
                value={formData.price || ""}
                onChange={handleInputChange}
                placeholder="250000"
                min="0"
                className={errors.price ? "border-red-500" : ""}
              />
              {errors.price && (
                <p className="text-sm text-red-500">{errors.price}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="surface">Surface (m²) *</Label>
              <Input
                id="surface"
                name="surface"
                type="number"
                value={formData.surface || ""}
                onChange={handleInputChange}
                placeholder="75"
                min="0"
                step="0.01"
                className={errors.surface ? "border-red-500" : ""}
              />
              {errors.surface && (
                <p className="text-sm text-red-500">{errors.surface}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="rooms">Pièces *</Label>
              <Input
                id="rooms"
                name="rooms"
                type="number"
                value={formData.rooms || ""}
                onChange={handleInputChange}
                placeholder="3"
                min="1"
                className={errors.rooms ? "border-red-500" : ""}
              />
              {errors.rooms && (
                <p className="text-sm text-red-500">{errors.rooms}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="bedrooms">Chambres</Label>
              <Input
                id="bedrooms"
                name="bedrooms"
                type="number"
                value={formData.bedrooms ?? ""}
                onChange={handleInputChange}
                placeholder="2"
                min="0"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="floor">Étage</Label>
              <Input
                id="floor"
                name="floor"
                type="number"
                value={formData.floor ?? ""}
                onChange={handleInputChange}
                placeholder="2"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dpe">DPE</Label>
              <Select
                value={formData.dpe || "none"}
                onValueChange={(v) => handleSelectChange("dpe", v === "none" ? null : v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Non renseigné" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">Non renseigné</SelectItem>
                  {["A", "B", "C", "D", "E", "F", "G"].map((letter) => (
                    <SelectItem key={letter} value={letter}>
                      {letter}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasElevator"
                checked={formData.hasElevator}
                onCheckedChange={(checked) =>
                  handleCheckboxChange("hasElevator", checked as boolean)
                }
              />
              <Label htmlFor="hasElevator" className="cursor-pointer">
                Ascenseur
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="hasGarden"
                checked={formData.hasGarden}
                onCheckedChange={(checked) =>
                  handleCheckboxChange("hasGarden", checked as boolean)
                }
              />
              <Label htmlFor="hasGarden" className="cursor-pointer">
                Jardin / Extérieur
              </Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
          disabled={isSubmitting}
        >
          Annuler
        </Button>
        <Button type="submit" disabled={isSubmitting} className="bg-[#02325e]">
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enregistrement...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              {property ? "Enregistrer" : "Créer l'annonce"}
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
