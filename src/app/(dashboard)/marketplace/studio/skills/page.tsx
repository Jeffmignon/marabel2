"use client";

import Link from "next/link";
import { useState } from "react";
import {
  CURRENT_AUTHOR_ID,
  SKILLS,
  formatUSD,
} from "@/data/marketplace";
import { StatusPill } from "@/components/marketplace/StatusPill";

export default function StudioSkillsListPage() {
  const [filter, setFilter] = useState<"all" | "draft" | "public" | "paused">(
    "all",
  );
  const skills = SKILLS.filter((s) => s.authorId === CURRENT_AUTHOR_ID).filter(
    (s) => (filter === "all" ? true : s.status === filter),
  );

  return (
    <div className="mx-auto h-full max-w-[1100px] overflow-y-auto px-10 py-12">
      <header className="mb-8 flex items-end justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
            Skills
          </div>
          <h1 className="mt-3 text-[28px] font-medium tracking-tight text-ink">
            Your expertise skills
          </h1>
        </div>
        <Link
          href="/marketplace/studio/skills/new"
          className="border border-accent bg-accent px-4 py-2 text-[13px] text-white hover:bg-accent-soft"
        >
          + New skill
        </Link>
      </header>

      <div className="mb-3 flex items-center gap-1">
        {(["all", "draft", "public", "paused"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`border px-2.5 py-1 text-[12px] capitalize ${
              filter === f
                ? "border-accent bg-accent-tint text-accent"
                : "border-line text-ink-2 hover:bg-veil"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="border border-line bg-paper">
        <div className="grid grid-cols-[2fr_0.8fr_0.6fr_0.8fr_0.8fr_0.8fr_0.6fr] gap-3 border-b border-line bg-chrome px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          <div>Skill</div>
          <div>Category</div>
          <div className="text-right">Sources</div>
          <div className="text-right">Subs</div>
          <div className="text-right">MTD gross</div>
          <div>Status</div>
          <div className="text-right">Updated</div>
        </div>
        {skills.map((s) => (
          <Link
            key={s.id}
            href={`/marketplace/studio/skills/${s.id}`}
            className="grid grid-cols-[2fr_0.8fr_0.6fr_0.8fr_0.8fr_0.8fr_0.6fr] gap-3 border-b border-line px-5 py-4 last:border-b-0 hover:bg-chrome"
          >
            <div>
              <div className="text-[13px] text-ink">{s.name}</div>
              <div className="text-[11px] text-ink-3 line-clamp-1">
                {s.expertise}
              </div>
            </div>
            <div className="self-center text-[12px] text-ink-2">{s.category}</div>
            <div className="tabular self-center text-right text-[13px] text-ink">
              {s.sources.length}
            </div>
            <div className="tabular self-center text-right text-[13px] text-ink">
              {s.activeSubscribers}
            </div>
            <div className="tabular self-center text-right text-[13px] text-ink">
              {formatUSD(s.mtdRevenueGross)}
            </div>
            <div className="self-center">
              <StatusPill
                tone={
                  s.status === "public"
                    ? "emerald"
                    : s.status === "in_review"
                    ? "amber"
                    : s.status === "paused"
                    ? "neutral"
                    : "neutral"
                }
              >
                {s.status.replace("_", " ")}
              </StatusPill>
            </div>
            <div className="self-center text-right text-[11px] text-ink-3">
              {s.lastUpdated}
            </div>
          </Link>
        ))}
        {skills.length === 0 ? (
          <div className="px-5 py-12 text-center text-[13px] text-ink-2">
            No skills match this filter.
          </div>
        ) : null}
      </div>
    </div>
  );
}
