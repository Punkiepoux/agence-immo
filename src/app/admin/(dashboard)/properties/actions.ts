"use server";

import { prisma } from "@/lib/prisma";
import { propertySchema, type PropertyFormData } from "@/lib/validations/property";
import { revalidatePath } from "next/cache";
import { supabaseAdmin } from "@/lib/supabase/server";

export async function createProperty(data: PropertyFormData, imageUrls: string[]) {
  const validatedData = propertySchema.parse(data);

  const property = await prisma.property.create({
    data: {
      ...validatedData,
      images: {
        create: imageUrls.map((url, index) => ({
          url,
          isMain: index === 0,
          alt: `${validatedData.title} - Photo ${index + 1}`,
        })),
      },
    },
    include: { images: true },
  });

  revalidatePath("/admin/properties");
  revalidatePath("/annonces");
  revalidatePath("/");

  return { success: true, property };
}

export async function updateProperty(
  id: string,
  data: PropertyFormData,
  imageUrls?: string[],
  imagesToDelete?: string[]
) {
  const validatedData = propertySchema.parse(data);

  // Delete specified images
  if (imagesToDelete && imagesToDelete.length > 0) {
    await prisma.image.deleteMany({
      where: { id: { in: imagesToDelete } },
    });
  }

  // Update property
  const property = await prisma.property.update({
    where: { id },
    data: {
      ...validatedData,
      ...(imageUrls && imageUrls.length > 0
        ? {
            images: {
              create: imageUrls.map((url) => ({
                url,
                isMain: false,
                alt: `${validatedData.title} - Photo`,
              })),
            },
          }
        : {}),
    },
    include: { images: true },
  });

  revalidatePath("/admin/properties");
  revalidatePath(`/admin/properties/${id}/edit`);
  revalidatePath("/annonces");
  revalidatePath(`/annonces/${id}`);
  revalidatePath("/");

  return { success: true, property };
}

export async function deleteProperty(id: string) {
  // First get the property with images to delete from storage
  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!property) {
    throw new Error("Annonce introuvable");
  }

  // Delete images from Supabase Storage
  const imagePathsToDelete = property.images
    .map((img) => {
      const match = img.url.match(/property-images\/(.+)$/);
      return match ? match[1] : null;
    })
    .filter(Boolean) as string[];

  if (imagePathsToDelete.length > 0) {
    await supabaseAdmin.storage
      .from("property-images")
      .remove(imagePathsToDelete);
  }

  // Delete property (images will cascade delete)
  await prisma.property.delete({ where: { id } });

  revalidatePath("/admin/properties");
  revalidatePath("/annonces");
  revalidatePath("/");

  return { success: true };
}

export async function setMainImage(propertyId: string, imageId: string) {
  // First, set all images of this property to not main
  await prisma.image.updateMany({
    where: { propertyId },
    data: { isMain: false },
  });

  // Then set the selected image as main
  await prisma.image.update({
    where: { id: imageId },
    data: { isMain: true },
  });

  revalidatePath(`/admin/properties/${propertyId}/edit`);
  revalidatePath(`/annonces/${propertyId}`);

  return { success: true };
}

export async function uploadImage(formData: FormData) {
  const file = formData.get("file") as File;

  if (!file) {
    throw new Error("Aucun fichier fourni");
  }

  // Validate file type
  const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];
  if (!allowedTypes.includes(file.type)) {
    throw new Error("Type de fichier non autorisé. Utilisez JPG, PNG, WebP ou AVIF.");
  }

  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error("Le fichier est trop volumineux (max 5 Mo).");
  }

  // Generate unique filename
  const ext = file.name.split(".").pop();
  const filename = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;

  // Upload to Supabase Storage
  const { data, error } = await supabaseAdmin.storage
    .from("property-images")
    .upload(filename, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    throw new Error(`Erreur lors de l'upload: ${error.message}`);
  }

  // Get public URL
  const { data: urlData } = supabaseAdmin.storage
    .from("property-images")
    .getPublicUrl(data.path);

  return { success: true, url: urlData.publicUrl };
}
