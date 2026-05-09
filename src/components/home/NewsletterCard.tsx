"use client";

import Link from "next/link";
import type { Newsletter } from "@/context/WorkspaceContext";

interface NewsletterCardProps {
  newsletter: Newsletter;
}

export function NewsletterCard({ newsletter }: NewsletterCardProps) {
  const inProgress = newsletter.issues.find((i) => i.status === "in_progress");
  const ready = newsletter.suggestions.filter((s) => s.status === "ready").length;
  const trendUp = newsletter.openRateDelta >= 0;

  return (
    <Link
      href={`/workspace/${newsletter.id}`}
      className="group flex flex-col justify-between border border-line bg-paper p-6 transition-colors hover:bg-veil"
      style={{ minHeight: 220 }}
    >
      <div>
        <div className="text-[20px] font-medium leading-tight tracking-tight text-ink">
          {newsletter.name}
        </div>
        {inProgress ? (
          <div className="mt-3 inline-flex items-center gap-1.5 text-[12px] text-ink-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" />
            {inProgress.name} · sends {inProgress.date}
          </div>
        ) : (
          <div className="mt-3 text-[12px] text-ink-3">No issue in progress</div>
        )}
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4 border-t border-line pt-4 text-[12px]">
        <Metric label="Open rate" value={`${newsletter.openRate}%`} delta={newsletter.openRateDelta} trend={trendUp} />
        <Metric label="Click rate" value={`${newsletter.clickRate}%`} delta={newsletter.clickRateDelta} trend={newsletter.clickRateDelta >= 0} />
        <Metric label="Ready" value={String(ready)} muted />
      </div>
    </Link>
  );
}

function Metric({
  label,
  value,
  delta,
  trend,
  muted,
}: {
  label: string;
  value: string;
  delta?: number;
  trend?: boolean;
  muted?: boolean;
}) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-[0.1em] text-ink-3">{label}</div>
      <div className="mt-0.5 flex items-baseline gap-1.5">
        <span className="tabular text-[15px] font-medium text-ink">{value}</span>
        {delta !== undefined && !muted && (
          <span className={`tabular text-[11px] ${trend ? "text-emerald" : "text-rose"}`}>
            {trend ? "+" : ""}
            {delta}
          </span>
        )}
      </div>
    </div>
  );
}
