"use client";

import type { JSX, PropsWithChildren } from "react";

import { cn } from "@codex/ui";

import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";

/**
 * Dashboard layout wrapper composing the sidebar and top bar.
 */
export function DashboardShell({ children }: PropsWithChildren): JSX.Element {
  return (
    <div className="flex min-h-screen w-full bg-background text-muted-foreground">
      <Sidebar />
      <div className="flex flex-1 flex-col">
        <Topbar />
        <main className={cn("flex-1 overflow-y-auto px-6 pb-10 pt-6")}>{children}</main>
      </div>
    </div>
  );
}
