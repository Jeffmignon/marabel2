import { formatTokens } from "@/data/marketplace";

export function UtilizationBar({
  used,
  allowed,
  showLabel = true,
}: {
  used: number;
  allowed: number;
  showLabel?: boolean;
}) {
  const pct = Math.min(100, allowed === 0 ? 0 : Math.round((used / allowed) * 100));
  const tone =
    pct >= 95
      ? "bg-rose"
      : pct >= 80
      ? "bg-amber"
      : "bg-accent";

  return (
    <div className="flex flex-col gap-1.5">
      {showLabel ? (
        <div className="flex items-baseline justify-between text-[11px]">
          <span className="tabular text-ink">
            {formatTokens(used)}{" "}
            <span className="text-ink-3">/ {formatTokens(allowed)}</span>
          </span>
          <span className="tabular text-ink-3">{pct}%</span>
        </div>
      ) : null}
      <div className="h-1.5 w-full bg-line">
        <div
          className={`h-full ${tone} transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
