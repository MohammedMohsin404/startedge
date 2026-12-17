import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/seo";

export function Breadcrumbs({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(items)} />
      <nav aria-label="Breadcrumb" className="container-page pt-[28px]">
        <ol className="flex flex-wrap items-center gap-[8px] text-[14px] font-medium text-[#5e626d]">
          {items.map((item, index) => (
            <li key={item.path} className="flex items-center gap-[8px]">
              {index > 0 && <span aria-hidden="true">/</span>}
              {index === items.length - 1 ? (
                <span aria-current="page" className="text-[#121212]">
                  {item.name}
                </span>
              ) : (
                <Link href={item.path} className="hover:text-[#ff672c]">
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
