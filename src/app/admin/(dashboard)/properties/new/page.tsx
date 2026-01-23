export const dynamic = "force-dynamic";

import { PropertyForm } from "@/components/admin";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function NewPropertyPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/properties"
          className="inline-flex items-center text-sm text-muted-foreground hover:text-[#02325e] mb-2"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Retour aux annonces
        </Link>
        <h1 className="text-2xl font-bold text-[#02325e]">Nouvelle annonce</h1>
        <p className="text-muted-foreground">
          Créez une nouvelle annonce immobilière
        </p>
      </div>

      <PropertyForm />
    </div>
  );
}
