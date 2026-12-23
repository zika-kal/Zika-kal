import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "cn";

type LinkProps = ComponentProps<"a"> & {
  asChild?: boolean;
  isLoading?: boolean;
};

export function Link({
  asChild = false,
  isLoading = false,
  className,
  tabIndex,
  "aria-disabled": ariaDisabled,
  ...props
}: LinkProps) {
  const resolvedClassName = cn(
    "inline-flex items-center rounded-md underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
    isLoading && "pointer-events-none opacity-50",
    className,
  );
  const resolvedProps = {
    ...props,
    "aria-disabled": (ariaDisabled ?? isLoading) || undefined,
    tabIndex: tabIndex ?? (isLoading ? -1 : undefined),
    className: resolvedClassName,
  };

  if (asChild) {
    return <Slot.Root {...resolvedProps} />;
  }

  return <a {...resolvedProps} />;
}