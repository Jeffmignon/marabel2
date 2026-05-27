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
        <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
          Authors Marketplace
        </div>
        <h1 className="mt-3 max-w-[680px] text-[36px] font-medium leading-[1.1] tracking-tight text-ink">
          Subscribe to expertise. Inform your editorial work — without
          impersonating anyone.
        </h1>
        <p className="mt-4 max-w-[640px] text-[14px] leading-[1.6] text-ink-2">
          Each listing is an <em>Expertise Skill</em> — a source-grounded
          knowledge layer authored experts have packaged for your editors.
          Skills cite their sources. They do not write in the author&apos;s
          voice or under their byline.
        </p>
      </section>

      <section className="mb-6 flex flex-wrap items-center gap-3 border-y border-line py-3">
        <input
          type="search"
          placeholder="Search skills, authors, expertise…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="min-w-[260px] flex-1 bg-transparent text-[14px] text-ink placeholder:text-ink-3 focus:outline-none"
        />
        <div className="flex flex-wrap items-center gap-1">
          <span className="mr-2 text-[10px] uppercase tracking-[0.14em] text-ink-3">
            Category
          </span>
          <button
            onClick={() => setCategory(null)}
            className={`border px-2.5 py-1 text-[12px] ${
              category === null
                ? "border-accent bg-accent-tint text-accent"
                : "border-line text-ink-2 hover:bg-veil"
            }`}
          >
            All
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`border px-2.5 py-1 text-[12px] ${
                category === c
                  ? "border-accent bg-accent-tint text-accent"
                  : "border-line text-ink-2 hover:bg-veil"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.14em] text-ink-3">
            Author
          </span>
          <select
            value={authorId ?? ""}
            onChange={(e) => setAuthorId(e.target.value || null)}
            className="border border-line bg-paper px-2 py-1 text-[12px] text-ink-2"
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
        <h2 className="text-[11px] uppercase tracking-[0.14em] text-ink-3">
          {results.length === SKILLS.filter((s) => s.status === "public").length
            ? "All skills"
            : "Filtered"}
        </h2>
        <span className="tabular text-[11px] text-ink-3">{results.length}</span>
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
