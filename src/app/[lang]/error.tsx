"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/ui-state";

export default function ErrorBoundary({
  retry,
}: {
  retry: () => void;
}) {
  const t = useTranslations("UIStates");

  return (
    <div className="grid gap-4">
      <ErrorState />
      <Button type="button" onClick={retry}>
        {t("error.retry")}
      </Button>
    </div>
  );
}
