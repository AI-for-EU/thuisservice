"use client";
import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003DA5]/40 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#003DA5] text-white hover:bg-[#002d7a]",
        secondary: "bg-[#E8630A] text-white hover:bg-[#c4520a]",
        outline: "border-2 border-[#003DA5] text-[#003DA5] hover:bg-[#003DA5] hover:text-white",
        ghost: "text-[#003DA5] hover:bg-[#003DA5]/8",
        destructive: "bg-red-600 text-white hover:bg-red-700",
        link: "text-[#003DA5] underline-offset-4 hover:underline",
        muted: "bg-[#E8E4DC] text-[#1A1A2E] hover:bg-[#d8d4cc]",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-8 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
