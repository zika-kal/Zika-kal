import { getLocale, getTranslations } from "next-intl/server";
import { EmptyState } from "@/components/ui/ui-state";

export default async function NotFound() {
  const lang = await getLocale();
  const t = await getTranslations("UIStates");

  return (
    <main
      lang={lang}
      className="mx-auto min-h-screen max-w-content px-page-gutter py-section"
    >
      <EmptyState
        title={t("notFound.title")}
        description={t("notFound.description")}
      />
    </main>
  );
}
