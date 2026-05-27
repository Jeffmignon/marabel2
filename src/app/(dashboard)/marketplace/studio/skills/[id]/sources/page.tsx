"use client";

import Link from "next/link";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import { findSkill } from "@/data/marketplace";
import { SourceListItem } from "@/components/marketplace/SourceListItem";

const TABS = ["Review", "Sources", "Pricing", "Access"];

export default function SkillSourcesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const skill = findSkill(id);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  if (!skill) return notFound();

  const toggle = (sid: string) =>
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(sid)) next.delete(sid);
      else next.add(sid);
      return next;
    });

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
          const active = t === "Sources";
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

      <section className="mt-6 flex items-center justify-between">
        <div className="text-[13px] text-ink-2">
          {skill.sources.length} sources ·{" "}
          {skill.sources.filter((s) => s.state === "indexed").length} indexed
        </div>
        <div className="flex items-center gap-2">
          {selected.size > 0 ? (
            <button className="border border-rose bg-paper px-3 py-1.5 text-[12px] text-rose hover:bg-rose-tint">
              Remove ({selected.size})
            </button>
          ) : null}
          <button className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
            Upload sources
          </button>
        </div>
      </section>

      <section className="mt-3 border border-line bg-paper">
        <div className="grid grid-cols-[24px_1fr_120px_120px_80px] gap-3 border-b border-line bg-chrome px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          <div />
          <div>Title</div>
          <div>Type</div>
          <div>State</div>
          <div className="text-right">License</div>
        </div>
        {skill.sources.map((s) => (
          <SourceListItem
            key={s.id}
            source={s}
            selectable
            selected={selected.has(s.id)}
            onToggle={toggle}
          />
        ))}
      </section>

      <section className="mt-5 border border-line bg-chrome p-4 text-[12px] leading-[1.55] text-ink-2">
        Each source requires a licensing attestation. Removing a source
        triggers a re-index — active subscribers will be notified that the
        skill&apos;s knowledge has changed.
      </section>
    </div>
  );
}
