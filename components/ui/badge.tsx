import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold border transition-colors",
  {
    variants: {
      variant: {
        blue: "bg-[#003DA5]/10 text-[#003DA5] border-[#003DA5]/20",
        orange: "bg-[#E8630A]/10 text-[#E8630A] border-[#E8630A]/20",
        green: "bg-green-50 text-green-700 border-green-200",
        yellow: "bg-yellow-50 text-yellow-700 border-yellow-200",
        red: "bg-red-50 text-red-700 border-red-200",
        gray: "bg-gray-100 text-gray-600 border-gray-200",
        gold: "bg-amber-50 text-amber-700 border-amber-200",
      },
    },
    defaultVariants: { variant: "blue" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
