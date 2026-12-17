import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

/**
 * Schema-only breadcrumbs (user correction 2026-12-18): no visible
 * breadcrumb UI on any page — this renders ONLY the BreadcrumbList
 * JSON-LD for search engines. Export signature unchanged so existing
 * page imports keep working.
 */
export function Breadcrumbs({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return <JsonLd data={breadcrumbJsonLd(items)} />;
}
