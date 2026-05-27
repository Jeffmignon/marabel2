export function DoesDoesNotBlock({
  does,
  doesNot,
}: {
  does: string[];
  doesNot: string[];
}) {
  return (
    <section className="border border-line bg-chrome">
      <div className="border-b border-line px-6 py-3">
        <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Expertise scope
        </div>
        <div className="mt-1 text-[14px] text-ink">
          What this skill does — and what it does not do.
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <div className="border-line p-6 md:border-r">
          <div className="text-[10px] uppercase tracking-[0.14em] text-emerald">
            Does
          </div>
          <ul className="mt-3 space-y-2">
            {does.map((d) => (
              <li key={d} className="flex gap-2 text-[13px] leading-[1.55] text-ink">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div className="p-6">
          <div className="text-[10px] uppercase tracking-[0.14em] text-rose">
            Does not
          </div>
          <ul className="mt-3 space-y-2">
            {doesNot.map((d) => (
              <li key={d} className="flex gap-2 text-[13px] leading-[1.55] text-ink">
                <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-rose" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
