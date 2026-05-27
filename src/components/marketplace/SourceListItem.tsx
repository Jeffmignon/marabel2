import { type Source } from "@/data/marketplace";

const kindLabel: Record<Source["kind"], string> = {
  book: "Book",
  pdf: "PDF",
  article: "Articles",
  url: "URL",
  doc: "Document",
};

const stateLabel: Record<Source["state"], { label: string; tone: string }> = {
  indexed: { label: "Indexed", tone: "text-emerald" },
  processing: { label: "Processing", tone: "text-amber" },
  error: { label: "Error", tone: "text-rose" },
};

export function SourceListItem({
  source,
  selectable = false,
  selected = false,
  onToggle,
}: {
  source: Source;
  selectable?: boolean;
  selected?: boolean;
  onToggle?: (id: string) => void;
}) {
  const state = stateLabel[source.state];

  return (
    <div
      className={`grid grid-cols-[24px_1fr_120px_120px_80px] items-center gap-3 border-b border-line px-4 py-3 last:border-b-0 ${
        selectable ? "cursor-pointer hover:bg-chrome" : ""
      }`}
      onClick={() => selectable && onToggle?.(source.id)}
    >
      <div>
        {selectable ? (
          <input
            type="checkbox"
            checked={selected}
            readOnly
            className="h-3 w-3 accent-accent"
          />
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-ink-3" aria-hidden />
        )}
      </div>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-[13px] text-ink">{source.title}</span>
        <span className="text-[11px] text-ink-3">
          {source.pages ? `${source.pages} pp · ` : ""}Added {source.addedAt}
        </span>
      </div>
      <div className="text-[12px] text-ink-2">{kindLabel[source.kind]}</div>
      <div className={`text-[12px] ${state.tone}`}>{state.label}</div>
      <div className="text-right text-[11px] text-ink-3">
        {source.licensed ? "Licensed" : "Unlicensed"}
      </div>
    </div>
  );
}
