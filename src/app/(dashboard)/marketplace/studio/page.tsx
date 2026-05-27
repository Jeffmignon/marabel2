"use client";

import Link from "next/link";
import {
  CURRENT_AUTHOR_ID,
  COMMISSION_RATE,
  INBOX,
  SKILLS,
  SUBSCRIPTIONS,
  findAuthor,
  formatUSD,
} from "@/data/marketplace";
import { KpiTile } from "@/components/marketplace/KpiTile";
import { ApprovalCard } from "@/components/marketplace/ApprovalCard";
import { StatusPill } from "@/components/marketplace/StatusPill";

export default function StudioOverviewPage() {
  const author = findAuthor(CURRENT_AUTHOR_ID)!;
  const skills = SKILLS.filter((s) => s.authorId === CURRENT_AUTHOR_ID);
  const activeSkills = skills.filter((s) => s.status === "public").length;
  const gross = skills.reduce((sum, s) => sum + s.mtdRevenueGross, 0);
  const commission = gross * COMMISSION_RATE;
  const net = gross - commission;
  const activeSubs = SUBSCRIPTIONS.filter(
    (s) =>
      s.status === "active" &&
      skills.some((sk) => sk.id === s.skillId),
  ).length;

  const pendingEvents = INBOX.filter(
    (e) => e.kind === "subscription_request" && e.status === "pending",
  );

  return (
    <div className="mx-auto h-full max-w-[1080px] overflow-y-auto px-10 py-12">
      <header className="mb-10">
        <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
          Studio overview
        </div>
        <h1 className="mt-3 text-[32px] font-medium leading-[1.1] tracking-tight text-ink">
          Welcome back, {author.name.split(" ")[0]}.
        </h1>
        <p className="mt-3 max-w-[600px] text-[14px] leading-[1.6] text-ink-2">
          Your expertise skills, brand subscriptions, and earnings — at a
          glance.
        </p>
      </header>

      <section className="mb-12 grid grid-cols-2 gap-px overflow-hidden border border-line bg-line lg:grid-cols-4">
        <KpiTile
          label="MTD gross"
          value={formatUSD(gross)}
          hint={`Net to you & reps: ${formatUSD(net)}`}
        />
        <KpiTile
          label="Active subscribers"
          value={String(activeSubs)}
          hint={`Across ${activeSkills} public skills`}
        />
        <KpiTile
          label="Marabel commission"
          value={`${Math.round(COMMISSION_RATE * 100)}%`}
          hint={`− ${formatUSD(commission)} this month`}
        />
        <KpiTile
          label="Pending requests"
          value={String(pendingEvents.length)}
          hint="Awaiting your approval"
        />
      </section>

      <section className="mb-12">
        <SectionHead label="Pending approvals" link="/marketplace/studio/inbox" />
        {pendingEvents.length === 0 ? (
          <div className="border border-line bg-paper p-8 text-center text-[13px] text-ink-2">
            No pending requests.
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {pendingEvents.slice(0, 2).map((e) => (
              <ApprovalCard key={e.id} event={e} />
            ))}
          </div>
        )}
      </section>

      <section className="mb-16">
        <SectionHead label="Your skills" link="/marketplace/studio/skills" />
        <div className="border border-line bg-paper">
          <div className="grid grid-cols-[2fr_1fr_0.6fr_0.8fr_0.8fr] gap-3 border-b border-line bg-chrome px-5 py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            <div>Skill</div>
            <div>Category</div>
            <div className="text-right">Subs</div>
            <div className="text-right">MTD gross</div>
            <div>Status</div>
          </div>
          {skills.map((s) => (
            <Link
              key={s.id}
              href={`/marketplace/studio/skills/${s.id}`}
              className="grid grid-cols-[2fr_1fr_0.6fr_0.8fr_0.8fr] gap-3 border-b border-line px-5 py-4 last:border-b-0 hover:bg-chrome"
            >
              <div className="text-[13px] text-ink">{s.name}</div>
              <div className="text-[12px] text-ink-2">{s.category}</div>
              <div className="tabular text-right text-[13px] text-ink">
                {s.activeSubscribers}
              </div>
              <div className="tabular text-right text-[13px] text-ink">
                {formatUSD(s.mtdRevenueGross)}
              </div>
              <div>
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
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHead({ label, link }: { label: string; link?: string }) {
  return (
    <div className="mb-4 flex items-baseline justify-between border-b border-line pb-2">
      <h2 className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        {label}
      </h2>
      {link ? (
        <Link href={link} className="text-[11px] text-ink-3 hover:text-ink">
          View all →
        </Link>
      ) : null}
    </div>
  );
}
