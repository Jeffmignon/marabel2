"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CURRENT_AUTHOR_ID,
  SKILLS,
  SUBSCRIPTIONS,
  findBrand,
  findSkill,
  formatUSD,
} from "@/data/marketplace";
import { StatusPill } from "@/components/marketplace/StatusPill";
import { UtilizationBar } from "@/components/marketplace/UtilizationBar";
import { RevokeConfirm } from "@/components/marketplace/RevokeConfirm";

type RevokeTarget =
  | { kind: "skill"; subId: string }
  | { kind: "brand"; brandId: string };

export default function StudioBrandsPage() {
  // Subscriptions tied to skills owned by the current author.
  const authorSkillIds = useMemo(
    () =>
      new Set(
        SKILLS.filter((s) => s.authorId === CURRENT_AUTHOR_ID).map((s) => s.id),
      ),
    [],
  );

  const allSubs = useMemo(
    () => SUBSCRIPTIONS.filter((s) => authorSkillIds.has(s.skillId)),
    [authorSkillIds],
  );

  const [revoked, setRevoked] = useState<Set<string>>(new Set());
  const [target, setTarget] = useState<RevokeTarget | null>(null);

  // Group active subs by brand.
  const byBrand = useMemo(() => {
    const m = new Map<string, typeof allSubs>();
    for (const s of allSubs) {
      const list = m.get(s.brandId) ?? [];
      list.push(s);
      m.set(s.brandId, list);
    }
    return m;
  }, [allSubs]);

  function activeFor(brandId: string) {
    return (byBrand.get(brandId) ?? []).filter((s) => !revoked.has(s.id));
  }
  function revokedFor(brandId: string) {
    return (byBrand.get(brandId) ?? []).filter((s) => revoked.has(s.id));
  }

  function confirmRevoke() {
    if (!target) return;
    setRevoked((curr) => {
      const next = new Set(curr);
      if (target.kind === "skill") {
        next.add(target.subId);
      } else {
        for (const s of byBrand.get(target.brandId) ?? []) next.add(s.id);
      }
      return next;
    });
    setTarget(null);
  }

  const totalActive = allSubs.filter((s) => !revoked.has(s.id)).length;
  const totalMtd = allSubs
    .filter((s) => !revoked.has(s.id))
    .reduce((sum, s) => sum + s.mtdSpend, 0);

  const brandIds = Array.from(byBrand.keys());

  return (
    <div className="mx-auto h-full max-w-[1100px] overflow-y-auto px-10 py-12">
      <header className="mb-8">
        <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-2">
          Brands
        </div>
        <h1 className="mt-3 text-[32px] font-medium leading-[1.1] tracking-tight text-ink">
          Brands using your skills
        </h1>
        <p className="mt-3 max-w-[640px] text-[15px] leading-[1.65] text-ink-2">
          Revoke a single skill, or revoke a brand&apos;s access to all of
          your skills at once. Active subscriptions stop billing immediately
          when revoked.
        </p>
      </header>

      <section className="mb-8 grid grid-cols-3 gap-px overflow-hidden border border-line bg-line">
        <Kpi label="Brands subscribed" value={String(brandIds.length)} />
        <Kpi label="Active subscriptions" value={String(totalActive)} />
        <Kpi label="MTD gross" value={formatUSD(totalMtd)} />
      </section>

      <div className="flex flex-col gap-4 pb-16">
        {brandIds.length === 0 ? (
          <div className="border border-line bg-paper p-12 text-center text-[14px] text-ink-2">
            No brands subscribed to your skills yet.
          </div>
        ) : (
          brandIds.map((brandId) => {
            const brand = findBrand(brandId);
            if (!brand) return null;
            const active = activeFor(brandId);
            const revokedList = revokedFor(brandId);
            const allRevoked = active.length === 0 && revokedList.length > 0;
            const brandMtd = active.reduce((s, x) => s + x.mtdSpend, 0);

            return (
              <article
                key={brandId}
                className={`border bg-paper ${
                  allRevoked ? "border-line-2 opacity-70" : "border-line"
                }`}
              >
                <header className="flex flex-wrap items-start justify-between gap-3 border-b border-line px-5 py-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-[17px] font-medium tracking-tight text-ink">
                        {brand.name}
                      </h2>
                      {brand.verified ? (
                        <StatusPill tone="emerald">Verified</StatusPill>
                      ) : (
                        <StatusPill tone="neutral">Unverified</StatusPill>
                      )}
                      {allRevoked ? (
                        <StatusPill tone="rose">All access revoked</StatusPill>
                      ) : null}
                    </div>
                    <div className="mt-1 text-[13px] text-ink-2">
                      {brand.category} ·{" "}
                      <span className="tabular">
                        {active.length} active subscription
                        {active.length === 1 ? "" : "s"}
                      </span>
                      {brandMtd > 0 ? (
                        <span className="tabular">
                          {" "}
                          · {formatUSD(brandMtd)} MTD
                        </span>
                      ) : null}
                    </div>
                  </div>
                  {active.length > 0 ? (
                    <button
                      onClick={() => setTarget({ kind: "brand", brandId })}
                      className="border border-rose bg-paper px-3 py-1.5 text-[12px] font-medium text-rose hover:bg-rose-tint"
                    >
                      Revoke all access
                    </button>
                  ) : null}
                </header>

                <ul>
                  {active.map((s) => {
                    const skill = findSkill(s.skillId);
                    if (!skill) return null;
                    return (
                      <li
                        key={s.id}
                        className="grid grid-cols-[1.6fr_1fr_1.2fr_0.8fr_0.5fr] items-center gap-3 border-b border-line px-5 py-4 last:border-b-0"
                      >
                        <div className="min-w-0">
                          <Link
                            href={`/marketplace/studio/skills/${skill.id}/access`}
                            className="block truncate text-[14px] text-ink hover:underline"
                          >
                            {skill.name}
                          </Link>
                          <div className="text-[12px] text-ink-2">
                            {skill.category}
                          </div>
                        </div>
                        <div className="tabular text-[12px] text-ink-2">
                          <span className="capitalize">{s.package}</span>
                          <span className="text-ink-3"> · {s.tier}</span>
                        </div>
                        <UtilizationBar
                          used={s.tokensUsed}
                          allowed={s.tokensAllowed}
                        />
                        <div className="tabular text-[13px] text-ink">
                          {formatUSD(s.mtdSpend)}
                          <span className="text-ink-2">/mo</span>
                        </div>
                        <div className="text-right">
                          <button
                            onClick={() =>
                              setTarget({ kind: "skill", subId: s.id })
                            }
                            className="text-[12px] text-rose hover:underline"
                          >
                            Revoke
                          </button>
                        </div>
                      </li>
                    );
                  })}
                  {revokedList.map((s) => {
                    const skill = findSkill(s.skillId);
                    if (!skill) return null;
                    return (
                      <li
                        key={s.id}
                        className="flex items-center justify-between border-b border-line bg-chrome px-5 py-3 text-[12px] last:border-b-0"
                      >
                        <span className="flex items-center gap-2 text-ink-2">
                          <span aria-hidden className="h-1 w-1 rounded-full bg-rose" />
                          <span className="line-through">{skill.name}</span>
                          <span className="text-ink-3">· revoked</span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })
        )}
      </div>

      <section className="border border-line bg-chrome p-5 text-[13px] leading-[1.6] text-ink-2">
        <strong className="text-ink">Access is granular.</strong> You can
        revoke a brand from a specific skill, or revoke their access to all of
        your skills at once. Revoking stops billing and removes the brand&apos;s
        runtime access to the skill immediately. Brands can re-request access,
        which will appear in your Inbox for approval.
      </section>

      <RevokeConfirm
        open={target !== null}
        title={
          target?.kind === "brand"
            ? `Revoke all access for ${findBrand(target.brandId)?.name ?? "this brand"}?`
            : target?.kind === "skill"
              ? `Revoke this subscription?`
              : ""
        }
        description={
          target?.kind === "brand"
            ? "The brand will lose access to every skill you've made available to them. Billing stops immediately. They can re-request access, which will appear in your Inbox."
            : "The brand will lose runtime access to this skill, and billing will stop immediately. They can re-request access at any time."
        }
        confirmLabel={
          target?.kind === "brand"
            ? "Revoke all access"
            : "Revoke this skill"
        }
        onConfirm={confirmRevoke}
        onCancel={() => setTarget(null)}
      />
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-paper p-5">
      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        {label}
      </div>
      <div className="mt-2 tabular text-[24px] font-medium tracking-tight text-ink">
        {value}
      </div>
    </div>
  );
}
