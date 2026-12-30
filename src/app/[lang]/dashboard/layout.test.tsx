import { beforeEach, describe, expect, it, vi } from "vitest";
import DashboardLayout from "./layout";

const mocks = vi.hoisted(() => ({
  resolveWorkspaceAccess: vi.fn(),
  requireLivePermissions: vi.fn(),
}));

vi.mock("@/modules/identity/authorization.server", () => ({
  resolveWorkspaceAccess: mocks.resolveWorkspaceAccess,
  requireLivePermissions: mocks.requireLivePermissions,
}));

vi.mock("@/modules/identity/identity.server", () => ({
  supabaseIdentityProvider: {},
}));

vi.mock("@/components/shells/workspace-shell", () => ({
  DashboardShell: "dashboard-shell",
}));

vi.mock("@/components/ui/ui-state", () => ({
  PermissionDeniedState: "permission-denied-state",
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("notFound");
  },
}));

beforeEach(() => {
  mocks.resolveWorkspaceAccess.mockResolvedValue({
    allowed: true,
    context: {
      userId: "test-user",
      accountActive: true,
      roles: [{ role: "customer", active: true }],
      permissions: [],
    },
  });
  mocks.requireLivePermissions.mockResolvedValue({ allowed: true });
});

describe("dashboard layout authorization", () => {
  it("renders nested dashboard routes only after workspace and live permission checks", async () => {
    const result = await DashboardLayout({
      params: Promise.resolve({ lang: "en" }),
      children: "protected content",
    });

    expect(result.type).toBe("dashboard-shell");
    expect(mocks.resolveWorkspaceAccess).toHaveBeenCalledWith(
      "customer",
      expect.anything(),
    );
    expect(mocks.requireLivePermissions).toHaveBeenCalledWith(
      ["profiles.read_self"],
      expect.anything(),
    );
  });

  it("denies nested dashboard routes when either authorization check fails", async () => {
    mocks.resolveWorkspaceAccess.mockResolvedValue({
      allowed: false,
      reason: "workspace_not_authorized",
    });
    await expect(DashboardLayout({
      params: Promise.resolve({ lang: "en" }),
      children: "protected content",
    })).resolves.toMatchObject({ type: "permission-denied-state" });
    expect(mocks.requireLivePermissions).not.toHaveBeenCalled();

    mocks.resolveWorkspaceAccess.mockResolvedValue({
      allowed: true,
      context: {
        userId: "test-user",
        accountActive: true,
        roles: [{ role: "customer", active: true }],
        permissions: [],
      },
    });
    mocks.requireLivePermissions.mockResolvedValue({
      allowed: false,
      reason: "workspace_not_authorized",
    });

    await expect(DashboardLayout({
      params: Promise.resolve({ lang: "en" }),
      children: "protected content",
    })).resolves.toMatchObject({ type: "permission-denied-state" });
  });
});
