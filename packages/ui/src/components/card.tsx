import type { HTMLAttributes } from "react";

import { cn } from "../utils/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {}

/**
 * Card container with consistent theming.
 */
export function Card({ className, ...props }: CardProps) {
  return <div className={cn("rounded-2xl bg-surface/70 p-6 shadow-sm backdrop-blur", className)} {...props} />;
}
