export function SkillTypeTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-line bg-veil px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-ink-2 ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-accent" />
      Expertise Skill
    </span>
  );
}
