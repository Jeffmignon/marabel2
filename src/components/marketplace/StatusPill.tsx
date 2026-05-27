type Tone = "neutral" | "amber" | "emerald" | "rose" | "ink";

const tones: Record<Tone, string> = {
  neutral: "bg-veil text-ink border-line",
  amber: "bg-amber-tint text-amber border-amber/30",
  emerald: "bg-emerald-tint text-emerald border-emerald/30",
  rose: "bg-rose-tint text-rose border-rose/30",
  ink: "bg-accent-tint text-accent border-accent/20",
};

export function StatusPill({
  tone = "neutral",
  children,
}: {
  tone?: Tone;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2 py-1 text-[12px] font-medium ${tones[tone]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full bg-current opacity-70`} />
      {children}
    </span>
  );
}
