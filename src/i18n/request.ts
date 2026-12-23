import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import { isLocale } from "./locales";

export function getMessageFallback({
  key,
  namespace,
}: {
  key: string;
  namespace?: string;
}) {
  return namespace ? `${namespace}.${key}` : key;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = isLocale(requested) ? requested : routing.defaultLocale;
  return {
    locale,
    messages: (await import(`../../messages/${locale}.json`)).default,
    getMessageFallback,
    onError(error) {
      console.error("Unable to resolve a localized message.", error.code);
    },
  };
});
