"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";

/** Client-side providers: theme switching + reduced-motion aware animations. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeProvider>
  );
}
