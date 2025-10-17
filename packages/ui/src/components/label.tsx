import type { LabelHTMLAttributes } from "react";

import { cn } from "../utils/cn";

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {}

/**
 * Semantically correct label with subdued typographic styling.
 */
export function Label({ className, ...props }: LabelProps) {
  return <label className={cn("text-xs font-semibold uppercase tracking-wide text-muted-foreground", className)} {...props} />;
}
