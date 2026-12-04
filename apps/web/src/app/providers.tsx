"use client";

import type { ReactNode } from "react";
import { UIProvider } from "@munin/ui";

export function Providers({ children }: { children: ReactNode }) {
  return <UIProvider>{children}</UIProvider>;
}
