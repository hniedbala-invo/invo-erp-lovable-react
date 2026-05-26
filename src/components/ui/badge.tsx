import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const badgeVariants = cva(
  "inline-flex items-center gap-1 border transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "rounded-full px-2.5 py-0.5 text-xs font-semibold border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary:
          "rounded-full px-2.5 py-0.5 text-xs font-semibold border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive:
          "rounded-full px-2.5 py-0.5 text-xs font-semibold border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "rounded-full px-2.5 py-0.5 text-xs font-semibold text-foreground",
        brand:
          "rounded-[6px] px-1.5 py-1 border-transparent text-brand bg-[linear-gradient(to_right,hsl(var(--brand-pill-from)),hsl(var(--brand-pill-mid)),hsl(var(--brand-pill-from)))]",
        chip: "rounded-xl gap-3 px-2 py-1 border-border-soft bg-card text-foreground font-normal",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge };
