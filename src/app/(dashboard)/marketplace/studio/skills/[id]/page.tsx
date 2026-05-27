"use client";

import Link from "next/link";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import {
  findAuthor,
  findSkill,
  type Skill,
} from "@/data/marketplace";
import { ExpertiseStatement } from "@/components/marketplace/ExpertiseStatement";
import { CitationChip } from "@/components/marketplace/CitationChip";
import { StatusPill } from "@/components/marketplace/StatusPill";

const TABS = [
  { id: "review", label: "Review" },
  { id: "sources", label: "Sources" },
  { id: "pricing", label: "Pricing" },
  { id: "access", label: "Access" },
] as const;

export default function SkillEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const skill = findSkill(id);
  if (!skill) return notFound();
  const author = findAuthor(skill.authorId)!;

  return (
    <div className="mx-auto h-full max-w-[1200px] overflow-y-auto px-10 py-10">
      <Link
        href="/marketplace/studio/skills"
        className="text-[12px] text-ink-3 hover:text-ink"
      >
        ← Skills
      </Link>

      <header className="mt-3 flex items-end justify-between border-b border-line pb-5">
        <div>
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-3">
            {skill.category} · {author.name}
          </div>
          <h1 className="mt-2 text-[28px] font-medium tracking-tight text-ink">
            {skill.name}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <StatusPill
            tone={
              skill.status === "public"
                ? "emerald"
                : skill.status === "in_review"
                ? "amber"
                : "neutral"
            }
          >
            {skill.status.replace("_", " ")}
          </StatusPill>
          <Link
            href={`/marketplace/skills/${skill.slug}`}
            className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil"
          >
            View public page
          </Link>
        </div>
      </header>

      <nav className="mt-4 flex items-center gap-1 border-b border-line">
        {TABS.map((t) => (
          <Link
            key={t.id}
            href={
              t.id === "review"
                ? `/marketplace/studio/skills/${skill.id}`
                : `/marketplace/studio/skills/${skill.id}/${t.id}`
            }
            className={`-mb-px border-b-2 px-3 py-2 text-[12px] ${
              t.id === "review"
                ? "border-accent text-ink"
                : "border-transparent text-ink-3 hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      <ReviewWorkspace skill={skill} />
    </div>
  );
}

function ReviewWorkspace({ skill }: { skill: Skill }) {
  const [statement, setStatement] = useState(skill.expertise);
  const [query, setQuery] = useState("");
  const sample = skill.sampleQueries[0];

  return (
    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.1fr_1fr]">
      <section className="flex flex-col gap-6">
        <div>
          <SectionHead label="Expertise statement" />
          <textarea
            value={statement}
            onChange={(e) => setStatement(e.target.value)}
            rows={4}
            className="mt-3 w-full resize-none border border-line bg-paper px-3 py-2 text-[14px] leading-[1.55] text-ink"
          />
        </div>

        <div>
          <SectionHead label="Scope — what's in" />
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {skill.scopeIn.map((s) => (
              <li
                key={s}
                className="border border-line bg-veil px-2 py-1 text-[12px] text-ink-2"
              >
                {s} ×
              </li>
            ))}
            <li className="border border-dashed border-line px-2 py-1 text-[12px] text-ink-3">
              + Add
            </li>
          </ul>
        </div>

        <div>
          <SectionHead label="Scope — what's out" />
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {skill.scopeOut.map((s) => (
              <li
                key={s}
                className="border border-line bg-veil px-2 py-1 text-[12px] text-ink-2"
              >
                {s} ×
              </li>
            ))}
            <li className="border border-dashed border-line px-2 py-1 text-[12px] text-ink-3">
              + Add
            </li>
          </ul>
        </div>

        <div>
          <SectionHead label="Guardrails" />
          <ul className="mt-3 flex flex-col gap-2 text-[13px] text-ink-2">
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 rounded-full bg-ink-3" />
              Never produce text in the author&apos;s first-person voice.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 rounded-full bg-ink-3" />
              Always cite the underlying source for any factual claim.
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-2 h-1 w-1 rounded-full bg-ink-3" />
              Decline prescriptive medical, legal, or financial advice.
            </li>
          </ul>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-line pt-4">
          <button className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
            Save draft
          </button>
          <button className="border border-accent bg-accent px-3 py-1.5 text-[12px] text-white hover:bg-accent-soft">
            Save & re-index
          </button>
        </div>
      </section>

      <aside className="border border-line bg-paper">
        <div className="border-b border-line px-5 py-3">
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            Test console
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Query this skill — citations will appear inline"
            className="mt-2 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink"
          />
        </div>

        <div className="px-5 py-4">
          {sample ? (
            <>
              <ExpertiseStatement>{skill.expertise}</ExpertiseStatement>
              <div className="mt-5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                Sample query
              </div>
              <p className="mt-2 text-[13px] text-ink">{sample.q}</p>
              <div className="mt-4 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                Response
              </div>
              <p
                className="mt-2 text-[13px] leading-[1.65] text-ink"
                style={{ fontFamily: "Georgia, 'Spectral', serif" }}
              >
                {sample.a}
                {sample.citations.map((c, i) => (
                  <CitationChip key={i}>{c}</CitationChip>
                ))}
              </p>
            </>
          ) : (
            <p className="text-[12px] text-ink-3">
              Add at least one source to enable test queries.
            </p>
          )}
        </div>
      </aside>
    </div>
  );
}

function SectionHead({ label }: { label: string }) {
  return (
    <h2 className="border-b border-line pb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
      {label}
    </h2>
  );
}
