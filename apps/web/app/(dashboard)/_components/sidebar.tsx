"use client";

import type { ComponentType, JSX } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, LayoutDashboard, Settings2 } from "lucide-react";

import { Badge, cn } from "@codex/ui";

type NavItem = {
  readonly href: string;
  readonly label: string;
  readonly icon: ComponentType<{ className?: string }>;
  readonly disabled?: boolean;
};

const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "タスク",
    icon: LayoutDashboard
  },
  {
    href: "/dashboard/calendar",
    label: "カレンダー",
    icon: CalendarDays,
    disabled: true
  },
  {
    href: "/dashboard/preferences",
    label: "設定",
    icon: Settings2,
    disabled: true
  }
];

/**
 * Primary navigation sidebar with clear focus outlines and state indication.
 */
export function Sidebar(): JSX.Element {
  const pathname = usePathname();

  return (
    <aside
      className="hidden min-h-screen w-64 flex-shrink-0 border-r border-muted/40 bg-surface/80 p-6 backdrop-blur-lg lg:flex"
      aria-label="メインナビゲーション"
    >
      <div className="flex w-full flex-col gap-8">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Codex</span>
          <h1 className="text-2xl font-semibold text-accent-foreground">Tasks</h1>
        </div>

        <nav>
          <ul className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;

              const content = (
                <span className="flex w-full items-center justify-between gap-2">
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </span>
                  {item.disabled ? <Badge tone="warning">Soon</Badge> : null}
                </span>
              );

              if (item.disabled) {
                return (
                  <li key={item.href}>
                    <span
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground/70",
                        "cursor-not-allowed opacity-60"
                      )}
                      aria-disabled="true"
                      role="link"
                    >
                      {content}
                    </span>
                  </li>
                );
              }

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center rounded-xl px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      isActive
                        ? "bg-accent/10 text-accent-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-accent-foreground"
                    )}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {content}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-auto text-xs text-muted-foreground/70">
          <p className="font-medium text-muted-foreground">ヒント</p>
          <p>ショートカット `N` で素早くタスクを追加できます。</p>
        </div>
      </div>
    </aside>
  );
}
