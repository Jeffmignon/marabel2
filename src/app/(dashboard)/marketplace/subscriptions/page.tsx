"use client";

import Link from "next/link";
import {
  CURRENT_BRAND_ID,
  SUBSCRIPTIONS,
  findSkill,
  findAuthor,
  formatUSD,
} from "@/data/marketplace";
import { StatusPill } from "@/components/marketplace/StatusPill";
import { UtilizationBar } from "@/components/marketplace/UtilizationBar";

const statusTone: Record<string, "neutral" | "amber" | "emerald" | "rose"> = {
  active: "emerald",
  pending: "amber",
  paused: "neutral",
  refused: "rose",
  canceled: "neutral",
};

export default function SubscriptionsPage() {
  const subs = SUBSCRIPTIONS.filter((s) => s.brandId === CURRENT_BRAND_ID);

  return (
    <div className="mx-auto h-full max-w-[1280px] overflow-y-auto px-8 py-12">
      <header className="mb-10">
        <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
          Active subscriptions
        </div>
        <h1 className="mt-3 text-[32px] font-medium leading-[1.1] tracking-tight text-ink">
          Expertise skills your team is using
        </h1>
        <p className="mt-3 max-w-[640px] text-[14px] leading-[1.6] text-ink-2">
          Manage tiers, monitor token usage, and see the source-grounded
          expertise informing your editorial work.
        </p>
      </header>

      {subs.length === 0 ? (
        <div className="border border-line bg-paper p-12 text-center">
          <p className="text-[14px] text-ink-2">
            No subscriptions yet.{" "}
            <Link href="/marketplace" className="text-accent underline">
              Browse the marketplace
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="border border-line bg-paper">
          <div className="grid grid-cols-[1.4fr_1fr_0.6fr_1.2fr_0.8fr_0.6fr_0.4fr] gap-3 border-b border-line bg-chrome px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            <div>Skill</div>
            <div>Author</div>
            <div>Plan</div>
            <div>Usage</div>
            <div className="text-right">MTD spend</div>
            <div>Status</div>
            <div />
          </div>
          {subs.map((s) => {
            const skill = findSkill(s.skillId);
            const author = skill ? findAuthor(skill.authorId) : null;
            if (!skill || !author) return null;
            return (
              <div
                key={s.id}
                className="grid grid-cols-[1.4fr_1fr_0.6fr_1.2fr_0.8fr_0.6fr_0.4fr] items-center gap-3 border-b border-line px-5 py-4 last:border-b-0"
              >
                <div className="min-w-0">
                  <Link
                    href={`/marketplace/skills/${skill.slug}`}
                    className="block truncate text-[13px] text-ink hover:underline"
                  >
                    {skill.name}
                  </Link>
                  <span className="text-[11px] text-ink-3">{skill.category}</span>
                </div>
                <div className="text-[12px] text-ink-2">{author.name}</div>
                <div className="tabular text-[12px] text-ink-2">
                  <span className="capitalize">{s.package}</span>
                  <span className="text-ink-3"> · {s.tier}</span>
                </div>
                <div>
                  <UtilizationBar
                    used={s.tokensUsed}
                    allowed={s.tokensAllowed}
                  />
                </div>
                <div className="tabular text-right text-[13px] text-ink">
                  {formatUSD(s.mtdSpend)}
                </div>
                <div>
                  <StatusPill tone={statusTone[s.status] ?? "neutral"}>
                    {s.status}
                  </StatusPill>
                </div>
                <div className="text-right">
                  <button className="text-[11px] text-ink-3 hover:text-ink">
                    Manage
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
