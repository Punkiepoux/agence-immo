"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, Pencil, Trash2, Eye, ExternalLink } from "lucide-react";
import { formatPrice, formatSurface } from "@/lib/utils";
import { STATUS_LABELS, PROPERTY_TYPE_LABELS } from "@/types";
import type { Property, Image as PropertyImage } from "@prisma/client";
import { deleteProperty } from "@/app/admin/(dashboard)/properties/actions";
import { useToast } from "@/hooks/use-toast";

type PropertyWithImages = Property & {
  images: PropertyImage[];
};

interface PropertyTableProps {
  properties: PropertyWithImages[];
}

export function PropertyTable({ properties }: PropertyTableProps) {
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [propertyToDelete, setPropertyToDelete] = useState<Property | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleDelete = async () => {
    if (!propertyToDelete) return;

    setIsDeleting(true);
    try {
      await deleteProperty(propertyToDelete.id);
      toast({
        title: "Annonce supprimée",
        description: "L'annonce a été supprimée avec succès.",
      });
      router.refresh();
    } catch {
      toast({
        title: "Erreur",
        description: "Une erreur est survenue lors de la suppression.",
        variant: "destructive",
      });
    } finally {
      setIsDeleting(false);
      setDeleteDialogOpen(false);
      setPropertyToDelete(null);
    }
  };

  const getMainImage = (images: PropertyImage[]) => {
    return images.find((img) => img.isMain) || images[0];
  };

  return (
    <>
      <div className="rounded-md border bg-white">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Photo</TableHead>
              <TableHead>Titre</TableHead>
              <TableHead>Ville</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Prix</TableHead>
              <TableHead>Surface</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead className="w-[70px]">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {properties.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <p className="text-muted-foreground">Aucune annonce trouvée</p>
                  <Link href="/admin/properties/new">
                    <Button variant="link" className="mt-2">
                      Créer votre première annonce
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ) : (
              properties.map((property) => {
                const mainImage = getMainImage(property.images);
                return (
                  <TableRow key={property.id}>
                    <TableCell>
                      {mainImage ? (
                        <div className="relative w-16 h-12 rounded overflow-hidden">
                          <Image
                            src={mainImage.url}
                            alt={property.title}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="w-16 h-12 rounded bg-gray-200 flex items-center justify-center">
                          <span className="text-xs text-gray-500">N/A</span>
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="font-medium max-w-[200px] truncate">
                      {property.title}
                    </TableCell>
                    <TableCell>{property.city}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {PROPERTY_TYPE_LABELS[property.type]}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
                      {formatPrice(property.price)}
                    </TableCell>
                    <TableCell>{formatSurface(property.surface)}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          property.status === "A_VENDRE" ||
                          property.status === "A_LOUER"
                            ? "default"
                            : property.status === "SOUS_OFFRE"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {STATUS_LABELS[property.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link href={`/annonces/${property.id}`} target="_blank">
                              <Eye className="mr-2 h-4 w-4" />
                              Voir sur le site
                              <ExternalLink className="ml-auto h-3 w-3" />
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link href={`/admin/properties/${property.id}/edit`}>
                              <Pencil className="mr-2 h-4 w-4" />
                              Modifier
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-red-600"
                            onClick={() => {
                              setPropertyToDelete(property);
                              setDeleteDialogOpen(true);
                            }}
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Supprimer
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmer la suppression</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer l&apos;annonce &quot;
              {propertyToDelete?.title}&quot; ? Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setDeleteDialogOpen(false)}
              disabled={isDeleting}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? "Suppression..." : "Supprimer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
