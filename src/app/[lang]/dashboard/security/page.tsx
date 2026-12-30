import type { Metadata } from "next";
import { CustomerWorkspacePage } from "@/components/customer-workspace/customer-workspace-page";
import { dashboardPageMetadata } from "../dashboard-metadata";

export default function SecurityPage() {
  return <CustomerWorkspacePage pageId="security" />;
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return dashboardPageMetadata(lang, "security");
}
