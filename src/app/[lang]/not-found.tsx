import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/ui/ui-state";

export default async function NotFound() {
  const t = await getTranslations("UIStates");

  return (
    <EmptyState
      title={t("notFound.title")}
      description={t("notFound.description")}
    />
  );
}
