export type RegistrationFormDataResult =
  | { ok: true; formData: FormData }
  | { ok: false; reason: "password_mismatch" };

export function prepareRegistrationFormData(
  submittedData: FormData,
): RegistrationFormDataResult {
  const password = submittedData.get("password");
  const confirmPassword = submittedData.get("confirmPassword");

  if (password !== confirmPassword) {
    return { ok: false, reason: "password_mismatch" };
  }

  const authFormData = new FormData();
  for (const fieldName of [
    "email",
    "full_name",
    "password",
    "confirmPassword",
    "locale",
    "next",
  ] as const) {
    const value = submittedData.get(fieldName);
    if (typeof value === "string") {
      authFormData.set(fieldName, value);
    }
  }

  return { ok: true, formData: authFormData };
}
