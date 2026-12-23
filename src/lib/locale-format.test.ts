import { describe, expect, it } from "vitest";
import {
  formatLocaleCurrency,
  formatLocaleDate,
  formatLocaleNumber,
  formatLocaleTime,
} from "./locale-format";

describe("locale formatting", () => {
  const date = new Date("2026-01-02T12:30:00Z");

  it("formats dates and times for English and Amharic", () => {
    expect(formatLocaleDate("en", date)).toContain("2026");
    expect(formatLocaleDate("am", date)).toContain("2026");
    expect(formatLocaleTime("en", date)).toContain(":");
    expect(formatLocaleTime("am", date)).toContain(":");
  });

  it("formats numbers and currency for English and Amharic", () => {
    expect(formatLocaleNumber("en", 1234.5)).toContain("1,234");
    expect(formatLocaleNumber("am", 1234.5)).toContain("1,234");
    expect(formatLocaleCurrency("en", 1234.5)).toContain("$");
    expect(formatLocaleCurrency("am", 1234.5)).toContain("1,234");
  });
});
