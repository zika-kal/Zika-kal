import { useTranslations } from "next-intl";
import { ComingSoonState, ErrorState } from "@/components/ui/ui-state";
import { getPublicPageDefinition } from "@/modules/page-management/public-page-definitions";

type PublicPageCopy = {
  title: string;
  description: string;
  body: string;
  status: string;
};

function isPublicPageCopy(value: unknown): value is PublicPageCopy {
  if (typeof value !== "object" || value === null) return false;

  return ["title", "description", "body", "status"].every(
    (key) => typeof Reflect.get(value, key) === "string",
  );
}

export function PublicPageContent({ pageId }: { pageId: string }) {
  const definition = getPublicPageDefinition(pageId);
  const t = useTranslations("PublicPages");

  if (!definition) {
    return (
      <p role="alert" className="text-destructive">
        {t("unavailable")}
      </p>
    );
  }

  const copy = t.raw(definition.copyKey);
  if (!isPublicPageCopy(copy)) {
    console.error(
      `Public page "${pageId}" has missing or invalid localized page content.`,
    );
    return (
      <ErrorState
        title={t("unavailable")}
        description={t("unavailable")}
      />
    );
  }

  return (
    <div className="grid gap-6">
      <header className="grid gap-3">
        <h1 className="font-heading text-display font-bold">{copy.title}</h1>
        <p className="max-w-3xl text-body text-foreground-secondary">
          {copy.description}
        </p>
      </header>
      {definition.lifecycle === "active" ? (
        <p className="max-w-3xl leading-relaxed">{copy.body}</p>
      ) : (
        <ComingSoonState
          title={t("comingSoonTitle")}
          description={copy.status}
        />
      )}
    </div>
  );
}
