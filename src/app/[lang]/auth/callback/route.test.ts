import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import {
  AuthApiError,
  AuthRetryableFetchError,
} from "@supabase/supabase-js";

const state = vi.hoisted(() => ({
  codes: [] as string[],
  exchangeError: null as Error | null,
  exchangeThrown: null as Error | null,
  hasSession: true,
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
          headers: Record<string, string>,
        ): void;
      };
    },
  ) => ({
    auth: {
      exchangeCodeForSession: async (code: string) => {
        state.codes.push(code);
        if (state.exchangeThrown) throw state.exchangeThrown;
        options.cookies.setAll([
          {
            name: "sb-session",
            value: "verified-session",
            options: { path: "/" },
          },
        ], { "Cache-Control": "private, no-store" });
        return {
          data: state.hasSession
            ? { user: { id: "synthetic-user" }, session: { access_token: "synthetic" } }
            : { user: null, session: null },
          error: state.exchangeError,
        };
      },
    },
  }),
}));

import { GET } from "./route";

describe("authentication callback", () => {
  beforeEach(() => {
    state.codes.length = 0;
    state.exchangeError = null;
    state.exchangeThrown = null;
    state.hasSession = true;
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://supabase.test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "publishable-test-key");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://zika.test");
    vi.stubEnv("VERCEL_ENV", "development");
    vi.stubEnv("VERCEL_URL", "");
    vi.stubEnv("NEXT_PUBLIC_VERCEL_URL", "");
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
    expect(response.headers.get("cache-control")).toBe("private, no-store");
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
    state.exchangeError = new AuthApiError(
      "private provider detail",
      400,
      "otp_expired",
    );
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=invalid-code",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/login?error=invalid_link",
    );
    expect(response.cookies.has("sb-session")).toBe(false);
  });

  it("preserves a rate-limit outcome through the login redirect", async () => {
    state.exchangeError = new AuthApiError(
      "private provider detail",
      429,
      "over_request_rate_limit",
    );
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=one-time-code",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/login?error=rate_limited",
    );
    expect(response.cookies.getAll()).toHaveLength(0);
  });

  it("maps thrown exchange network failures without applying pending cookies", async () => {
    state.exchangeThrown = new AuthRetryableFetchError(
      "private network detail",
      0,
    );
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=one-time-code",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/login?error=temporary_failure",
    );
    expect(response.cookies.getAll()).toHaveLength(0);
  });

  it("rejects a missing confirmation code without establishing a session", async () => {
    const request = new NextRequest("https://zika.test/am/auth/callback");

    const response = await GET(request, {
      params: Promise.resolve({ lang: "am" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/am/login?error=invalid_link",
    );
    expect(state.codes).toEqual([]);
    expect(response.cookies.getAll()).toHaveLength(0);
  });

  it("does not set cookies when a successful exchange lacks a session", async () => {
    state.hasSession = false;
    const request = new NextRequest(
      "https://zika.test/en/auth/callback?code=one-time-code",
    );

    const response = await GET(request, {
      params: Promise.resolve({ lang: "en" }),
    });

    expect(response.headers.get("location")).toBe(
      "https://zika.test/en/login?error=invalid_link",
    );
    expect(response.cookies.getAll()).toHaveLength(0);
  });
});
