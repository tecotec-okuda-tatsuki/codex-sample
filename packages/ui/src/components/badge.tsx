import type { HTMLAttributes } from "react";

import { cn } from "../utils/cn";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  readonly tone?: "neutral" | "success" | "warning";
}

const toneClassMap: Record<Required<BadgeProps>["tone"], string> = {
  neutral: "bg-muted/80 text-muted-foreground",
  success: "bg-emerald-500/10 text-emerald-300",
  warning: "bg-amber-500/10 text-amber-300"
};

/**
 * Badge to highlight quick metadata such as priority or status.
 *
 * @param {object} root0 - The props for the Badge component.
 * @param {string} [root0.className] - Additional CSS classes to apply.
 * @param {"neutral" | "success" | "warning"} [root0.tone] - The tone of the badge.
 * @returns {JSX.Element} The rendered badge component.
 */
export function Badge({ className, tone = "neutral", ...props }: BadgeProps): JSX.Element {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium uppercase tracking-wide",
        toneClassMap[tone],
        // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
        className
      )}
      {...props}
    />
  );
}
