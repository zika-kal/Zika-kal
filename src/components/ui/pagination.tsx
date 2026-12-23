import type { ComponentProps } from "react";
import { useTranslations } from "next-intl";
import { cn } from "cn";
import { Link } from "./link";

export function Pagination({
  className,
  ...props
}: ComponentProps<"nav">) {
  const t = useTranslations("UI");

  return (
    <nav
      aria-label={t("pagination.label")}
      className={cn("flex justify-center", className)}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex flex-wrap items-center gap-1", className)}
      {...props}
    />
  );
}

export function PaginationItem({
  className,
  ...props
}: ComponentProps<"li">) {
  return <li className={cn("", className)} {...props} />;
}

type PaginationLinkProps = ComponentProps<typeof Link> & {
  isActive?: boolean;
};

export function PaginationLink({
  isActive = false,
  className,
  ...props
}: PaginationLinkProps) {
  return (
    <Link
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "min-h-10 min-w-10 justify-center px-3 py-2 text-sm no-underline hover:bg-muted",
        isActive && "bg-muted text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({
  className,
  ...props
}: ComponentProps<typeof PaginationLink>) {
  const t = useTranslations("UI");

  return (
    <PaginationLink
      aria-label={t("pagination.previous")}
      className={cn("px-3", className)}
      {...props}
    />
  );
}

export function PaginationNext({
  className,
  ...props
}: ComponentProps<typeof PaginationLink>) {
  const t = useTranslations("UI");

  return (
    <PaginationLink
      aria-label={t("pagination.next")}
      className={cn("px-3", className)}
      {...props}
    />
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex min-h-10 min-w-10 items-center justify-center", className)}
      {...props}
    >
      …
    </span>
  );
}