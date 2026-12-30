import Link from "next/link";
import { IconChevronRight } from "@/components/ui/Icons";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <div key={`${item.label}-${idx}`} className="flex items-center gap-1.5">
            {idx > 0 && <IconChevronRight className="h-3.5 w-3.5 text-[#3B4D7A]" />}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="font-medium text-[#F1F4F9]/65 transition-colors hover:text-[#0EA5E9]"
              >
                {item.label}
              </Link>
            ) : (
              <span className="font-semibold text-[#0EA5E9]">{item.label}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
