import { Badge } from "@/components/ui/badge";
import { BADGE_META } from "@/lib/utils";
import type { VerificationBadge } from "@/types";
import { cn } from "@/lib/utils";

interface VerificationBadgeProps {
  badge: VerificationBadge;
  size?: "sm" | "md";
  className?: string;
}

const colorMap: Record<string, "blue" | "green" | "orange" | "gold"> = {
  blue: "blue",
  green: "green",
  orange: "orange",
  gold: "gold",
};

export function VerificationBadgeChip({ badge, size = "md", className }: VerificationBadgeProps) {
  const meta = BADGE_META[badge];
  return (
    <Badge variant={colorMap[meta.color] ?? "blue"} className={cn(size === "sm" ? "text-[10px] px-1.5" : "", className)}>
      <span>{meta.emoji}</span>
      <span>{meta.label}</span>
    </Badge>
  );
}

interface VerificationBadgesRowProps {
  badges: VerificationBadge[];
  max?: number;
  size?: "sm" | "md";
  className?: string;
}

export function VerificationBadgesRow({ badges, max = 4, size = "sm", className }: VerificationBadgesRowProps) {
  const shown = badges.slice(0, max);
  const extra = badges.length - max;
  return (
    <div className={cn("flex flex-wrap gap-1", className)}>
      {shown.map((b) => (
        <VerificationBadgeChip key={b} badge={b} size={size} />
      ))}
      {extra > 0 && (
        <Badge variant="gray" className={size === "sm" ? "text-[10px] px-1.5" : ""}>
          +{extra} meer
        </Badge>
      )}
    </div>
  );
}
