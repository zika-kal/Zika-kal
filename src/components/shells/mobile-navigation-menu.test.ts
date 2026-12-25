import { describe, expect, it } from "vitest";
import { closeMobileMenuOnLinkClick } from "./mobile-navigation-menu";

describe("closeMobileMenuOnLinkClick", () => {
  it("closes the menu when a link or its descendant is clicked", () => {
    const menu = { open: true };
    const target = Object.assign(new EventTarget(), {
      closest: (selector: string) => (selector === "a[href]" ? {} : null),
    });

    closeMobileMenuOnLinkClick(menu, target);

    expect(menu.open).toBe(false);
  });

  it("leaves the menu open when the click is not on a link", () => {
    const menu = { open: true };
    const target = Object.assign(new EventTarget(), {
      closest: () => null,
    });

    closeMobileMenuOnLinkClick(menu, target);

    expect(menu.open).toBe(true);
  });
});
