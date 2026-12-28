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
    mocks.actionState.code = "invalid_email";
    mocks.actionState.email = "not-an-email";
    mocks.actionState.field = "email";

    const markup = renderToStaticMarkup(<RecoveryForm locale="en" />);

    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain('aria-describedby="recovery-email-error"');
    expect(markup).toContain('id="recovery-email-error"');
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

  it("renders and associates both fields required for a password update", () => {
    const markup = renderToStaticMarkup(
      <RecoveryForm locale="en" reset />,
    );

    expect(markup).toContain('name="password"');
    expect(markup).toContain('name="confirmPassword"');
    expect(markup).not.toContain("reset-password-hint");
    expect(markup).not.toContain('minlength="8"');
    expect(markup).not.toContain('maxlength="72"');
  });

  it("associates provider weak-password feedback with the reset password field", () => {
    mocks.actionState.code = "weak_password";
    mocks.actionState.field = "password";

    const markup = renderToStaticMarkup(
      <RecoveryForm locale="am" reset />,
    );

    expect(markup).toContain('aria-describedby="reset-password-error"');
    expect(markup).toContain('id="reset-password-error"');
    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain("weakPassword");
  });

  it("shows password-update success only from the Server Action result", () => {
    mocks.actionState.code = "password_updated";

    const markup = renderToStaticMarkup(
      <RecoveryForm locale="en" reset />,
    );

    expect(markup).toContain('role="status"');
    expect(markup).toContain("passwordUpdated");
    expect(markup).not.toContain('role="alert"');
  });
});
