import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ForwardRefExoticComponent, RefAttributes } from "react";
import { forwardRef } from "react";

import { cn } from "../utils/cn";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      intent: {
        primary:
          "bg-accent text-accent-foreground shadow-glow hover:bg-accent/90 focus-visible:ring-accent",
        secondary:
          "bg-surface text-muted-foreground hover:text-accent focus-visible:ring-accent",
        subtle:
          "bg-transparent text-muted-foreground hover:bg-muted focus-visible:ring-muted-foreground"
      },
      size: {
        sm: "h-9 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-11 px-6 text-base",
        icon: "h-10 w-10 p-0"
      }
    },
    defaultVariants: {
      intent: "primary",
      size: "md"
    }
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

/**
 * Accessible button primitive respecting keyboard focus and variants.
 */
export const Button: ForwardRefExoticComponent<ButtonProps & RefAttributes<HTMLButtonElement>> =
  forwardRef<HTMLButtonElement, ButtonProps>(function Button(
    { className, intent, size, type = "button", ...props },
    ref
  ) {
    return (
      <button ref={ref} className={cn(buttonVariants({ intent, size }), className)} type={type} {...props} />
    );
  });
