import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export interface ReviewCardProps {
  authorName: string;
  rating: number;
  content: string;
  source?: string;
}

export function ReviewCard({
  authorName,
  rating,
  content,
  source = "Google",
}: ReviewCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        {/* Stars */}
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <p className="mt-4 text-muted-foreground line-clamp-4">{content}</p>

        {/* Author */}
        <div className="mt-4 flex items-center justify-between">
          <p className="font-semibold">{authorName}</p>
          <span className="text-sm text-muted-foreground">{source}</span>
        </div>
      </CardContent>
    </Card>
  );
}
