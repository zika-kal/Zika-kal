import { useTranslations } from "next-intl";

export type LifecycleKind =
  | "active"
  | "demoActive"
  | "comingSoon"
  | "disabled"
  | "blocked"
  | "deferred";

export function LifecycleBadge({ kind }: { kind: LifecycleKind }) {
  const t = useTranslations("Lifecycle");

  return (
    <span
      data-state={kind}
      className="inline-flex min-h-6 items-center rounded-full border border-warning/40 bg-warning-surface px-2 py-1 text-xs font-semibold text-warning"
    >
      {t(kind)}
    </span>
  );
}
