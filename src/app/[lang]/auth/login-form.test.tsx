import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LoginForm } from "./login-form";

const mocks = vi.hoisted(() => ({
  actionState: {
    code: "idle" as string,
    email: undefined as string | undefined,
    field: undefined as string | undefined,
  },
  resendState: { code: "idle" as string },
  useActionStateCalls: 0,
}));

vi.mock("react", async (importOriginal) => {
  const actual = await importOriginal<typeof import("react")>();
  return {
    ...actual,
    useActionState: () => {
    const isResend = mocks.useActionStateCalls++ % 2 === 0;
    return [isResend ? mocks.resendState : mocks.actionState, vi.fn(), false];
  },
  };
});

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/app/actions/auth", () => ({
  signIn: async () => ({ code: "idle" }),
  signUp: async () => ({ code: "idle" }),
  resendConfirmation: async () => ({ code: "idle" }),
}));

vi.mock("@/i18n/navigation", () => ({
  Link: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

describe("authentication form structure", () => {
  beforeEach(() => {
    mocks.actionState.code = "idle";
    mocks.actionState.email = undefined;
    mocks.actionState.field = undefined;
    mocks.resendState.code = "idle";
    mocks.useActionStateCalls = 0;
  });

  it("renders a labeled login form with localized recovery and registration links", () => {
    const markup = renderToStaticMarkup(
      <LoginForm locale="en" mode="login" next="/en/dashboard" />,
    );

    expect(markup).toContain('for="login-email"');
    expect(markup).toContain('name="email"');
    expect(markup).toContain('name="password"');
    expect(markup).toContain('aria-label="showPassword"');
    expect(markup).toContain('href="/forgot-password"');
    expect(markup).toContain('href="/register"');
    expect(markup).toContain('name="next" value="/en/dashboard"');
  });

  it("renders independent accessible password controls and an associated confirmation field", () => {
    const markup = renderToStaticMarkup(
      <LoginForm locale="am" mode="register" />,
    );

    expect(markup).toContain('for="register-password"');
    expect(markup).toContain('for="register-confirm-password"');
    expect(markup).toContain('name="full_name"');
    expect(markup).toContain('name="confirmPassword"');
    expect(markup).toContain('aria-controls="register-password"');
    expect(markup).toContain('aria-controls="register-confirm-password"');
    expect(markup.match(/aria-label="showPassword"/g)).toHaveLength(2);
    expect(markup).toContain('href="/login"');
    expect(markup).toContain('type="password"');
    expect(markup).not.toContain("passwordPolicyHint");
    expect(markup).not.toContain('minlength="8"');
    expect(markup).not.toContain('maxlength="72"');
  });

  it("preserves email and provides accessible generic feedback after a failed login", () => {
    mocks.actionState.code = "invalid_credentials";
    mocks.actionState.email = "person@example.com";

    const markup = renderToStaticMarkup(
      <LoginForm locale="en" mode="login" />,
    );

    expect(markup).toContain('name="email"');
    expect(markup).toContain('value="person@example.com"');
    expect(markup).toContain('role="alert"');
    expect(markup).toContain('aria-live="assertive"');
    expect(markup.match(/role="alert"/g)).toHaveLength(1);
    expect(markup).toContain("invalidCredentials");
    expect(markup).not.toContain('value="synthetic-test-password"');
  });

  it("offers a resend action when the email is not confirmed", () => {
    mocks.actionState.code = "email_not_confirmed";
    mocks.actionState.email = "person@example.com";
    const markup = renderToStaticMarkup(<LoginForm locale="en" mode="login" />);
    expect(markup).toContain("resendConfirmation");
    expect(markup).toContain("emailNotConfirmed");
  });

  it("announces provider email verification as a status, not an error", () => {
    mocks.actionState.code = "provider_email_needs_verification";
    const markup = renderToStaticMarkup(<LoginForm locale="en" mode="login" />);
    expect(markup).toContain("providerEmailNeedsVerification");
    expect(markup).toContain('role="status"');
    expect(markup).not.toContain('role="alert"');
    expect(markup).not.toContain("resendConfirmation");
  });

  it("renders confirmation guidance after successful registration", () => {
    mocks.actionState.code = "check_email";
    mocks.actionState.email = "person@example.com";

    const markup = renderToStaticMarkup(
      <LoginForm locale="am" mode="register" />,
    );

    expect(markup).toContain('value="person@example.com"');
    expect(markup).toContain('role="status"');
    expect(markup).toContain("checkEmail");
    expect(markup).not.toContain('role="alert"');
  });

  it("announces a password mismatch only beside the confirmation field", () => {
    mocks.actionState.code = "password_mismatch";
    mocks.actionState.field = "confirmPassword";

    const markup = renderToStaticMarkup(
      <LoginForm locale="en" mode="register" />,
    );

    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain(
      'aria-describedby="register-confirm-password-error"',
    );
    expect(markup.match(/role="alert"/g)).toHaveLength(1);
  });

  it("associates field-level validation feedback with the invalid email", () => {
    mocks.actionState.code = "invalid_email";
    mocks.actionState.email = "not-an-email";
    mocks.actionState.field = "email";

    const markup = renderToStaticMarkup(
      <LoginForm locale="en" mode="login" />,
    );

    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain('aria-describedby="login-email-error"');
    expect(markup).toContain('id="login-email-error"');
    expect(markup.match(/role="alert"/g)).toHaveLength(1);
  });

  it("associates provider password-strength feedback with the password field", () => {
    mocks.actionState.code = "weak_password";
    mocks.actionState.field = "password";

    const markup = renderToStaticMarkup(
      <LoginForm locale="en" mode="register" />,
    );

    expect(markup).toContain(
      'aria-describedby="register-password-error"',
    );
    expect(markup).toContain('id="register-password-error"');
    expect(markup).toContain('aria-invalid="true"');
    expect(markup).toContain("weakPassword");
  });

  it("renders live password strength and requirements only in registration mode", () => {
    const registerMarkup = renderToStaticMarkup(
      <LoginForm locale="en" mode="register" />,
    );
    const loginMarkup = renderToStaticMarkup(
      <LoginForm locale="en" mode="login" />,
    );

    expect(registerMarkup).toContain("passwordStrength");
    expect(registerMarkup).toContain("requirementMinLength");
    expect(registerMarkup).toContain("requirementLowercase");
    expect(registerMarkup).toContain("requirementUppercase");
    expect(registerMarkup).toContain("requirementNumber");
    expect(registerMarkup).toContain("requirementSpecial");
    expect(loginMarkup).not.toContain("passwordStrength");
  });
});
