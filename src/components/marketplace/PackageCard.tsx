"use client";

import { type PackageId, formatUSD } from "@/data/marketplace";

export interface PackageCardProps {
  id: PackageId;
  name: string;
  tagline: string;
  basePrice: number;
  selected?: boolean;
  onSelect?: (id: PackageId) => void;
}

export function PackageCard({
  id,
  name,
  tagline,
  basePrice,
  selected,
  onSelect,
}: PackageCardProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(id)}
      className={`flex flex-col items-stretch border bg-paper p-5 text-left transition-colors ${
        selected
          ? "border-accent ring-1 ring-accent"
          : "border-line hover:bg-veil"
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="text-[11px] uppercase tracking-[0.16em] text-ink-3">
          {name}
        </div>
        <span
          aria-hidden
          className={`h-3 w-3 rounded-full border ${
            selected ? "border-accent bg-accent" : "border-line-2 bg-paper"
          }`}
        />
      </div>
      <div className="mt-1 text-[12px] text-ink-2">{tagline}</div>
      <div className="mt-5 flex items-baseline gap-1.5">
        <span className="tabular text-[24px] font-medium tracking-tight text-ink">
          {formatUSD(basePrice)}
        </span>
        <span className="text-[12px] text-ink-3">/ month, base</span>
      </div>
      <div className="mt-1 text-[12px] text-ink-2">Includes 10M tokens / month</div>
    </button>
  );
}
