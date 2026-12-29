import { describe, expect, it } from "vitest";
import { isSafeInternalPath, resolvePostAuthDestination } from "./post-auth-destination";

describe("isSafeInternalPath", () => {
  it.each([
    "/\t/evil.example", "/\n/evil.example", "/\r/evil.example",
    "/\u0000/evil.example", "//evil.example", "/\\evil.example",
    "https://evil.example", "", "evil.example",
  ])("rejects %j", (value) => expect(isSafeInternalPath(value)).toBe(false));
  it("rejects non-string input", () => {
    expect(isSafeInternalPath(undefined)).toBe(false);
    expect(isSafeInternalPath(null)).toBe(false);
    expect(isSafeInternalPath(42)).toBe(false);
  });
  it("accepts internal paths", () => {
    expect(isSafeInternalPath("/en/dashboard")).toBe(true);
    expect(isSafeInternalPath("/en/account/security?notice=weak_password")).toBe(true);
  });
});

describe("resolvePostAuthDestination", () => {
  it("accepts allowed locale sections and preserves query parameters", () => {
    expect(resolvePostAuthDestination("/en/dashboard", "en")).toBe("/en/dashboard");
    expect(resolvePostAuthDestination("/en/admin", "en")).toBe("/en/admin");
    expect(resolvePostAuthDestination("/en/account/security?notice=weak_password", "en"))
      .toBe("/en/account/security?notice=weak_password");
    expect(resolvePostAuthDestination("/en/reset-password", "en")).toBe("/en/reset-password");
  });
  it("drops fragments", () => {
    expect(resolvePostAuthDestination("/en/dashboard#frag", "en")).toBe("/en/dashboard");
  });
  it("rejects external redirects, other locales and unknown sections", () => {
    expect(resolvePostAuthDestination("//evil.example", "en")).toBeNull();
    expect(resolvePostAuthDestination("https://evil.example", "en")).toBeNull();
    expect(resolvePostAuthDestination("/am/dashboard", "en")).toBeNull();
    expect(resolvePostAuthDestination("/en/api/secret", "en")).toBeNull();
    expect(resolvePostAuthDestination("/en", "en")).toBeNull();
    expect(resolvePostAuthDestination(undefined, "en")).toBeNull();
  });
  it("rejects traversal and encoded control characters", () => {
    expect(resolvePostAuthDestination("/en/dashboard/../../evil", "en")).toBeNull();
    expect(resolvePostAuthDestination(decodeURIComponent("%2F%09%2Fevil.example"), "en")).toBeNull();
  });
});
