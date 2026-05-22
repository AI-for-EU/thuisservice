import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

export function RatingStars({ rating, count, size = "md", showCount = true, className }: RatingStarsProps) {
  const sizes = { sm: "h-3 w-3", md: "h-4 w-4", lg: "h-5 w-5" };
  const textSizes = { sm: "text-xs", md: "text-sm", lg: "text-base" };

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= Math.floor(rating);
          const partial = !filled && star === Math.ceil(rating) && rating % 1 > 0;
          return (
            <Star
              key={star}
              className={cn(
                sizes[size],
                filled || partial ? "text-[#E8630A] fill-[#E8630A]" : "text-[#D1D5DB]"
              )}
            />
          );
        })}
      </div>
      <span className={cn("font-mono font-medium text-[#1A1A2E]", textSizes[size])}>
        {rating.toFixed(1)}
      </span>
      {showCount && count !== undefined && (
        <span className={cn("text-[#9CA3AF]", textSizes[size])}>({count})</span>
      )}
    </div>
  );
}
