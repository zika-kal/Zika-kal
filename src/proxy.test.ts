import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const state = vi.hoisted(() => ({
  cookieSnapshots: [] as Array<string | undefined>,
  responseHeaders: {} as Record<string, string>,
}));

vi.mock("next-intl/middleware", async () => {
  const { NextResponse } = await import("next/server");
  return {
    default: () => (request: NextRequest) => {
      state.cookieSnapshots.push(request.cookies.get("sb-session")?.value);
      return NextResponse.next({ request });
    },
  };
});

vi.mock("@supabase/ssr", () => ({
  createServerClient: (
    _url: string,
    _key: string,
    options: {
      cookies: {
        setAll(
          cookiesToSet: Array<{
            name: string;
            value: string;
            options: { path: string };
          }>,
          headers: Record<string, string>,
        ): void;
      };
    },
  ) => ({
    auth: {
      getClaims: async () => {
        options.cookies.setAll(
          [
            {
              name: "sb-session",
              value: "refreshed",
              options: { path: "/" },
            },
          ],
          state.responseHeaders,
        );
        return { data: { claims: { sub: "test-user" } }, error: null };
      },
    },
  }),
}));

import { proxy } from "./proxy";

describe("Supabase session refresh in the proxy", () => {
  beforeEach(() => {
    state.cookieSnapshots.length = 0;
    state.responseHeaders = { "Cache-Control": "private, no-store" };
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://supabase.test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "publishable-test-key");
  });

  it("forwards refreshed cookies to the localized response and downstream request", async () => {
    const request = new NextRequest("https://zika.test/en/dashboard", {
      headers: { cookie: "sb-session=old" },
    });

    const response = await proxy(request);

    expect(state.cookieSnapshots).toEqual(["old", "refreshed"]);
    expect(request.cookies.get("sb-session")?.value).toBe("refreshed");
    expect(response.cookies.get("sb-session")?.value).toBe("refreshed");
    expect(response.headers.get("cache-control")).toBe("private, no-store");
  });
});
