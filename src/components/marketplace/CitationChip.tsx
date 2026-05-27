export function CitationChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-1 inline-flex items-center border border-line bg-veil px-1.5 py-px text-[10px] tabular text-ink-2">
      {children}
    </span>
  );
}
