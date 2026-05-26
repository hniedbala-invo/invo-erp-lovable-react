import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const iconButtonVariants = cva(
  "inline-flex items-center justify-center rounded-cta transition-all duration-300 ease-smooth cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border border-border-medium bg-card text-foreground hover:border-border-strong hover:bg-surface-tint-2",
        ghost: "text-foreground hover:bg-accent",
        primary: "bg-foreground text-background shadow-cta-primary hover:bg-neutral-900 hover:shadow-cta-primary-hover",
      },
      buttonSize: {
        sm: "size-8 [&_svg]:size-4",
        md: "size-10 [&_svg]:size-5",
        lg: "size-12 [&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "default", buttonSize: "md" },
  },
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {}

const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, buttonSize, ...props }, ref) => (
    <button ref={ref} type="button" className={cn(iconButtonVariants({ variant, buttonSize }), className)} {...props} />
  ),
);
IconButton.displayName = "IconButton";
export { IconButton };
