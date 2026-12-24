import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const state = vi.hoisted(() => ({
  codes: [] as string[],
  exchangeError: null as Error | null,
}));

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
        ): void;
      };
    },
  ) => ({
    auth: {
      exchangeCodeForSession: async (code: string) => {
        state.codes.push(code);
        options.cookies.setAll([
          {
            name: "sb-session",
            value: "verified-session",
            options: { path: "/" },
          },
        ]);
        return { error: state.exchangeError };
      },
    },
  }),
}));

import { GET } from "./route";

describe("authentication callback", () => {
  beforeEach(() => {
    state.codes.length = 0;
    state.exchangeError = null;
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://supabase.test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "publishable-test-key");
  });

  it("exchanges the one-time code and preserves the same-site destination", async () => {
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=one-time-code&next=%2Fen%2Freset-password",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(state.codes).toEqual(["one-time-code"]);
    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/reset-password",
    );
    expect(response.cookies.get("sb-session")?.value).toBe(
      "verified-session",
    );
  });

  it("rejects an external callback destination and falls back to the localized dashboard", async () => {
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=one-time-code&next=https%3A%2F%2Fattacker.example",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/dashboard",
    );
  });

  it("returns a generic localized error when code exchange fails", async () => {
    state.exchangeError = new Error("provider detail must not reach the client");
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=invalid-code",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/login?error=auth_failed",
    );
  });
});
