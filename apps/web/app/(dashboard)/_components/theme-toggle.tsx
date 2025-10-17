"use client";

import type { JSX } from "react";
import { MoonStar, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@codex/ui";

import { useIsMounted } from "../../../hooks/use-is-mounted";

/**
 * Toggle dark/light theme respecting system preference.
 */
export function ThemeToggle(): JSX.Element {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  if (!mounted) {
    return (
      <Button intent="secondary" size="icon" disabled aria-label="テーマ切り替え">
        <Sun className="h-4 w-4" aria-hidden />
      </Button>
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      intent="secondary"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-pressed={isDark}
      aria-label="テーマ切り替え"
    >
      {isDark ? <Sun className="h-4 w-4" aria-hidden /> : <MoonStar className="h-4 w-4" aria-hidden />}
    </Button>
  );
}
