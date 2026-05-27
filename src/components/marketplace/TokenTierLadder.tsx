"use client";

import {
  type PackageId,
  type TokenTierId,
  TOKEN_TIER_DELTAS,
  PACKAGES,
  formatUSD,
} from "@/data/marketplace";

export function TokenTierLadder({
  selectedPackage,
  selectedTier,
  onSelectTier,
  compact = false,
}: {
  selectedPackage: PackageId;
  selectedTier?: TokenTierId;
  onSelectTier?: (tier: TokenTierId) => void;
  compact?: boolean;
}) {
  const pkg = PACKAGES.find((p) => p.id === selectedPackage)!;
  const tiers: TokenTierId[] = ["10M", "25M", "50M"];

  if (compact) {
    return (
      <div className="flex flex-col">
        <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Token allowance
        </div>
        <div className="mt-3 flex flex-col gap-2">
          {tiers.map((t) => {
            const delta = TOKEN_TIER_DELTAS[selectedPackage][t];
            const total = pkg.basePrice + delta;
            const isSelected = selectedTier === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onSelectTier?.(t)}
                className={`flex items-center justify-between border bg-paper px-3 py-2.5 text-left transition-colors ${
                  isSelected
                    ? "border-accent ring-1 ring-accent"
                    : "border-line hover:bg-veil"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className={`h-3 w-3 rounded-full border ${
                      isSelected ? "border-accent bg-accent" : "border-line-2"
                    }`}
                  />
                  <span className="tabular text-[13px] text-ink">{t}</span>
                  <span className="text-[11px] text-ink-3">
                    {t === "10M" ? "Included" : "Upgrade"}
                  </span>
                </div>
                <span className="tabular text-[13px] text-ink">
                  {formatUSD(total)}
                  <span className="text-ink-3">/mo</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="border border-line">
      <div className="grid grid-cols-4 border-b border-line bg-chrome">
        <Cell head>Tier</Cell>
        {PACKAGES.map((p) => (
          <Cell head key={p.id} accent={p.id === selectedPackage}>
            {p.name}
          </Cell>
        ))}
      </div>
      {tiers.map((t) => (
        <div key={t} className="grid grid-cols-4 border-b border-line last:border-b-0">
          <Cell>
            <span className="tabular">{t}</span>
            <span className="ml-2 text-[11px] text-ink-3">
              {t === "10M" ? "Included" : "Upgrade"}
            </span>
          </Cell>
          {PACKAGES.map((p) => {
            const total = p.basePrice + TOKEN_TIER_DELTAS[p.id][t];
            return (
              <Cell key={p.id} accent={p.id === selectedPackage}>
                <span className="tabular text-ink">{formatUSD(total)}</span>
                <span className="text-ink-3">/mo</span>
              </Cell>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Cell({
  children,
  head,
  accent,
}: {
  children: React.ReactNode;
  head?: boolean;
  accent?: boolean;
}) {
  const base = "px-4 py-3 text-[13px] flex items-center gap-1.5";
  const headCls = head ? "text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2" : "text-ink";
  const accentCls = accent ? "bg-accent-tint/40" : "";
  return <div className={`${base} ${headCls} ${accentCls}`}>{children}</div>;
}
