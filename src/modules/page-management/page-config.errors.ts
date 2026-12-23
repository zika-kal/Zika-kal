export type PageConfigErrorCode =
  | "INVALID_CONFIG"
  | "INVALID_OPTIONS"
  | "INVALID_REGISTRY_REFERENCE"
  | "MISSING_CONFIG"
  | "TENANT_MISMATCH";

export class PageConfigError extends Error {
  readonly code: PageConfigErrorCode;

  constructor(code: PageConfigErrorCode, message: string) {
    super(message);
    this.name = "PageConfigError";
    this.code = code;
  }
}

export function formatPageConfigError(error: unknown): string {
  if (error instanceof PageConfigError) {
    return `${error.code}: ${error.message}`;
  }

  if (
    error &&
    typeof error === "object" &&
    "issues" in error &&
    Array.isArray(error.issues)
  ) {
    return error.issues
      .map((issue) => {
        if (
          issue &&
          typeof issue === "object" &&
          "message" in issue &&
          typeof issue.message === "string"
        ) {
          return issue.message;
        }
        return "Invalid page configuration.";
      })
      .join("; ");
  }

  return error instanceof Error ? error.message : "Invalid page configuration.";
}
