export const dynamic = "force-dynamic";

import { ReviewForm } from "@/components/admin/ReviewForm";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewReviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/reviews"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-[#02325e] mb-2"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Retour aux avis
        </Link>
        <h1 className="text-2xl font-bold text-[#02325e]">Ajouter un avis</h1>
        <p className="text-muted-foreground">
          Ajoutez un avis client manuellement ou recopiez un avis Google
        </p>
      </div>

      <ReviewForm />
    </div>
  );
}
