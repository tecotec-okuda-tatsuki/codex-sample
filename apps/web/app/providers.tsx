/**
 * Application-level providers (React Query, theming, etc.).
 */
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import type { JSX, PropsWithChildren } from "react";
import { useState } from "react";

/**
 * Providers composed at the root layout.
 */
export function Providers({ children }: PropsWithChildren): JSX.Element {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30_000,
            refetchOnWindowFocus: false,
            retry: 1
          }
        }
      })
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <QueryClientProvider client={queryClient}>
        {children}
        <Toaster richColors theme="dark" />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
