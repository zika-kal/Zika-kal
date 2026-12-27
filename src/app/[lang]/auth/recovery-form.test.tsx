import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RecoveryForm } from "./recovery-form";

const mocks = vi.hoisted(() => ({
  actionState: {
    code: "idle" as string,
    email: undefined as string | undefined,
    field: undefined as string | undefined,
  },
  pending: false,
}));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    useActionState: () => [mocks.actionState, vi.fn(), mocks.pending],
  };
});

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/app/actions/auth", () => ({
  requestPasswordReset: async () => ({ code: "idle" }),
  updatePassword: async () => ({ code: "idle" }),
}));

describe("password recovery form", () => {
  beforeEach(() => {
    mocks.actionState.code = "idle";
    mocks.actionState.email = undefined;
    mocks.actionState.field = undefined;
    mocks.pending = false;
  });

  it("preserves the email and announces temporary failures once", () => {
    mocks.actionState.code = "temporary_failure";
    mocks.actionState.email = "person@example.com";
    mocks.pending = true;

    const markup = renderToStaticMarkup(<RecoveryForm locale="en" />);

    expect(markup).toContain('value="person@example.com"');
    expect(markup).toContain("temporaryFailure");
    expect(markup.match(/role="alert"/g)).toHaveLength(1);
    expect(markup).toContain('aria-busy="true"');
    expect(markup).toContain("disabled");
  });

  it("associates invalid email feedback with its field", () => {
    mocks.actionState.code = "invalid";
    mocks.actionState.email = "not-an-email";
    mocks.actionState.field = "email";

    const markup = renderToStaticMarkup(<RecoveryForm locale="en" />);

    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain('aria-describedby="email-error"');
    expect(markup).toContain('id="email-error"');
    expect(markup.match(/role="alert"/g)).toHaveLength(1);
  });

  it("uses a status announcement for generic recovery confirmation", () => {
    mocks.actionState.code = "password_reset";
    mocks.actionState.email = "person@example.com";

    const markup = renderToStaticMarkup(<RecoveryForm locale="am" />);

    expect(markup).toContain('value="person@example.com"');
    expect(markup).toContain('role="status"');
    expect(markup).toContain("passwordReset");
    expect(markup).not.toContain('role="alert"');
  });
});
