import { DashboardShell } from "./_components/dashboard-shell";
import type { JSX, PropsWithChildren } from "react";

/**
 * Dashboard route group layout. This layout wraps all dashboard views with navigation chrome.
 */
export default function DashboardLayout({ children }: PropsWithChildren): JSX.Element {
  return <DashboardShell>{children}</DashboardShell>;
}
