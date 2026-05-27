"use client";

import Link from "next/link";
import { use, useState } from "react";
import { notFound } from "next/navigation";
import {
  SUBSCRIPTIONS,
  findBrand,
  findSkill,
  formatUSD,
} from "@/data/marketplace";
import { StatusPill } from "@/components/marketplace/StatusPill";
import { UtilizationBar } from "@/components/marketplace/UtilizationBar";
import { RevokeConfirm } from "@/components/marketplace/RevokeConfirm";

const TABS = ["Review", "Sources", "Pricing", "Access"];

export default function SkillAccessPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const skill = findSkill(id);
  const [revoked, setRevoked] = useState<Set<string>>(new Set());
  const [pendingRevoke, setPendingRevoke] = useState<string | null>(null);
  if (!skill) return notFound();
  const subs = SUBSCRIPTIONS.filter((s) => s.skillId === skill.id);
  const pendingBrand = pendingRevoke
    ? findBrand(subs.find((s) => s.id === pendingRevoke)?.brandId ?? "")
    : null;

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
          const active = t === "Access";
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
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            Brands subscribed to this skill
          </h2>
          <button className="text-[11px] text-ink-3 hover:text-ink">
            + Block a brand
          </button>
        </div>

        {subs.length === 0 ? (
          <div className="border border-line bg-paper p-8 text-center text-[13px] text-ink-2">
            No subscribers yet.
          </div>
        ) : (
          <div className="border border-line bg-paper">
            <div className="grid grid-cols-[1.4fr_0.8fr_1.2fr_0.8fr_0.6fr_0.6fr] gap-3 border-b border-line bg-chrome px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
              <div>Brand</div>
              <div>Plan</div>
              <div>Usage</div>
              <div className="text-right">MTD gross</div>
              <div>Status</div>
              <div className="text-right">Action</div>
            </div>
            {subs.map((s) => {
              const brand = findBrand(s.brandId);
              if (!brand) return null;
              const isRevoked = revoked.has(s.id);
              return (
                <div
                  key={s.id}
                  className={`grid grid-cols-[1.4fr_0.8fr_1.2fr_0.8fr_0.6fr_0.8fr] items-center gap-3 border-b border-line px-5 py-4 last:border-b-0 ${
                    isRevoked ? "bg-chrome opacity-70" : ""
                  }`}
                >
                  <div>
                    <div
                      className={`text-[13px] text-ink ${
                        isRevoked ? "line-through" : ""
                      }`}
                    >
                      {brand.name}
                    </div>
                    <div className="text-[12px] text-ink-2">
                      {brand.category}
                    </div>
                  </div>
                  <div className="tabular text-[12px] text-ink-2">
                    <span className="capitalize">{s.package}</span> · {s.tier}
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
                    <StatusPill
                      tone={
                        isRevoked
                          ? "rose"
                          : s.status === "active"
                            ? "emerald"
                            : s.status === "pending"
                              ? "amber"
                              : "neutral"
                      }
                    >
                      {isRevoked ? "revoked" : s.status}
                    </StatusPill>
                  </div>
                  <div className="text-right">
                    {!isRevoked ? (
                      <button
                        onClick={() => setPendingRevoke(s.id)}
                        className="text-[12px] text-rose hover:underline"
                      >
                        Revoke
                      </button>
                    ) : (
                      <span className="text-[11px] text-ink-3">Revoked</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-8 border border-line bg-chrome p-5 text-[13px] leading-[1.6] text-ink-2">
        Access is granular. You can revoke a brand from this skill only, or
        from <Link href="/marketplace/studio/brands" className="text-accent underline">
          all of your skills at once
        </Link>. Revoking stops billing and removes runtime access immediately.
      </section>

      <RevokeConfirm
        open={pendingRevoke !== null}
        title={
          pendingBrand
            ? `Revoke ${pendingBrand.name} from this skill?`
            : "Revoke this subscription?"
        }
        description="The brand will lose runtime access to this skill, and billing will stop immediately. They can re-request access at any time."
        confirmLabel="Revoke access"
        onConfirm={() => {
          if (pendingRevoke) {
            setRevoked((curr) => new Set(curr).add(pendingRevoke));
          }
          setPendingRevoke(null);
        }}
        onCancel={() => setPendingRevoke(null)}
      />
    </div>
  );
}
