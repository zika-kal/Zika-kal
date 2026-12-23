import type { ComponentProps } from "react";
import { cn } from "cn";
import { Link } from "./link";

export function Navigation({
  className,
  ...props
}: ComponentProps<"nav">) {
  return <nav className={cn("", className)} {...props} />;
}

export function NavigationList({
  className,
  ...props
}: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export function NavigationItem({
  className,
  ...props
}: ComponentProps<"li">) {
  return <li className={cn("", className)} {...props} />;
}

export function NavigationLink({
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "min-h-11 px-3 py-2 text-sm font-medium no-underline hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}