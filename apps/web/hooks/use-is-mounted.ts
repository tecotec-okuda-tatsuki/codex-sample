"use client";

import { useEffect, useState } from "react";

/**
 * Determine when a component has mounted (hydration guard).
 */
export function useIsMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
