"use client";

import {
  COMMISSION_RATE,
  CURRENT_AUTHOR_ID,
  SKILLS,
  SUBSCRIPTIONS,
  findAuthor,
  findBrand,
  findSkill,
  formatUSD,
} from "@/data/marketplace";
import { KpiTile } from "@/components/marketplace/KpiTile";
import { UtilizationBar } from "@/components/marketplace/UtilizationBar";
import { PayoutBreakdown } from "@/components/marketplace/PayoutBreakdown";

export default function RevenuePage() {
  const author = findAuthor(CURRENT_AUTHOR_ID)!;
  const skills = SKILLS.filter((s) => s.authorId === CURRENT_AUTHOR_ID);
  const gross = skills.reduce((sum, s) => sum + s.mtdRevenueGross, 0);
  const commission = gross * COMMISSION_RATE;
  const net = gross - commission;
  const subs = SUBSCRIPTIONS.filter(
    (s) => s.status === "active" && skills.some((sk) => sk.id === s.skillId),
  );

  const skillBars = skills
    .filter((s) => s.mtdRevenueGross > 0)
    .map((s) => ({
      id: s.id,
      name: s.name,
      gross: s.mtdRevenueGross,
      pct: gross > 0 ? Math.round((s.mtdRevenueGross / gross) * 100) : 0,
    }));

  return (
    <div className="mx-auto h-full max-w-[1180px] overflow-y-auto px-10 py-12">
      <header className="mb-10">
        <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
          Revenue
        </div>
        <h1 className="mt-3 text-[32px] font-medium tracking-tight text-ink">
          Earnings & payout
        </h1>
      </header>

      <section className="mb-10 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
        <KpiTile
          label="MTD gross"
          value={formatUSD(gross)}
          delta="+ 18% vs. last month"
        />
        <KpiTile
          label="Marabel commission"
          value={`− ${formatUSD(commission)}`}
          hint={`${Math.round(COMMISSION_RATE * 100)}%`}
        />
        <KpiTile label="Net to you & reps" value={formatUSD(net)} />
        <KpiTile
          label="Active subscriptions"
          value={String(subs.length)}
          hint={`${skills.filter((s) => s.status === "public").length} public skills`}
        />
      </section>

      <section className="mb-10">
        <SectionHead label="Gross by skill (MTD)" />
        <div className="mt-3 border border-line bg-paper p-5">
          {skillBars.length === 0 ? (
            <div className="text-[13px] text-ink-2">No revenue this month yet.</div>
          ) : (
            <div className="flex flex-col gap-4">
              {skillBars.map((b) => (
                <div key={b.id}>
                  <div className="flex items-baseline justify-between text-[12px]">
                    <span className="text-ink">{b.name}</span>
                    <span className="tabular text-ink-2">
                      {formatUSD(b.gross)}{" "}
                      <span className="text-ink-3">· {b.pct}%</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full bg-line">
                    <div
                      className="h-full bg-accent transition-all"
                      style={{ width: `${b.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="mb-10">
        <SectionHead label="Brands using your skills" />
        <div className="mt-3 border border-line bg-paper">
          <div className="grid grid-cols-[1.4fr_1fr_0.6fr_1.2fr_0.6fr_0.6fr] gap-3 border-b border-line bg-chrome px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            <div>Brand</div>
            <div>Skill</div>
            <div>Tier</div>
            <div>Usage</div>
            <div className="text-right">MTD gross</div>
            <div className="text-right">Net</div>
          </div>
          {subs.map((s) => {
            const brand = findBrand(s.brandId);
            const skill = findSkill(s.skillId);
            if (!brand || !skill) return null;
            const net = s.mtdSpend * (1 - COMMISSION_RATE);
            return (
              <div
                key={s.id}
                className="grid grid-cols-[1.4fr_1fr_0.6fr_1.2fr_0.6fr_0.6fr] items-center gap-3 border-b border-line px-5 py-4 last:border-b-0"
              >
                <div className="text-[13px] text-ink">{brand.name}</div>
                <div className="text-[12px] text-ink-2">{skill.name}</div>
                <div className="tabular text-[12px] text-ink-2">{s.tier}</div>
                <div>
                  <UtilizationBar
                    used={s.tokensUsed}
                    allowed={s.tokensAllowed}
                  />
                </div>
                <div className="tabular text-right text-[13px] text-ink">
                  {formatUSD(s.mtdSpend)}
                </div>
                <div className="tabular text-right text-[13px] text-ink">
                  {formatUSD(net)}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-16">
        <SectionHead label="This month's payout statement" />
        <div className="mt-3">
          <PayoutBreakdown gross={gross} split={author.payoutSplit} />
        </div>
      </section>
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
