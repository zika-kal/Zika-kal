import { describe, expect, it } from "vitest";
import en from "../../messages/en.json";
import am from "../../messages/am.json";
import { AUTH_ERROR_MESSAGE_KEYS } from "@/modules/identity/auth-errors";

function getMessagePaths(value: unknown, prefix = ""): string[] {
  if (typeof value !== "object" || value === null) {
    return [prefix];
  }

  return Object.entries(value).flatMap(([key, child]) =>
    getMessagePaths(child, prefix ? `${prefix}.${key}` : key),
  );
}

describe("EN/AM message parity", () => {
  it("has matching top-level namespaces", () => {
    expect(Object.keys(am).sort()).toEqual(Object.keys(en).sort());
  });

  it("has matching nested translation keys", () => {
    expect(getMessagePaths(am).sort()).toEqual(getMessagePaths(en).sort());
  });

  it("has matching UI primitive labels", () => {
    expect(Object.keys(am.UI.pagination).sort()).toEqual(
      Object.keys(en.UI.pagination).sort(),
    );
    expect(Object.keys(am.UI.breadcrumb).sort()).toEqual(
      Object.keys(en.UI.breadcrumb).sort(),
    );
  });

  it("provides complete error feedback messages in both locales", () => {
    expect(en.UIStates.error).toMatchObject({
      title: expect.any(String),
      description: expect.any(String),
      retry: expect.any(String),
    });
    expect(am.UIStates.error).toMatchObject({
      title: expect.any(String),
      description: expect.any(String),
      retry: expect.any(String),
    });
  });

  it("provides localized labels and password validation feedback for auth forms", () => {
    for (const messages of [en, am]) {
      expect(messages.Auth.authKicker).toBeTruthy();
      expect(messages.Auth.loginDescription).toBeTruthy();
      expect(messages.Auth.registerDescription).toBeTruthy();
      expect(messages.Auth.confirmPassword).toBeTruthy();
      expect(messages.Auth.passwordMismatch).toBeTruthy();
      expect(messages.Auth.showPassword).toBeTruthy();
      expect(messages.Auth.hidePassword).toBeTruthy();
      expect(messages.Auth.workspaceUnavailable).toBeTruthy();
    }
  });

  it("provides every centralized authentication message in both locales", () => {
    for (const key of Object.values(AUTH_ERROR_MESSAGE_KEYS)) {
      expect(en.Auth).toHaveProperty(key);
      expect(am.Auth).toHaveProperty(key);
      expect(en.Auth[key]).toBeTruthy();
      expect(am.Auth[key]).toBeTruthy();
    }
  });

  it("provides the requested localized public auth navigation labels", () => {
    expect(en.Shell.login).toBe("Login");
    expect(en.Shell.createAccount).toBe("Create Account");
    expect(am.Shell.login).toBe("ግባ");
    expect(am.Shell.createAccount).toBe("መለያ ፍጠር");
  });
});
