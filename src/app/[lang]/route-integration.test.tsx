import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminPage from "./admin/page";
import DashboardPage, {
  generateMetadata as dashboardMetadata,
} from "./dashboard/page";
import HomePage, {
  generateMetadata as homeMetadata,
} from "./page";
import PublicPage, {
  generateMetadata as publicPageMetadata,
  generateStaticParams as publicPageStaticParams,
} from "./[...slug]/page";
import {
  generateMetadata as adminMetadata,
} from "./admin/page";

const mocks = vi.hoisted(() => ({
  resolveWorkspaceAccess: vi.fn(),
  requireLivePermissions: vi.fn(),
}));

vi.mock("next-intl/server", () => ({
  getTranslations: async () => (key: string) => key,
}));

vi.mock("next/navigation", () => ({
  notFound: () => {
    throw new Error("notFound");
  },
}));

vi.mock("@/components/shells/public-shell", () => ({
  PublicShell: "public-shell",
}));

vi.mock("@/components/public/public-page-renderer", () => ({
  PublicPageRenderer: "public-page-renderer",
}));

vi.mock("@/components/shells/workspace-shell", () => ({
  DashboardShell: "dashboard-shell",
  AdminShell: "admin-shell",
}));

vi.mock("@/components/ui/ui-state", () => ({
  BlockedState: "blocked-state",
  PermissionDeniedState: "permission-denied-state",
}));

vi.mock("@/modules/identity/authorization.server", () => ({
  resolveWorkspaceAccess: mocks.resolveWorkspaceAccess,
  requireLivePermissions: mocks.requireLivePermissions,
}));

beforeEach(() => {
  mocks.requireLivePermissions.mockResolvedValue({ allowed: true });
  mocks.resolveWorkspaceAccess.mockImplementation(async (workspace: string) => ({
    allowed: true,
    context: {
      userId: "test-user",
      accountActive: true,
      roles: workspace === "admin"
        ? [{ role: "admin", active: true }]
        : [{ role: "customer", active: true }],
      permissions: [],
    },
  }));
});

type RouteElement = {
  type: string;
  props: {
    children: RouteElement | RouteElement[];
    [key: string]: unknown;
  };
};

function getSection(element: RouteElement) {
  const section = Array.isArray(element.props.children)
    ? element.props.children[0]
    : element.props.children;
  if (!section || Array.isArray(section)) {
    throw new Error("Expected route section.");
  }
  return section;
}

describe("STEP D route integration", () => {
  it("renders all homepage sections through the registered renderer", async () => {
    const element = (await HomePage({
      params: Promise.resolve({ lang: "am" }),
    })) as unknown as RouteElement;

    expect(element.type).toBe("public-page-renderer");
    expect(element.props.lang).toBe("am");
    expect(
      (element.props.resolvedPage as { sections: { id: string }[] }).sections.map(
        (section) => section.id,
      ),
    ).toEqual([
      "home-hero",
      "home-explore",
      "home-creator-paths",
      "home-availability",
      "home-trust",
      "home-final-cta",
    ]);
  });

  it("uses public page metadata from the registered config", async () => {
    const metadata = await homeMetadata({
      params: Promise.resolve({ lang: "en" }),
    });

    expect(metadata.title).toBe("title");
    expect(metadata.description).toBe("description");
    expect(metadata.robots).toEqual({
      index: true,
      follow: true,
    });
  });

  it("resolves localized public routes from the explicit page catalog", async () => {
    const element = (await PublicPage({
      params: Promise.resolve({ lang: "en", slug: ["products"] }),
    })) as unknown as RouteElement;

    expect(element.type).toBe("public-page-renderer");
    expect(element.props.lang).toBe("en");
    expect(
      (element.props.resolvedPage as { config: { id: string } }).config.id,
    ).toBe("public.products");
  });

  it("returns not found for unregistered public routes", async () => {
    await expect(
      PublicPage({
        params: Promise.resolve({ lang: "am", slug: ["not-a-page"] }),
      }),
    ).rejects.toThrow("notFound");
  });

  it("generates localized public page metadata and static slugs", async () => {
    const metadata = await publicPageMetadata({
      params: Promise.resolve({ lang: "en", slug: ["marketplace"] }),
    });

    expect(metadata.title).toBe("marketplace.title");
    expect(metadata.description).toBe("marketplace.description");
    expect(metadata.robots).toEqual({
      index: false,
      follow: false,
    });
    expect(publicPageStaticParams()).toContainEqual({
      slug: ["legal", "terms"],
    });
  });

  it("renders dashboard route from the registered resolved config", async () => {
    const element = (await DashboardPage({
      params: Promise.resolve({ lang: "en" }),
    })) as unknown as RouteElement;
    const section = getSection(element);

    expect(element.type).toBe("dashboard-shell");
    expect(section.props["data-page-layout"]).toBe("workspace");
    expect(section.props["data-page-density"]).toBe("compact");
    expect(section.props["data-section-density"]).toBe("compact");
    expect(section.props["data-component-variant"]).toBe("blocked");
    expect(section.props.className).toContain("w-full");
    expect(section.props.className).toContain("max-sm:p-6");
  });

  it("renders admin route from the registered resolved config", async () => {
    const element = (await AdminPage({
      params: Promise.resolve({ lang: "am" }),
    })) as unknown as RouteElement;
    const section = getSection(element);

    expect(element.type).toBe("admin-shell");
    expect(section.props["data-page-layout"]).toBe("workspace");
    expect(section.props["data-page-density"]).toBe("compact");
    expect(section.props["data-section-density"]).toBe("compact");
    expect(section.props["data-component-variant"]).toBe("blocked");
    expect(section.props.className).toContain("w-full");
    expect(section.props.className).toContain("max-sm:p-6");
  });

  it("denies direct dashboard and admin access without authorized identity", async () => {
    mocks.resolveWorkspaceAccess.mockResolvedValue({
      allowed: false,
      reason: "workspace_not_authorized",
    });

    await expect(DashboardPage({
      params: Promise.resolve({ lang: "en" }),
    })).resolves.toMatchObject({ type: "permission-denied-state" });
    await expect(AdminPage({
      params: Promise.resolve({ lang: "en" }),
    })).resolves.toMatchObject({ type: "permission-denied-state" });
  });

  it("denies dashboard and admin routes when their live permission check fails", async () => {
    mocks.requireLivePermissions.mockResolvedValue({
      allowed: false,
      reason: "workspace_not_authorized",
    });

    await expect(DashboardPage({
      params: Promise.resolve({ lang: "en" }),
    })).resolves.toMatchObject({ type: "permission-denied-state" });
    await expect(AdminPage({
      params: Promise.resolve({ lang: "en" }),
    })).resolves.toMatchObject({ type: "permission-denied-state" });

    expect(mocks.requireLivePermissions).toHaveBeenNthCalledWith(
      1,
      ["profiles.read_self"],
      expect.anything(),
    );
    expect(mocks.requireLivePermissions).toHaveBeenNthCalledWith(
      2,
      ["admin.analytics.read"],
      expect.anything(),
    );
  });

  it("marks private dashboard and admin metadata as noindex", () => {
    expect(dashboardMetadata().robots).toEqual({
      index: false,
      follow: false,
    });
    expect(adminMetadata().robots).toEqual({
      index: false,
      follow: false,
    });
  });
});
