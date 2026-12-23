import { describe, expect, it } from "vitest";
import { getMessageFallback } from "./request";

describe("localized message fallback", () => {
  it("returns a namespaced fallback key", () => {
    expect(
      getMessageFallback({
        namespace: "Shell",
        key: "missing",
      }),
    ).toBe("Shell.missing");
  });

  it("returns an unnamespaced fallback key", () => {
    expect(getMessageFallback({ key: "missing" })).toBe("missing");
  });
});
