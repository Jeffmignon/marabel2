"use client";

import Link from "next/link";
import { use, useMemo, useState } from "react";
import { notFound } from "next/navigation";
import {
  PACKAGES,
  type PackageId,
  type TokenTierId,
  TOKEN_TIER_DELTAS,
  findAuthor,
  findSkillBySlug,
  formatUSD,
} from "@/data/marketplace";
import { SkillTypeTag } from "@/components/marketplace/SkillTypeTag";
import { AuthorAvatar } from "@/components/marketplace/AuthorAvatar";
import { ExpertiseStatement } from "@/components/marketplace/ExpertiseStatement";
import { DoesDoesNotBlock } from "@/components/marketplace/DoesDoesNotBlock";
import { PackageCard } from "@/components/marketplace/PackageCard";
import { TokenTierLadder } from "@/components/marketplace/TokenTierLadder";
import { CitationChip } from "@/components/marketplace/CitationChip";

export default function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const skill = findSkillBySlug(slug);
  const author = skill ? findAuthor(skill.authorId) : null;

  const [pkg, setPkg] = useState<PackageId>(
    skill?.pricing.package ?? "standard",
  );
  const [tier, setTier] = useState<TokenTierId>("10M");
  const [confirmed, setConfirmed] = useState(false);
  const [intent, setIntent] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedPackage = PACKAGES.find((p) => p.id === pkg)!;
  const total = useMemo(
    () => selectedPackage.basePrice + TOKEN_TIER_DELTAS[pkg][tier],
    [selectedPackage.basePrice, pkg, tier],
  );

  if (!skill || !author) return notFound();

  return (
    <div className="mx-auto h-full max-w-[1280px] overflow-y-auto px-8 py-10">
      <Link
        href="/marketplace"
        className="text-[12px] text-ink-3 hover:text-ink"
      >
        ← Marketplace
      </Link>

      <header className="mt-4 grid grid-cols-1 gap-6 border-b border-line pb-8 lg:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-2">
            <SkillTypeTag />
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
              {skill.category}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
              · Last updated {skill.lastUpdated}
            </span>
          </div>
          <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-tight text-ink">
            {skill.name}
          </h1>
          <Link
            href={`/marketplace/authors/${author.handle}`}
            className="mt-4 inline-flex items-center gap-3 hover:opacity-90"
          >
            <AuthorAvatar
              initials={author.initials}
              photoUrl={author.photoUrl}
              size={44}
            />
            <span className="text-[14px] text-ink">{author.name}</span>
            <span className="text-[12px] text-ink-3">{author.headline}</span>
          </Link>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <main className="flex flex-col gap-10">
          <ExpertiseStatement>{skill.expertise}</ExpertiseStatement>

          <DoesDoesNotBlock does={skill.does} doesNot={skill.doesNot} />

          <section>
            <SectionHead label="Scope" />
            <div className="mt-3 grid grid-cols-1 gap-px overflow-hidden border border-line bg-line md:grid-cols-2">
              <div className="bg-paper p-5">
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                  In scope
                </div>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {skill.scopeIn.map((s) => (
                    <li
                      key={s}
                      className="border border-line bg-veil px-2 py-1 text-[12px] text-ink-2"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-paper p-5">
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                  Out of scope
                </div>
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {skill.scopeOut.map((s) => (
                    <li
                      key={s}
                      className="border border-line bg-veil px-2 py-1 text-[12px] text-ink-2"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section>
            <SectionHead label="Source materials" />
            <div className="mt-3 border border-line bg-paper">
              <div className="border-b border-line px-5 py-3 text-[12px] text-ink-2">
                {skill.sources.length} sources licensed and indexed by the
                author. Full source titles are visible to subscribed brands.
              </div>
              <ul className="divide-y divide-line">
                {skill.sources.map((s) => (
                  <li
                    key={s.id}
                    className="flex items-center justify-between px-5 py-3"
                  >
                    <span className="text-[13px] text-ink">{s.title}</span>
                    <span className="text-[11px] text-ink-3">
                      {s.pages ? `${s.pages} pp` : "—"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {skill.sampleQueries.length > 0 ? (
            <section>
              <SectionHead label="Sample query" />
              <div className="mt-3 border border-line bg-paper p-5">
                <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                  Query
                </div>
                <div className="mt-1 text-[14px] text-ink">
                  {skill.sampleQueries[0].q}
                </div>
                <div className="mt-5 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                  Response (source-grounded)
                </div>
                <p
                  className="mt-2 text-[14px] leading-[1.7] text-ink"
                  style={{ fontFamily: "Georgia, 'Spectral', serif" }}
                >
                  {skill.sampleQueries[0].a}
                  {skill.sampleQueries[0].citations.map((c, i) => (
                    <CitationChip key={i}>{c}</CitationChip>
                  ))}
                </p>
              </div>
            </section>
          ) : null}

          <section className="border border-line bg-chrome p-5 text-[13px] leading-[1.65] text-ink-2">
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
              Trust & coverage
            </div>
            <p className="mt-2">
              All source materials are attested as licensed by the author.
              Marabel verifies author identities before publication. This skill
              has been reviewed and was last updated on {skill.lastUpdated}.
              Brands subscribe to expertise — Marabel does not generate content
              in {author.name}&apos;s voice or under their byline.
            </p>
            <p className="mt-3">
              <strong className="text-ink">IP indemnity included.</strong>{" "}
              Every active subscription is covered by Marabel&apos;s IP
              indemnity. Your brand is protected against IP-infringement
              claims arising from the use of this skill&apos;s licensed source
              materials.
            </p>
          </section>
        </main>

        <aside className="sticky top-4 flex flex-col gap-4 self-start border border-line bg-paper p-5">
          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
              Subscribe
            </div>
            <div className="mt-1 text-[13px] text-ink-2">
              Source-grounded expertise. No voice impersonation.
            </div>
          </div>

          <div className="flex flex-col gap-2">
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

          <TokenTierLadder
            selectedPackage={pkg}
            selectedTier={tier}
            onSelectTier={setTier}
            compact
          />

          <div>
            <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
              Intended use
            </div>
            <textarea
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              placeholder="How will your team use this expertise skill?"
              rows={3}
              className="mt-1.5 w-full resize-none border border-line bg-paper px-3 py-2 text-[12px] text-ink placeholder:text-ink-3 focus:outline-none"
            />
          </div>

          <label className="flex items-start gap-2 text-[11px] leading-[1.55] text-ink-2">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="mt-0.5 h-3 w-3 shrink-0 accent-accent"
            />
            I understand this is an expertise skill. Marabel does not generate
            content in the author&apos;s voice or under their byline.
          </label>

          <div className="flex items-baseline justify-between border-t border-line pt-3">
            <span className="text-[12px] text-ink-2">Total</span>
            <span className="tabular text-[17px] text-ink">
              {formatUSD(total)}
              <span className="text-ink-3">/mo</span>
            </span>
          </div>

          <button
            disabled={!confirmed || !intent || submitted}
            onClick={() => setSubmitted(true)}
            className="border border-accent bg-accent px-4 py-2.5 text-[13px] text-white transition-colors hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
          >
            {submitted ? "Request sent — pending author approval" : "Request subscription"}
          </button>

          <p className="text-[11px] leading-[1.5] text-ink-3">
            Subject to author approval. Billing begins after the author
            approves your request. Most authors respond within 48 hours.
          </p>
        </aside>
      </div>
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
