export function KpiTile({
  label,
  value,
  delta,
  hint,
}: {
  label: string;
  value: string;
  delta?: string;
  hint?: string;
}) {
  return (
    <div className="border border-line bg-paper p-5">
      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        {label}
      </div>
      <div className="mt-3 tabular text-[28px] font-medium leading-none tracking-tight text-ink">
        {value}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        {delta ? (
          <span className="tabular text-[12px] text-ink-2">{delta}</span>
        ) : null}
        {hint ? <span className="text-[12px] text-ink-2">{hint}</span> : null}
      </div>
    </div>
  );
}
