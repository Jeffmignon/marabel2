"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/marketplace", label: "Browse" },
  { href: "/marketplace/subscriptions", label: "My subscriptions" },
  { href: "/marketplace/studio", label: "Author Studio" },
];

export function MarketplaceNav() {
  const pathname = usePathname();
  return (
    <nav className="flex items-center gap-1">
      {NAV.map((item) => {
        const active =
          item.href === "/marketplace"
            ? pathname === "/marketplace"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`px-3 py-1.5 text-[13px] transition-colors ${
              active
                ? "bg-veil text-ink"
                : "text-ink-2 hover:bg-veil hover:text-ink"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
