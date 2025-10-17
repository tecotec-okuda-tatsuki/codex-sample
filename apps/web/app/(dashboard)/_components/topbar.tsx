"use client";

import type { JSX } from "react";
import { Bell, Search } from "lucide-react";

import { Button, Input } from "@codex/ui";

import { ThemeToggle } from "./theme-toggle";

/**
 * Dashboard top bar featuring global actions and quick search.
 */
export function Topbar(): JSX.Element {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-muted/40 bg-background/60 px-6 py-4 backdrop-blur supports-[backdrop-filter]:bg-background/40">
      <div className="flex flex-1 items-center gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/70" aria-hidden />
          <Input
            type="search"
            placeholder="タスクを検索… (⌘K)"
            className="w-full bg-surface pl-10"
            aria-label="タスクを検索"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button intent="secondary" size="icon" aria-label="通知">
          <Bell className="h-4 w-4" aria-hidden />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
