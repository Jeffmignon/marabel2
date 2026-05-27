export function ExpertiseStatement({ children }: { children: React.ReactNode }) {
  return (
    <section className="border-l-2 border-accent bg-paper py-4 pl-5 pr-4">
      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        Expertise statement
      </div>
      <p
        className="mt-2 text-[17px] leading-[1.5] text-ink"
        style={{ fontFamily: "Georgia, 'Spectral', serif" }}
      >
        {children}
      </p>
    </section>
  );
}
