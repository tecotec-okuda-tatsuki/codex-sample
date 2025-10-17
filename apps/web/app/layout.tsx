import "@/app/globals.css";
import { Providers } from "@/app/providers";
import { cn } from "@codex/ui";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { JSX, ReactNode } from "react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Codex Tasks",
  description: "Task management dashboard with a modern dark interface."
};

/**
 * Root layout shared across the web application.
 */
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>): JSX.Element {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={cn(inter.className, "bg-background text-muted-foreground")}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
