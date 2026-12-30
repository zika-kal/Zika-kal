import type { Metadata } from "next";
import { CustomerWorkspacePage } from "@/components/customer-workspace/customer-workspace-page";
import { dashboardPageMetadata } from "../dashboard-metadata";

export default function SettingsPage() {
  return <CustomerWorkspacePage pageId="settings" />;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return dashboardPageMetadata(lang, "settings");
}
