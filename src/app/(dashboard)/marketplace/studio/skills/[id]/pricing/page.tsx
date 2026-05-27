"use client";

import Link from "next/link";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import {
  CURRENT_AUTHOR_ID,
  PACKAGES,
  type PackageId,
  findAuthor,
  findSkill,
} from "@/data/marketplace";
import { PackageCard } from "@/components/marketplace/PackageCard";
import { TokenTierLadder } from "@/components/marketplace/TokenTierLadder";
import { PayoutBreakdown } from "@/components/marketplace/PayoutBreakdown";

const TABS = ["Review", "Sources", "Pricing", "Access"];

export default function SkillPricingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const skill = findSkill(id);
  const author = findAuthor(CURRENT_AUTHOR_ID)!;
  const [pkg, setPkg] = useState<PackageId>(
    skill?.pricing.package ?? "standard",
  );

  const pkgInfo = PACKAGES.find((p) => p.id === pkg)!;

  if (!skill) return notFound();

  return (
    <div className="mx-auto h-full max-w-[1200px] overflow-y-auto px-10 py-10">
      <Link
        href="/marketplace/studio/skills"
        className="text-[12px] text-ink-3 hover:text-ink"
      >
        ← Skills
      </Link>

      <h1 className="mt-3 text-[28px] font-medium tracking-tight text-ink">
        {skill.name}
      </h1>

      <nav className="mt-4 flex items-center gap-1 border-b border-line">
        {TABS.map((t) => {
          const href =
            t.toLowerCase() === "review"
              ? `/marketplace/studio/skills/${skill.id}`
              : `/marketplace/studio/skills/${skill.id}/${t.toLowerCase()}`;
          const active = t === "Pricing";
          return (
            <Link
              key={t}
              href={href}
              className={`-mb-px border-b-2 px-3 py-2 text-[12px] ${
                active
                  ? "border-accent text-ink"
                  : "border-transparent text-ink-3 hover:text-ink"
              }`}
            >
              {t}
            </Link>
          );
        })}
      </nav>

      <section className="mt-8">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Choose a pricing package
        </h2>
        <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-3">
          {PACKAGES.map((p) => (
            <PackageCard
              key={p.id}
              id={p.id}
              name={p.name}
              tagline={p.tagline}
              basePrice={p.basePrice}
              selected={p.id === pkg}
              onSelect={setPkg}
            />
          ))}
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Token tier ladder
        </h2>
        <p className="mt-2 text-[12px] text-ink-2">
          Every package includes 10M tokens / month. Brands can upgrade to 25M
          or 50M. Pricing scales per package below.
        </p>
        <div className="mt-3">
          <TokenTierLadder selectedPackage={pkg} />
        </div>
      </section>

      <section className="mt-8">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Payout — projection at {pkgInfo.name} base
        </h2>
        <p className="mt-2 text-[12px] text-ink-2">
          Per single active subscription at the base 10M tier. Real earnings
          depend on subscriptions and upgrades.
        </p>
        <div className="mt-3">
          <PayoutBreakdown
            gross={pkgInfo.basePrice}
            split={author.payoutSplit}
          />
        </div>
      </section>

      <section className="mt-8 flex items-center justify-between border-t border-line pt-4">
        <p className="max-w-[520px] text-[12px] text-ink-3">
          Once this skill has active subscribers, price changes require a
          60-day notice. Existing subscribers are grandfathered until next
          renewal.
        </p>
        <div className="flex items-center gap-2">
          <button className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
            Cancel
          </button>
          <button className="border border-accent bg-accent px-4 py-2 text-[13px] text-white hover:bg-accent-soft">
            Save pricing
          </button>
        </div>
      </section>
    </div>
  );
}
