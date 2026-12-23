import type { ComponentProps } from "react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { Link } from "./link";

export function Breadcrumb({
  className,
  ...props
}: ComponentProps<"nav">) {
  const t = useTranslations("UI");

  return (
    <nav
      aria-label={t("breadcrumb.label")}
      className={cn("", className)}
      {...props}
    />
  );
}

export function BreadcrumbList({
  className,
  ...props
}: ComponentProps<"ol">) {
  return (
    <ol
      className={cn("flex flex-wrap items-center gap-2", className)}
      {...props}
    />
  );
}

export function BreadcrumbItem({
  className,
  ...props
}: ComponentProps<"li">) {
  return <li className={cn("inline-flex items-center gap-2", className)} {...props} />;
}

export function BreadcrumbLink({
  className,
  ...props
}: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn("text-sm text-foreground-secondary", className)}
      {...props}
    />
  );
}

export function BreadcrumbSeparator({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("text-foreground-secondary", className)}
      {...props}
    >
      /
    </span>
  );
}

export function BreadcrumbPage({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-current="page"
      className={cn("text-sm font-medium text-foreground", className)}
      {...props}
    />
  );
}