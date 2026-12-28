function parseOrigin(value: string): string | null {
  const candidate = /^[a-z][a-z\d+.-]*:\/\//i.test(value)
    ? value
    : `https://${value}`;

  try {
    const url = new URL(candidate);
    const isLocalHost =
      url.hostname === "localhost" ||
      url.hostname.endsWith(".localhost") ||
      url.hostname === "127.0.0.1" ||
      url.hostname === "[::1]";

    if (
      url.username ||
      url.password ||
      url.pathname !== "/" ||
      url.search ||
      url.hash ||
      (url.protocol !== "https:" && !(isLocalHost && url.protocol === "http:"))
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

function isLocalOrigin(origin: string): boolean {
  const hostname = new URL(origin).hostname;
  return hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]";
}

function localOriginFromHeaders(requestHeaders: Headers): string | null {
  const host = requestHeaders.get("host");
  if (!host || /[\\/?#@,\s]/.test(host)) return null;

  const forwardedProtocol = requestHeaders.get("x-forwarded-proto");
  const protocol = forwardedProtocol
    ? forwardedProtocol.trim().toLowerCase()
    : "http";
  if (protocol !== "http" && protocol !== "https") return null;

  const origin = parseOrigin(`${protocol}://${host}`);
  if (!origin || !isLocalOrigin(origin)) return null;

  const originHeader = requestHeaders.get("origin");
  if (originHeader && parseOrigin(originHeader) !== origin) return null;
  return origin;
}

export function getAuthSiteOrigin(
  requestHeaders?: Headers,
  requestUrl?: string,
): string | null {
  const deploymentHost =
    process.env.VERCEL_URL || process.env.NEXT_PUBLIC_VERCEL_URL;
  const configuredOrigin =
    process.env.VERCEL_ENV === "preview" && deploymentHost
      ? parseOrigin(deploymentHost)
      : process.env.NEXT_PUBLIC_SITE_URL
        ? parseOrigin(process.env.NEXT_PUBLIC_SITE_URL)
        : deploymentHost
          ? parseOrigin(deploymentHost)
          : null;

  if (configuredOrigin) {
    if (
      process.env.NODE_ENV === "production" &&
      !configuredOrigin.startsWith("https://")
    ) {
      return null;
    }
    return configuredOrigin;
  }

  if (process.env.NODE_ENV === "production") return null;

  if (!requestUrl) {
    return requestHeaders ? localOriginFromHeaders(requestHeaders) : null;
  }

  let requestOrigin: string;
  try {
    requestOrigin = new URL(requestUrl).origin;
  } catch {
    return null;
  }
  const localOrigin = parseOrigin(requestOrigin);
  if (!localOrigin) return null;

  const requestOriginHeader = requestHeaders?.get("origin");
  if (
    requestOriginHeader &&
    parseOrigin(requestOriginHeader) !== localOrigin
  ) {
    return null;
  }

  return isLocalOrigin(localOrigin) ? localOrigin : null;
}
