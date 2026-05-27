"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const SECTIONS = [
  { href: "/marketplace/studio", label: "Overview", exact: true },
  { href: "/marketplace/studio/skills", label: "Skills" },
  { href: "/marketplace/studio/brands", label: "Brands" },
  { href: "/marketplace/studio/revenue", label: "Revenue" },
  { href: "/marketplace/studio/inbox", label: "Inbox" },
  { href: "/marketplace/studio/profile", label: "Profile" },
];

export function StudioRail() {
  const pathname = usePathname();
  return (
    <aside className="flex h-full w-[220px] shrink-0 flex-col border-r border-line bg-chrome">
      <div className="border-b border-line px-5 py-4">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2">
          Author Studio
        </div>
        <div className="mt-1 text-[14px] font-medium text-ink">
          Martha Stewart
        </div>
      </div>
      <nav className="flex flex-col py-2">
        {SECTIONS.map((s) => {
          const active = s.exact
            ? pathname === s.href
            : pathname.startsWith(s.href);
          return (
            <Link
              key={s.href}
              href={s.href}
              className={`mx-2 my-px px-3 py-1.5 text-[13px] transition-colors ${
                active
                  ? "bg-paper text-ink shadow-[inset_2px_0_0_var(--color-accent)]"
                  : "text-ink-2 hover:bg-paper hover:text-ink"
              }`}
            >
              {s.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto border-t border-line p-4 text-[11px] text-ink-3">
        Marabel commission: 20%
      </div>
    </aside>
  );
}
