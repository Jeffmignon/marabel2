"use client";

interface Step {
  time: string;
  label: string;
  detail?: string;
  state: "done" | "active" | "queued";
}

const steps: Step[] = [
  { time: "09:42", label: "Read TechCrunch", detail: "3 new articles · AI & Marketing", state: "done" },
  { time: "09:43", label: "Read Forrester Blog", detail: "2 new articles · First-party data", state: "done" },
  { time: "09:44", label: "Drafted headline for The Brief", detail: '"Five AI trends reshaping B2B marketing"', state: "done" },
  { time: "09:45", label: "Checked Brand Voice", detail: "Passed · 2 minor suggestions", state: "done" },
  { time: "09:46", label: "Drafting Field Notes", detail: "Pulling from customer call transcripts", state: "active" },
  { time: "—", label: "Compose Beyond the Stack", state: "queued" },
];

export function AgentTimeline() {
  return (
    <section className="border-t border-line bg-chrome">
      <div className="mx-auto max-w-[680px] px-8 py-8">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-amber" />
            </span>
            <span className="text-[11px] uppercase tracking-[0.14em] text-ink-2">
              Marabel — working
            </span>
          </div>
          <button className="text-[11px] text-ink-3 hover:text-ink-2">Pause</button>
        </div>

        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li key={i} className="flex items-start gap-3 text-[12px]">
              <span className="tabular w-10 shrink-0 pt-px text-ink-3">{s.time}</span>
              <span className="mt-[5px] h-px w-3 shrink-0 bg-line-2" />
              <span className="min-w-0 flex-1">
                <span
                  className={
                    s.state === "queued"
                      ? "text-ink-3"
                      : s.state === "active"
                      ? "font-medium text-ink"
                      : "text-ink-2"
                  }
                >
                  {s.label}
                </span>
                {s.detail && (
                  <span className="ml-2 text-ink-3">— {s.detail}</span>
                )}
              </span>
              <StateMark state={s.state} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StateMark({ state }: { state: Step["state"] }) {
  if (state === "done") return <span className="text-[11px] text-emerald">✓</span>;
  if (state === "active") return <span className="text-[11px] text-amber">●</span>;
  return <span className="text-[11px] text-ink-4">○</span>;
}
