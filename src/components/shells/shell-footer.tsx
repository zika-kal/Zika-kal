import { useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
import { getPublicFooterItems, getPublicNavigationItems } from "@/modules/page-management/page-registry";
import { LocaleDate } from "@/components/locale-date";
import type { Locale } from "@/i18n/locales";

function FooterLinkList({
  title,
  links,
}: {
  title: string;
  links: ReturnType<typeof getPublicFooterItems>;
}) {
  const t = useTranslations("Shell");

  if (links.length === 0) return null;

  return (
    <nav aria-label={title} className="grid content-start gap-3">
      <h2 className="text-sm font-semibold text-foreground">{title}</h2>
      <ul className="grid gap-2">
        {links.map((link) => (
          <li key={link.href}>
            <LocaleLink
              href={link.href}
              className="inline-flex min-h-10 items-center text-sm underline-offset-4 hover:text-foreground hover:underline"
            >
              {t(link.labelKey)}
            </LocaleLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function ShellFooter({ lang }: { lang: Locale }) {
  const t = useTranslations("Shell");
  const year = new Date().getFullYear();
  const primaryLinks = getPublicNavigationItems();
  const footerLinks = getPublicFooterItems();
  const companyLinks = footerLinks.filter(
    (link) => !link.href.startsWith("/legal/"),
  );
  const legalLinks = footerLinks.filter((link) =>
    link.href.startsWith("/legal/"),
  );

  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto grid max-w-content gap-8 px-page-gutter py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <FooterLinkList title={t("footerExplore")} links={primaryLinks} />
          <FooterLinkList title={t("footerCompany")} links={companyLinks} />
          <FooterLinkList title={t("footerLegal")} links={legalLinks} />
        </div>
        <div className="flex flex-col gap-2 border-t border-border pt-5 text-sm text-foreground-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>{t("footerCopyright", { year })}</p>
          <LocaleDate lang={lang} />
          <p>{t("footerNote")}</p>
        </div>
      </div>
    </footer>
  );
}
