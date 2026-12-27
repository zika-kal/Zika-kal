import { beforeEach, describe, expect, it, vi } from "vitest";

type CookieToSet = {
  name: string;
  value: string;
  options: { path?: string };
};

const mocks = vi.hoisted(() => ({
  setCookie: vi.fn(),
  setAll: vi.fn<(cookiesToSet: CookieToSet[]) => void>(),
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    getAll: () => [],
    set: mocks.setCookie,
  }),
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: (
    _url: string,
    _key: string,
    options: { cookies: { setAll: (cookiesToSet: CookieToSet[]) => void } },
  ) => {
    mocks.setAll.mockImplementation(options.cookies.setAll);
    return {};
  },
}));

import { createSupabaseServerClient } from "./server";

describe("Supabase server cookie adapter", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.setCookie.mockReset();
    mocks.setAll.mockReset();
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://supabase.test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-publishable-key");
  });

  it("defers read-only Server Component cookie writes to the proxy", async () => {
    mocks.setCookie.mockImplementation(() => {
      throw new Error(
        "Cookies can only be modified in a Server Action or Route Handler.",
      );
    });
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    await createSupabaseServerClient();

    expect(() =>
      mocks.setAll([{ name: "sb-session", value: "synthetic", options: {} }]),
    ).not.toThrow();
    expect(warning).toHaveBeenCalledWith(
      "Supabase cookie refresh is deferred to the Next.js proxy.",
    );
    warning.mockRestore();
  });

  it("does not suppress unexpected cookie-write failures", async () => {
    mocks.setCookie.mockImplementation(() => {
      throw new Error("unexpected cookie failure");
    });
    await createSupabaseServerClient();

    expect(() =>
      mocks.setAll([{ name: "sb-session", value: "synthetic", options: {} }]),
    ).toThrow("unexpected cookie failure");
  });
});
