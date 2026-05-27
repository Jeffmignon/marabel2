import { COMMISSION_RATE, formatUSD } from "@/data/marketplace";

export function PayoutBreakdown({
  gross,
  split,
}: {
  gross: number;
  split: { author: number; publisher: number; agent: number };
}) {
  const commission = gross * COMMISSION_RATE;
  const net = gross - commission;
  const toAuthor = (net * split.author) / 100;
  const toPublisher = (net * split.publisher) / 100;
  const toAgent = (net * split.agent) / 100;

  return (
    <div className="border border-line bg-paper">
      <div className="border-b border-line px-5 py-3">
        <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Payout breakdown
        </div>
        <div className="mt-1 tabular text-[18px] text-ink">
          {formatUSD(gross)} gross
        </div>
      </div>
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-2 md:divide-x md:divide-y-0">
        <div className="p-5">
          <Row label="Gross" value={formatUSD(gross)} />
          <Row
            label="Marabel commission"
            value={`− ${formatUSD(commission)}`}
            sub="20%"
          />
          <Row
            label="Net payout"
            value={formatUSD(net)}
            emphasis
          />
        </div>
        <div className="p-5">
          <SplitBar split={split} />
          <div className="mt-4 flex flex-col gap-2">
            <Row
              label={`Author · ${split.author}%`}
              value={formatUSD(toAuthor)}
            />
            {split.publisher > 0 ? (
              <Row
                label={`Publisher · ${split.publisher}%`}
                value={formatUSD(toPublisher)}
              />
            ) : null}
            {split.agent > 0 ? (
              <Row
                label={`Agent · ${split.agent}%`}
                value={formatUSD(toAgent)}
              />
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  sub,
  emphasis,
}: {
  label: string;
  value: string;
  sub?: string;
  emphasis?: boolean;
}) {
  return (
    <div className="flex items-baseline justify-between py-1.5">
      <div className="text-[12px] text-ink-2">
        {label}
        {sub ? <span className="ml-1.5 text-ink-3">{sub}</span> : null}
      </div>
      <div
        className={`tabular ${
          emphasis ? "text-[15px] text-ink" : "text-[13px] text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}

function SplitBar({
  split,
}: {
  split: { author: number; publisher: number; agent: number };
}) {
  return (
    <div className="flex h-2 w-full overflow-hidden border border-line">
      <span
        className="h-full bg-accent"
        style={{ width: `${split.author}%` }}
        title={`Author ${split.author}%`}
      />
      {split.publisher > 0 ? (
        <span
          className="h-full bg-accent-soft"
          style={{ width: `${split.publisher}%` }}
          title={`Publisher ${split.publisher}%`}
        />
      ) : null}
      {split.agent > 0 ? (
        <span
          className="h-full bg-ink-3"
          style={{ width: `${split.agent}%` }}
          title={`Agent ${split.agent}%`}
        />
      ) : null}
    </div>
  );
}
