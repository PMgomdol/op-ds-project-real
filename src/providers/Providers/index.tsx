"use client";

import { ThemeProvider } from "next-themes";
import { BrandProvider } from "@/providers/BrandProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <BrandProvider>{children}</BrandProvider>
    </ThemeProvider>
  );
}
