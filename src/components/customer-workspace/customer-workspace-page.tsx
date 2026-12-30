"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Link as LocaleLink } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel, Input, Select, Textarea } from "@/components/ui/form";
import { BlockedState } from "@/components/ui/ui-state";
import { ThemeSelector } from "@/components/theme-selector";

export type CustomerWorkspacePageId =
  | "overview"
  | "orders"
  | "wishlist"
  | "addresses"
  | "downloads"
  | "learning"
  | "services"
  | "memberships"
  | "profile"
  | "requests"
  | "support"
  | "notifications"
  | "settings"
  | "language"
  | "security"
  | "orderDetail";

type Props = {
  pageId: CustomerWorkspacePageId;
  orderId?: string;
};

function WorkspaceCard({
  title,
  description,
  href,
  action,
}: {
  title: string;
  description: string;
  href: string;
  action: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button asChild variant="outline" className="min-h-11">
          <LocaleLink href={href}>{action}</LocaleLink>
        </Button>
      </CardContent>
    </Card>
  );
}

export function CustomerWorkspacePage({ pageId, orderId }: Props) {
  const t = useTranslations("CustomerWorkspace");
  const [supportErrors, setSupportErrors] = useState<Record<string, string>>({});
  const [supportFeedback, setSupportFeedback] = useState("");

  function validateSupport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = String(form.get("subject") ?? "").trim();
    const category = String(form.get("category") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();
    const errors: Record<string, string> = {};
    if (!category) errors.category = t("support.categoryRequired");
    if (!subject) errors.subject = t("support.subjectRequired");
    if (!message) errors.message = t("support.messageRequired");
    setSupportErrors(errors);
    setSupportFeedback(Object.keys(errors).length ? "" : t("support.blockedSubmit"));
  }

  return (
    <section className="grid gap-6" data-workspace-page={pageId}>
      <header className="grid gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {t("workspaceLabel")}
        </p>
        <h1 className="font-heading text-title font-bold">{t(`${pageId}.title`)}</h1>
        <p className="max-w-3xl text-foreground-secondary">{t(`${pageId}.description`)}</p>
      </header>

      {pageId === "overview" ? (
        <div className="grid gap-4">
          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle>{t("overview.welcomeTitle")}</CardTitle>
              <CardDescription>{t("overview.welcomeDescription")}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild>
                <LocaleLink href="/dashboard/profile">{t("overview.openProfile")}</LocaleLink>
              </Button>
            </CardContent>
          </Card>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {[
              ["orders", "/dashboard/orders"],
              ["wishlist", "/dashboard/wishlist"],
              ["downloads", "/dashboard/downloads"],
              ["learning", "/dashboard/my-learning"],
              ["services", "/dashboard/my-services"],
              ["memberships", "/dashboard/memberships"],
              ["profile", "/dashboard/profile"],
              ["support", "/dashboard/support"],
              ["notifications", "/dashboard/notifications"],
            ].map(([key, href]) => (
              <WorkspaceCard
                key={key}
                title={t(`shortcuts.${key}.title`)}
                description={t(`shortcuts.${key}.description`)}
                href={href}
                action={t("openPage")}
              />
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t("overview.accountStatusTitle")}</CardTitle>
              <CardDescription>{t("overview.accountStatusDescription")}</CardDescription>
            </CardHeader>
            <CardContent>
              <BlockedState
                title={t("overview.summaryUnavailableTitle")}
                description={t("overview.summaryUnavailableDescription")}
              />
            </CardContent>
          </Card>
        </div>
      ) : null}

      {pageId === "orders" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("orders.filtersTitle")}</CardTitle>
            <CardDescription>{t("orders.filtersDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-4 md:grid-cols-3">
              <Field>
                <FieldLabel htmlFor="order-search">{t("orders.search")}</FieldLabel>
                <Input id="order-search" name="search" disabled />
              </Field>
              <Field>
                <FieldLabel htmlFor="order-status">{t("orders.status")}</FieldLabel>
                <Select id="order-status" name="status" disabled defaultValue="all">
                  <option value="all">{t("orders.allStatuses")}</option>
                  <option value="processing">{t("orders.processing")}</option>
                  <option value="shipped">{t("orders.shipped")}</option>
                  <option value="completed">{t("orders.completed")}</option>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="order-date">{t("orders.date")}</FieldLabel>
                <Input id="order-date" name="date" type="month" disabled />
              </Field>
            </div>
            <BlockedState
              title={t("orders.unavailableTitle")}
              description={t("orders.unavailableDescription")}
            />
          </CardContent>
        </Card>
      ) : null}

      {pageId === "wishlist" ? (
        <BlockedState
          title={t("wishlist.unavailableTitle")}
          description={t("wishlist.unavailableDescription")}
        />
      ) : null}

      {pageId === "addresses" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("addresses.formTitle")}</CardTitle>
            <CardDescription>{t("addresses.formDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <fieldset className="grid gap-4 md:grid-cols-2" disabled>
              <Field>
                <FieldLabel htmlFor="address-label">{t("addresses.label")}</FieldLabel>
                <Select id="address-label" name="label" defaultValue="shipping">
                  <option value="shipping">{t("addresses.shipping")}</option>
                  <option value="billing">{t("addresses.billing")}</option>
                </Select>
              </Field>
              <Field>
                <FieldLabel htmlFor="address-name">{t("addresses.name")}</FieldLabel>
                <Input id="address-name" name="name" autoComplete="name" />
              </Field>
              <Field>
                <FieldLabel htmlFor="address-phone">{t("addresses.phone")}</FieldLabel>
                <Input id="address-phone" name="phone" type="tel" autoComplete="tel" />
              </Field>
              <Field>
                <FieldLabel htmlFor="address-country">{t("addresses.country")}</FieldLabel>
                <Input id="address-country" name="country" autoComplete="country-name" />
              </Field>
              <Field className="md:col-span-2">
                <FieldLabel htmlFor="address-line-one">{t("addresses.addressLineOne")}</FieldLabel>
                <Input id="address-line-one" name="addressLineOne" autoComplete="address-line1" />
              </Field>
              <Field className="md:col-span-2">
                <FieldLabel htmlFor="address-line-two">{t("addresses.addressLineTwo")}</FieldLabel>
                <Input id="address-line-two" name="addressLineTwo" autoComplete="address-line2" />
              </Field>
              <Field>
                <FieldLabel htmlFor="address-city">{t("addresses.city")}</FieldLabel>
                <Input id="address-city" name="city" autoComplete="address-level2" />
              </Field>
              <Field>
                <FieldLabel htmlFor="address-region">{t("addresses.region")}</FieldLabel>
                <Input id="address-region" name="region" autoComplete="address-level1" />
              </Field>
              <Field>
                <FieldLabel htmlFor="address-postal">{t("addresses.postalCode")}</FieldLabel>
                <Input id="address-postal" name="postalCode" autoComplete="postal-code" />
              </Field>
            </fieldset>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button type="button" disabled>{t("addresses.save")}</Button>
              <Button type="button" variant="outline" disabled>{t("addresses.setDefault")}</Button>
              <Button type="button" variant="destructive" disabled>{t("addresses.delete")}</Button>
            </div>
            <p className="mt-4 text-sm text-foreground-secondary" aria-live="polite">{t("backendBlocked")}</p>
          </CardContent>
        </Card>
      ) : null}

      {pageId === "downloads" ? (
        <BlockedState
          title={t("downloads.unavailableTitle")}
          description={t("downloads.unavailableDescription")}
        />
      ) : null}

      {pageId === "learning" ? (
        <BlockedState
          title={t("learning.unavailableTitle")}
          description={t("learning.unavailableDescription")}
        />
      ) : null}

      {pageId === "services" ? (
        <BlockedState
          title={t("services.unavailableTitle")}
          description={t("services.unavailableDescription")}
        />
      ) : null}

      {pageId === "memberships" ? (
        <BlockedState
          title={t("memberships.blockedTitle")}
          description={t("memberships.blockedDescription")}
        />
      ) : null}

      {pageId === "profile" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("profile.formTitle")}</CardTitle>
            <CardDescription>{t("profile.formDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <fieldset className="grid gap-4 sm:grid-cols-2" disabled>
              <Field>
                <FieldLabel htmlFor="profile-name">{t("profile.name")}</FieldLabel>
                <Input id="profile-name" name="name" autoComplete="name" />
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-username">{t("profile.username")}</FieldLabel>
                <Input id="profile-username" name="username" autoComplete="username" />
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-email">{t("profile.email")}</FieldLabel>
                <Input id="profile-email" name="email" type="email" autoComplete="email" />
              </Field>
              <Field>
                <FieldLabel htmlFor="profile-phone">{t("profile.phone")}</FieldLabel>
                <Input id="profile-phone" name="phone" type="tel" autoComplete="tel" />
              </Field>
            </fieldset>
            <div className="mt-5 flex gap-3">
              <Button type="button" disabled>{t("profile.save")}</Button>
              <Button type="button" variant="outline" disabled>{t("profile.cancel")}</Button>
            </div>
            <p className="mt-4 text-sm text-foreground-secondary" aria-live="polite">{t("backendBlocked")}</p>
          </CardContent>
        </Card>
      ) : null}

      {pageId === "requests" ? (
        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("requests.createTitle")}</CardTitle>
              <CardDescription>{t("requests.createDescription")}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button type="button" disabled>{t("requests.create")}</Button>
            </CardContent>
          </Card>
          <BlockedState
            title={t("requests.unavailableTitle")}
            description={t("requests.unavailableDescription")}
          />
        </div>
      ) : null}

      {pageId === "support" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("support.formTitle")}</CardTitle>
            <CardDescription>{t("support.formDescription")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4" onSubmit={validateSupport} noValidate>
              <Field>
                <FieldLabel htmlFor="support-category">{t("support.category")}</FieldLabel>
                <Select
                  id="support-category"
                  name="category"
                  defaultValue=""
                  aria-invalid={Boolean(supportErrors.category)}
                  aria-describedby={supportErrors.category ? "support-category-error" : undefined}
                >
                  <option value="" disabled>{t("support.selectCategory")}</option>
                  <option value="account">{t("support.categoryAccount")}</option>
                  <option value="orders">{t("support.categoryOrders")}</option>
                  <option value="technical">{t("support.categoryTechnical")}</option>
                  <option value="other">{t("support.categoryOther")}</option>
                </Select>
                {supportErrors.category ? (
                  <FieldError id="support-category-error">{supportErrors.category}</FieldError>
                ) : null}
              </Field>
              <Field>
                <FieldLabel htmlFor="support-subject">{t("support.subject")}</FieldLabel>
                <Input
                  id="support-subject"
                  name="subject"
                  required
                  aria-invalid={Boolean(supportErrors.subject)}
                  aria-describedby={supportErrors.subject ? "support-subject-error" : undefined}
                />
                {supportErrors.subject ? (
                  <FieldError id="support-subject-error">{supportErrors.subject}</FieldError>
                ) : null}
              </Field>
              <Field>
                <FieldLabel htmlFor="support-message">{t("support.message")}</FieldLabel>
                <Textarea
                  id="support-message"
                  name="message"
                  required
                  aria-invalid={Boolean(supportErrors.message)}
                  aria-describedby={supportErrors.message ? "support-message-error" : undefined}
                />
                {supportErrors.message ? (
                  <FieldError id="support-message-error">{supportErrors.message}</FieldError>
                ) : null}
              </Field>
              <div className="flex items-center gap-3">
                <Button type="submit">{t("support.submit")}</Button>
              </div>
              <p className="text-sm text-foreground-secondary" role="status" aria-live="polite">
                {supportFeedback}
              </p>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {pageId === "notifications" ? (
        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("notifications.filtersTitle")}</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3">
              <fieldset className="flex flex-wrap gap-2" disabled aria-label={t("notifications.filtersTitle")}>
                <Button type="button" variant="outline" aria-pressed="true">{t("notifications.all")}</Button>
                <Button type="button" variant="outline">{t("notifications.unread")}</Button>
                <Button type="button" variant="outline">{t("notifications.read")}</Button>
              </fieldset>
              <Button type="button" variant="outline" disabled>{t("notifications.markAllRead")}</Button>
            </CardContent>
          </Card>
          <BlockedState
            title={t("notifications.unavailableTitle")}
            description={t("notifications.unavailableDescription")}
          />
        </div>
      ) : null}

      {pageId === "settings" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("settings.formTitle")}</CardTitle>
            <CardDescription>{t("settings.formDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            <div>
              <h3 className="mb-2 font-heading font-semibold">{t("settings.themeTitle")}</h3>
              <ThemeSelector />
            </div>
            <fieldset disabled className="grid gap-3">
              <legend className="mb-2 font-heading font-semibold">{t("settings.notificationTitle")}</legend>
              <label className="flex min-h-11 items-center gap-3">
                <input type="checkbox" name="marketing" />
                {t("settings.marketing")}
              </label>
              <label className="flex min-h-11 items-center gap-3">
                <input type="checkbox" name="orderUpdates" />
                {t("settings.orderUpdates")}
              </label>
              <label className="flex min-h-11 items-center gap-3">
                <input type="checkbox" name="securityAlerts" />
                {t("settings.securityAlerts")}
              </label>
            </fieldset>
            <div className="flex gap-3">
              <Button type="button" disabled>{t("settings.save")}</Button>
              <Button type="button" variant="outline" disabled>{t("settings.reset")}</Button>
            </div>
            <p className="text-sm text-foreground-secondary" aria-live="polite">{t("settings.persistenceNotice")}</p>
          </CardContent>
        </Card>
      ) : null}

      {pageId === "language" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("language.formTitle")}</CardTitle>
            <CardDescription>{t("language.formDescription")}</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" className="min-h-11">
                <LocaleLink href="/dashboard/language" locale="en">{t("language.english")}</LocaleLink>
              </Button>
              <Button asChild variant="outline" className="min-h-11">
                <LocaleLink href="/dashboard/language" locale="am">{t("language.amharic")}</LocaleLink>
              </Button>
            </div>
            <p className="text-sm text-foreground-secondary">{t("language.persistenceNotice")}</p>
          </CardContent>
        </Card>
      ) : null}

      {pageId === "security" ? (
        <div className="grid gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{t("security.formTitle")}</CardTitle>
              <CardDescription>{t("security.formDescription")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button asChild><LocaleLink href="/account/security">{t("security.openSecurity")}</LocaleLink></Button>
              <Button variant="outline" disabled>{t("security.signOutAll")}</Button>
            </CardContent>
          </Card>
          <BlockedState
            title={t("security.blockedTitle")}
            description={t("security.blockedDescription")}
          />
        </div>
      ) : null}

      {pageId === "orderDetail" ? (
        <Card>
          <CardHeader>
            <CardTitle>{t("orderDetail.reference")} {orderId}</CardTitle>
            <CardDescription>{t("orderDetail.description")}</CardDescription>
          </CardHeader>
          <CardContent>
            <BlockedState
              title={t("orderDetail.blockedTitle")}
              description={t("orderDetail.blockedDescription")}
            />
            <div className="mt-4">
              <Button asChild variant="outline">
                <LocaleLink href="/dashboard/orders">{t("orderDetail.back")}</LocaleLink>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : null}
    </section>
  );
}
