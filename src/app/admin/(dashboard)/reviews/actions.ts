"use server";

import { prisma } from "@/lib/prisma";
import { reviewSchema, type ReviewFormData } from "@/lib/validations/review";
import { revalidatePath } from "next/cache";

export async function createReview(data: ReviewFormData) {
  const validatedData = reviewSchema.parse(data);

  const review = await prisma.review.create({
    data: validatedData,
  });

  revalidatePath("/admin/reviews");
  revalidatePath("/");

  return { success: true, review };
}

export async function updateReview(id: string, data: ReviewFormData) {
  const validatedData = reviewSchema.parse(data);

  const review = await prisma.review.update({
    where: { id },
    data: validatedData,
  });

  revalidatePath("/admin/reviews");
  revalidatePath("/");

  return { success: true, review };
}

export async function deleteReview(id: string) {
  await prisma.review.delete({ where: { id } });

  revalidatePath("/admin/reviews");
  revalidatePath("/");

  return { success: true };
}

export async function toggleReviewVisibility(id: string) {
  const review = await prisma.review.findUnique({ where: { id } });

  if (!review) {
    throw new Error("Avis introuvable");
  }

  const updatedReview = await prisma.review.update({
    where: { id },
    data: { isVisible: !review.isVisible },
  });

  revalidatePath("/admin/reviews");
  revalidatePath("/");

  return { success: true, review: updatedReview };
}
