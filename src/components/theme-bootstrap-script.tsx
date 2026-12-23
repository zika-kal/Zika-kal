"use client";

import { themeBootstrapScript } from "@/lib/theme";

export function ThemeBootstrapScript() {
  return (
    <script
      id="theme-bootstrap"
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: themeBootstrapScript }}
    />
  );
}
