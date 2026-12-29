import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  useActionState: vi.fn(),
}));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    useActionState: mocks.useActionState,
  };
});

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/app/actions/auth", () => ({
  signOut: vi.fn(),
  signOutAllDevices: vi.fn(),
}));

import {
  signOut,
  signOutAllDevices,
} from "@/app/actions/auth";
import { SignOutForm } from "./sign-out-form";

describe("account sign-out controls", () => {
  beforeEach(() => {
    mocks.useActionState.mockReturnValue([
      { code: "idle" },
      vi.fn(),
      false,
    ]);
  });

  it("provides separate local and all-device sign-out actions", () => {
    const markup = renderToStaticMarkup(
      <>
        <SignOutForm locale="en" scope="local" />
        <SignOutForm locale="en" scope="global" />
      </>,
    );

    expect(markup).toContain(">signOut</button>");
    expect(markup).toContain(">signOutAllDevices</button>");
    expect(mocks.useActionState).toHaveBeenNthCalledWith(
      1,
      signOut,
      { code: "idle" },
    );
    expect(mocks.useActionState).toHaveBeenNthCalledWith(
      2,
      signOutAllDevices,
      { code: "idle" },
    );
  });
});
