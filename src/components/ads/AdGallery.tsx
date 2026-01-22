"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";

interface GalleryImage {
  id: string;
  url: string;
  alt: string | null;
  isMain: boolean;
}

interface AdGalleryProps {
  images: GalleryImage[];
  title: string;
}

export function AdGallery({ images, title }: AdGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Sort images to put main image first
  const sortedImages = [...images].sort((a, b) => {
    if (a.isMain) return -1;
    if (b.isMain) return 1;
    return 0;
  });

  const currentImage = sortedImages[selectedIndex];

  const goToNext = useCallback(() => {
    setSelectedIndex((prev) => (prev + 1) % sortedImages.length);
  }, [sortedImages.length]);

  const goToPrevious = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === 0 ? sortedImages.length - 1 : prev - 1
    );
  }, [sortedImages.length]);

  if (sortedImages.length === 0) {
    return (
      <div className="aspect-[16/9] bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">Aucune photo disponible</p>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-4">
        {/* Main image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
          <Image
            src={currentImage.url}
            alt={currentImage.alt || `${title} - Photo ${selectedIndex + 1}`}
            fill
            className="object-cover cursor-pointer"
            onClick={() => setLightboxOpen(true)}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
            priority={selectedIndex === 0}
          />

          {/* Navigation arrows */}
          {sortedImages.length > 1 && (
            <>
              <Button
                variant="secondary"
                size="icon"
                className="absolute left-4 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100"
                onClick={goToPrevious}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="absolute right-4 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100"
                onClick={goToNext}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </>
          )}

          {/* Expand button */}
          <Button
            variant="secondary"
            size="icon"
            className="absolute right-4 top-4 opacity-80 hover:opacity-100"
            onClick={() => setLightboxOpen(true)}
          >
            <Expand className="h-5 w-5" />
          </Button>

          {/* Image counter */}
          <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
            {selectedIndex + 1} / {sortedImages.length}
          </div>
        </div>

        {/* Thumbnails */}
        {sortedImages.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {sortedImages.map((image, index) => (
              <button
                key={image.id}
                onClick={() => setSelectedIndex(index)}
                className={cn(
                  "relative flex-shrink-0 w-20 h-20 rounded-md overflow-hidden transition-all",
                  index === selectedIndex
                    ? "ring-2 ring-primary ring-offset-2"
                    : "opacity-70 hover:opacity-100"
                )}
              >
                <Image
                  src={image.url}
                  alt={image.alt || `Miniature ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 bg-black border-none">
          <div className="relative w-full h-[90vh]">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-4 z-50 text-white hover:bg-white/20"
              onClick={() => setLightboxOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Carousel */}
            <Carousel
              className="w-full h-full"
              opts={{
                startIndex: selectedIndex,
                loop: true,
              }}
            >
              <CarouselContent className="h-full">
                {sortedImages.map((image, index) => (
                  <CarouselItem key={image.id} className="h-full">
                    <div className="relative w-full h-full flex items-center justify-center p-8">
                      <Image
                        src={image.url}
                        alt={image.alt || `${title} - Photo ${index + 1}`}
                        fill
                        className="object-contain"
                        sizes="95vw"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {sortedImages.length > 1 && (
                <>
                  <CarouselPrevious className="left-4 bg-white/20 border-none text-white hover:bg-white/40" />
                  <CarouselNext className="right-4 bg-white/20 border-none text-white hover:bg-white/40" />
                </>
              )}
            </Carousel>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
