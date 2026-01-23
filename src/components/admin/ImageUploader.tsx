"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Upload, X, Star, Loader2 } from "lucide-react";
import { uploadImage } from "@/app/admin/(dashboard)/properties/actions";
import { useToast } from "@/hooks/use-toast";

interface ImageData {
  id?: string;
  url: string;
  isMain: boolean;
  isNew?: boolean;
}

interface ImageUploaderProps {
  images: ImageData[];
  onChange: (images: ImageData[]) => void;
  onSetMain?: (imageId: string) => void;
  maxImages?: number;
}

export function ImageUploader({
  images,
  onChange,
  onSetMain,
  maxImages = 20,
}: ImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleFileSelect = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) return;

      const remainingSlots = maxImages - images.length;
      if (remainingSlots <= 0) {
        toast({
          title: "Limite atteinte",
          description: `Vous ne pouvez pas ajouter plus de ${maxImages} images.`,
          variant: "destructive",
        });
        return;
      }

      const filesToUpload = Array.from(files).slice(0, remainingSlots);
      setIsUploading(true);

      try {
        const uploadedImages: ImageData[] = [];

        for (const file of filesToUpload) {
          const formData = new FormData();
          formData.append("file", file);

          const result = await uploadImage(formData);
          uploadedImages.push({
            url: result.url,
            isMain: images.length === 0 && uploadedImages.length === 0,
            isNew: true,
          });
        }

        onChange([...images, ...uploadedImages]);

        toast({
          title: "Images uploadées",
          description: `${uploadedImages.length} image(s) ajoutée(s) avec succès.`,
        });
      } catch (error) {
        toast({
          title: "Erreur d'upload",
          description:
            error instanceof Error ? error.message : "Une erreur est survenue.",
          variant: "destructive",
        });
      } finally {
        setIsUploading(false);
        // Reset the input
        e.target.value = "";
      }
    },
    [images, maxImages, onChange, toast]
  );

  const handleRemove = useCallback(
    (index: number) => {
      const newImages = [...images];
      const removed = newImages.splice(index, 1)[0];

      // If we removed the main image, set the first image as main
      if (removed.isMain && newImages.length > 0) {
        newImages[0].isMain = true;
      }

      onChange(newImages);
    },
    [images, onChange]
  );

  const handleSetMain = useCallback(
    (index: number) => {
      const image = images[index];

      // If the image has an ID (existing image), use the server action
      if (image.id && onSetMain) {
        onSetMain(image.id);
      }

      // Update local state
      const newImages = images.map((img, i) => ({
        ...img,
        isMain: i === index,
      }));
      onChange(newImages);
    },
    [images, onChange, onSetMain]
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((image, index) => (
          <div
            key={image.id || image.url}
            className="relative group aspect-[4/3] rounded-lg overflow-hidden border"
          >
            <Image
              src={image.url}
              alt={`Photo ${index + 1}`}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <Button
                type="button"
                variant="secondary"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleSetMain(index)}
                disabled={image.isMain}
                title="Définir comme image principale"
              >
                <Star
                  className={`h-4 w-4 ${image.isMain ? "fill-yellow-400 text-yellow-400" : ""}`}
                />
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleRemove(index)}
                title="Supprimer"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            {image.isMain && (
              <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-xs font-medium px-2 py-0.5 rounded">
                Principale
              </div>
            )}
          </div>
        ))}

        {images.length < maxImages && (
          <label
            className={`aspect-[4/3] rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:border-[#02325e] hover:bg-gray-50 transition-colors ${
              isUploading ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              multiple
              onChange={handleFileSelect}
              disabled={isUploading}
              className="hidden"
            />
            {isUploading ? (
              <Loader2 className="h-8 w-8 text-gray-400 animate-spin" />
            ) : (
              <Upload className="h-8 w-8 text-gray-400" />
            )}
            <span className="text-sm text-gray-500 mt-2">
              {isUploading ? "Upload..." : "Ajouter"}
            </span>
          </label>
        )}
      </div>

      <p className="text-xs text-muted-foreground">
        {images.length}/{maxImages} images · JPG, PNG, WebP ou AVIF · Max 5 Mo par
        image
      </p>
    </div>
  );
}
