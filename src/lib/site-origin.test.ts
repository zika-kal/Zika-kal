import { afterEach, describe, expect, it, vi } from "vitest";
import { getAuthSiteOrigin } from "./site-origin";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("authentication site origin", () => {
  it("uses the configured origin instead of forwarded host values", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://zika.example");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_URL", "");

    expect(
      getAuthSiteOrigin(
        new Headers({
          origin: "https://zika.example",
          "x-forwarded-host": "attacker.example",
        }),
        "https://attacker.example/auth/callback",
      ),
    ).toBe("https://zika.example");
  });

  it("does not let a caller-controlled Origin replace the configured site", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://zika.example");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL_URL", "");

    expect(
      getAuthSiteOrigin(
        new Headers({ origin: "https://attacker.example" }),
      ),
    ).toBe("https://zika.example");
  });

  it("uses the deployment URL for preview deployments", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://zika.example");
    vi.stubEnv("VERCEL_ENV", "preview");
    vi.stubEnv("VERCEL_URL", "zika-preview.vercel.app");

    expect(
      getAuthSiteOrigin(
        new Headers({ origin: "https://zika-preview.vercel.app" }),
      ),
    ).toBe("https://zika-preview.vercel.app");
  });

  it("does not use an arbitrary request host as production canonical origin", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_ENV", "production");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_URL", "");
    vi.stubEnv("NODE_ENV", "production");

    expect(
      getAuthSiteOrigin(
        new Headers({ "x-forwarded-host": "attacker.example" }),
        "https://attacker.example/auth/callback",
      ),
    ).toBeNull();
  });

  it("allows a localhost origin as a development-only fallback", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_ENV", "development");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_URL", "");
    vi.stubEnv("NODE_ENV", "development");

    expect(
      getAuthSiteOrigin(undefined, "http://localhost:3000/en/auth/callback"),
    ).toBe("http://localhost:3000");
    expect(
      getAuthSiteOrigin(undefined, "https://attacker.example/auth/callback"),
    ).toBeNull();
  });

  it("derives the local fallback from localhost request headers only", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_ENV", "development");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_URL", "");
    vi.stubEnv("NODE_ENV", "development");

    expect(
      getAuthSiteOrigin(
        new Headers({
          host: "localhost:3010",
          "x-forwarded-proto": "http",
        }),
      ),
    ).toBe("http://localhost:3010");
    expect(
      getAuthSiteOrigin(new Headers({ host: "attacker.example" })),
    ).toBeNull();
  });
});
