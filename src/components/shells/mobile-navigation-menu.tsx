"use client";

import type { MouseEvent, ReactNode } from "react";

export function closeMobileMenuOnLinkClick(
  menu: Pick<HTMLDetailsElement, "open"> | null,
  target: EventTarget | null,
) {
  if (
    menu &&
    target !== null &&
    typeof target === "object" &&
    "closest" in target &&
    typeof target.closest === "function" &&
    target.closest("a[href]")
  ) {
    menu.open = false;
  }
}

export function MobileNavigationMenu({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  function handleClick(event: MouseEvent<HTMLDetailsElement>) {
    closeMobileMenuOnLinkClick(event.currentTarget, event.target);
  }

  return (
    <details
      className="w-full md:hidden"
      onClick={handleClick}
    >
      <summary className="flex min-h-11 cursor-pointer items-center rounded-md px-3 py-2 font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        {label}
      </summary>
      {children}
    </details>
  );
}
