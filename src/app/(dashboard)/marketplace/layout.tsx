"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { MarketplaceNav } from "@/components/marketplace/MarketplaceNav";

export default function MarketplaceLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full flex-col bg-paper">
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-line bg-paper px-5">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 text-ink">
            <span className="text-[15px] font-medium tracking-tight">
              marabel<span className="text-ink-3">.</span>
            </span>
          </Link>
          <span className="hidden text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2 md:inline">
            Authors Marketplace
          </span>
        </div>
        <MarketplaceNav />
        <div className="flex items-center gap-3 text-[13px] text-ink-2">
          <Link
            href="/settings"
            className="rounded px-2 py-1 hover:bg-veil hover:text-ink"
          >
            Settings
          </Link>
          <div
            aria-label="Account"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[11px] font-medium text-white"
          >
            J
          </div>
        </div>
      </header>
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
