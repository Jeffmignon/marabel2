"use client";

import { useMemo, useState } from "react";
import { AUTHORS, CATEGORIES, SKILLS } from "@/data/marketplace";
import { SkillCard } from "@/components/marketplace/SkillCard";

export default function MarketplaceBrowsePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string | null>(null);
  const [authorId, setAuthorId] = useState<string | null>(null);

  const results = useMemo(() => {
    return SKILLS.filter((s) => s.status === "public").filter((s) => {
      if (category && s.category !== category) return false;
      if (authorId && s.authorId !== authorId) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const matches =
          s.name.toLowerCase().includes(q) ||
          s.expertise.toLowerCase().includes(q) ||
          s.category.toLowerCase().includes(q) ||
          (AUTHORS.find((a) => a.id === s.authorId)?.name.toLowerCase().includes(q) ?? false);
        if (!matches) return false;
      }
      return true;
    });
  }, [query, category, authorId]);

  return (
    <div className="mx-auto h-full max-w-[1320px] overflow-y-auto px-8 py-12">
      <section className="mb-10">
        <div className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-2">
          Authors Marketplace
        </div>
        <h1 className="mt-3 max-w-[680px] text-[36px] font-medium leading-[1.1] tracking-tight text-ink">
          Subscribe to expertise. Inform your editorial work — without
          impersonating anyone.
        </h1>
        <p className="mt-4 max-w-[660px] text-[15px] leading-[1.65] text-ink-2">
          Each listing is an <em>Expertise Skill</em> — a source-grounded
          knowledge layer authored experts package for your editors. Skills
          cite their sources and never write in the author&apos;s voice or
          under their byline.
        </p>
        <p className="mt-3 max-w-[660px] text-[15px] leading-[1.65] text-ink-2">
          Every subscription is covered by Marabel&apos;s IP indemnity. Source
          materials are licensed by the author, and your brand is protected
          against IP-infringement claims arising from skill use.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <TrustPill label="Source-grounded" />
          <TrustPill label="IP-indemnified" />
          <TrustPill label="No voice impersonation" />
        </div>
      </section>

      <section className="mb-6 flex flex-wrap items-center gap-3 border-y border-line py-3">
        <input
          type="search"
          placeholder="Search skills, authors, expertise…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-w-[260px] flex-1 bg-transparent text-[14px] text-ink placeholder:text-ink-3 focus:outline-none"
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            Category
          </span>
          <button
            onClick={() => setCategory(null)}
            className={`border px-3 py-1.5 text-[12px] ${
              category === null
                ? "border-accent bg-accent-tint text-accent"
                : "border-line text-ink hover:bg-veil"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`border px-3 py-1.5 text-[12px] ${
                category === c
                  ? "border-accent bg-accent-tint text-accent"
                  : "border-line text-ink hover:bg-veil"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            Author
          </span>
          <select
            value={authorId ?? ""}
            onChange={(e) => setAuthorId(e.target.value || null)}
            className="border border-line bg-paper px-2 py-1.5 text-[12px] text-ink"
          >
            <option value="">All authors</option>
            {AUTHORS.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="mb-4 flex items-baseline gap-3">
        <h2 className="text-[12px] font-medium uppercase tracking-[0.12em] text-ink-2">
          {results.length === SKILLS.filter((s) => s.status === "public").length
            ? "All skills"
            : "Filtered"}
        </h2>
        <span className="tabular text-[12px] text-ink-2">{results.length}</span>
      </section>

      {results.length > 0 ? (
        <section className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line pb-16 md:grid-cols-2 lg:grid-cols-3">
          {results.map((skill) => (
            <SkillCard key={skill.id} skill={skill} />
          ))}
        </section>
      ) : (
        <section className="border border-line bg-paper p-12 text-center">
          <p className="text-[14px] text-ink-2">
            No skills match your filters yet.
          </p>
        </section>
      )}
    </div>
  );
}

function TrustPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 border border-line bg-paper px-2.5 py-1 text-[12px] font-medium text-ink">
      <span aria-hidden className="h-1 w-1 rounded-full bg-accent" />
      {label}
    </span>
  );
}
