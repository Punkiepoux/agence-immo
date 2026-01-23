export const dynamic = "force-dynamic";

import { prisma } from "@/lib/prisma";
import { ReviewTable } from "@/components/admin/ReviewTable";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";

async function getReviews() {
  return prisma.review.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export default async function ReviewsPage() {
  const reviews = await getReviews();

  const visibleCount = reviews.filter((r) => r.isVisible).length;
  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : "0";

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#02325e]">Avis clients</h1>
          <p className="text-muted-foreground">
            {reviews.length} avis au total · {visibleCount} visible(s) · Note
            moyenne : {avgRating}/5
          </p>
        </div>
        <Link href="/admin/reviews/new">
          <Button className="bg-[#02325e]">
            <Plus className="mr-2 h-4 w-4" />
            Ajouter un avis
          </Button>
        </Link>
      </div>

      <ReviewTable reviews={reviews} />
    </div>
  );
}
