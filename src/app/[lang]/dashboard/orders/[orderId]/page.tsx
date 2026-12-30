import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CustomerWorkspacePage } from "@/components/customer-workspace/customer-workspace-page";
import { dashboardPageMetadata } from "../../dashboard-metadata";

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ lang: string; orderId: string }>;
}) {
  const { orderId } = await params;
  if (!orderId.trim()) notFound();
  return <CustomerWorkspacePage pageId="orderDetail" orderId={orderId} />;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; orderId: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  return dashboardPageMetadata(lang, "orderDetail");
}
