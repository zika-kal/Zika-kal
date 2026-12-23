import type { ComponentProps } from "react";
import { cn } from "cn";

type AlertProps = ComponentProps<"div"> & {
  variant?: "default" | "destructive" | "warning" | "info";
};

export function Alert({
  variant = "default",
  className,
  ...props
}: AlertProps) {
  const role = variant === "destructive" ? "alert" : "status";

  return (
    <div
      role={role}
      aria-live={variant === "destructive" ? "assertive" : "polite"}
      className={cn(
        "grid gap-2 rounded-lg border border-border bg-surface p-4 text-foreground",
        variant === "destructive" &&
          "border-destructive/40 bg-destructive-surface",
        variant === "warning" && "border-warning/40 bg-warning-surface",
        variant === "info" && "border-info/40 bg-info-surface",
        className,
      )}
      {...props}
    />
  );
}

export function AlertTitle({
  className,
  ...props
}: ComponentProps<"h2">) {
  return (
    <h2
      className={cn("font-heading font-semibold", className)}
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: ComponentProps<"p">) {
  return (
    <p
      className={cn("text-sm text-foreground-secondary", className)}
      {...props}
    />
  );
}