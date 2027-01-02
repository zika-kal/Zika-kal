import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/locales";
import { ZikaUiPrototype } from "@/components/ui-preview/zika-ui-prototype";
export const metadata: Metadata = { title: "ZIKA UI Prototype", description: "Interactive, non-production ZIKA page design preview.", robots: { index: false, follow: false } };
const vendorSections = new Set([
 "overview", "store", "store-profile", "customizer", "store-management", "publishing-history", "finance", "store-pages",
 "store-navigation", "store-media", "store-seo", "domain", "store-preview",
 "publishing", "history", "store-settings", "products", "add-product",
 "digital-products", "inventory", "orders", "fulfillment", "customers",
 "refunds", "promotions", "reviews", "analytics", "categories", "product-media", "earnings", "commissions",
 "expenses", "payouts", "financial-reports", "verification", "team",
 "notifications", "support", "settings",
]);
export default async function UiPreviewPage({
 params, searchParams,
}: {
 params: Promise<{lang:string}>;
 searchParams: Promise<{vendor?:string|string[];page?:string|string[]}>;
}) {
 const [{lang},{vendor,page}] = await Promise.all([params,searchParams]);
 if(!isLocale(lang)) notFound();
 const requestedVendor = Array.isArray(vendor) ? vendor[0] : vendor;
 const requestedPage = Array.isArray(page) ? page[0] : page;
 const validPages = new Set(["home","marketplace","services","freelancers","courses","ai","directory","memberships","developers","about","contact","faq","become-seller","login","register","cart","customer","vendor","freelancer-workspace","service-workspace","instructor","affiliate","developer-workspace","admin","business","account","global-settings"]);
 const initialVendorView = requestedVendor && vendorSections.has(requestedVendor) ? requestedVendor : "overview";
 const showVendor = Boolean(requestedVendor && vendorSections.has(requestedVendor));
 return <ZikaUiPrototype lang={lang} initialPage={showVendor ? "vendor" : (requestedPage && validPages.has(requestedPage) ? requestedPage as any : "home")} initialVendorView={initialVendorView}/>;
}
