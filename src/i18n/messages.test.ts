import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import am from "../../messages/am.json";

describe("EN/AM message parity", () => {
  it("has matching top-level namespaces", () => {
    expect(Object.keys(am).sort()).toEqual(Object.keys(en).sort());
  });

  it("has matching UI primitive labels", () => {
    expect(Object.keys(am.UI.pagination).sort()).toEqual(
      Object.keys(en.UI.pagination).sort(),
    );
    expect(Object.keys(am.UI.breadcrumb).sort()).toEqual(
      Object.keys(en.UI.breadcrumb).sort(),
    );
  });
});
