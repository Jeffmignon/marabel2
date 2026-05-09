"use client";

import type { DocSection, Issue, Newsletter } from "@/context/WorkspaceContext";
import { EditableText } from "./EditableText";
import { Download } from "./Icons";
import { downloadIssueAsDoc } from "@/lib/exportDoc";

interface IssueDocumentProps {
  newsletter: Newsletter;
  issue: Issue;
  sections: DocSection[];
  onSectionsChange: (next: DocSection[]) => void;
  readOnly?: boolean;
}

export function IssueDocument({
  newsletter,
  issue,
  sections,
  onSectionsChange,
  readOnly,
}: IssueDocumentProps) {
  const isEmpty = sections.length === 0;

  function updateSection(id: string, patch: Partial<DocSection>) {
    onSectionsChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }

  function updateParagraph(sectionId: string, paragraphId: string, body: string) {
    onSectionsChange(
      sections.map((s) =>
        s.id !== sectionId
          ? s
          : { ...s, paragraphs: s.paragraphs.map((p) => (p.id === paragraphId ? { ...p, body } : p)) },
      ),
    );
  }

  return (
    <main className="flex h-full min-w-0 flex-1 flex-col bg-paper">
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-line px-6">
        <div className="flex items-baseline gap-3">
          <span className="text-[14px] font-medium text-ink">{issue.name}</span>
          <span className="text-[12px] text-ink-3">·</span>
          <span className="text-[12px] text-ink-2">
            sends {issue.date ?? "—"} &middot; {newsletter.schedule.timezone.replace(/_/g, " ")}
          </span>
          {!isEmpty && !readOnly && (
            <span className="ml-2 text-[11px] text-ink-3">click any text to edit</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => downloadIssueAsDoc(newsletter, issue, sections)}
            disabled={isEmpty}
            className="inline-flex items-center gap-1.5 border border-line bg-paper px-2.5 py-1 text-[12px] text-ink-2 transition-colors hover:bg-veil hover:text-ink disabled:opacity-40 disabled:hover:bg-paper disabled:hover:text-ink-2"
            title={isEmpty ? "Nothing to download yet" : "Download as Word document"}
          >
            <Download width={12} height={12} />
            Download
          </button>
          <StatusPill status={issue.status} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {isEmpty ? (
          <EmptyDocumentState newsletter={newsletter} issue={issue} readOnly={readOnly} />
        ) : (
          <article className="mx-auto max-w-[680px] px-8 py-12">
            <header className="mb-12">
              <div className="text-[11px] uppercase tracking-[0.16em] text-ink-3">
                {newsletter.name}
              </div>
              <h1 className="mt-2 text-[36px] font-medium leading-[1.1] tracking-tight text-ink">
                {issue.name}
              </h1>
              <div className="mt-3 text-[13px] text-ink-2">
                {readOnly
                  ? `Published ${issue.date}`
                  : "Drafted by Marabel · last updated 2 minutes ago"}
              </div>
            </header>

            {sections.map((s) => (
              <section key={s.id} className="mb-14">
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-px w-6 bg-ink-3" />
                  {readOnly ? (
                    <span className="text-[10px] uppercase tracking-[0.18em] text-ink-3">
                      {s.label}
                    </span>
                  ) : (
                    <EditableText
                      value={s.label}
                      onChange={(label) => updateSection(s.id, { label })}
                      className="text-[10px] uppercase tracking-[0.18em] text-ink-3"
                      ariaLabel="Section label"
                    />
                  )}
                </div>
                {readOnly ? (
                  <h2 className="mb-5 text-[24px] font-medium leading-[1.2] tracking-tight text-ink">
                    {s.headline}
                  </h2>
                ) : (
                  <EditableText
                    value={s.headline}
                    onChange={(headline) => updateSection(s.id, { headline })}
                    className="mb-5 text-[24px] font-medium leading-[1.2] tracking-tight text-ink"
                    ariaLabel="Section headline"
                  />
                )}
                <div className="doc-body">
                  {s.paragraphs.map((p) =>
                    readOnly ? (
                      <ReadOnlyParagraph
                        key={p.id}
                        body={p.body}
                        cites={p.cites}
                        sources={s.sources}
                      />
                    ) : (
                      <ParagraphBlock
                        key={p.id}
                        body={p.body}
                        cites={p.cites}
                        sources={s.sources}
                        onChange={(body) => updateParagraph(s.id, p.id, body)}
                      />
                    ),
                  )}
                </div>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-3">
                  {s.sources.map((src) => (
                    <a
                      key={src.id}
                      href="#"
                      className="text-[11px] text-ink-3 hover:text-accent"
                      title={src.url}
                    >
                      <span className="cite mr-1.5">{src.id}</span>
                      {src.name}
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </article>
        )}
      </div>
    </main>
  );
}

function EmptyDocumentState({
  newsletter,
  issue,
  readOnly,
}: {
  newsletter: Newsletter;
  issue: Issue;
  readOnly?: boolean;
}) {
  if (readOnly) {
    return (
      <div className="flex h-full flex-col items-center justify-center px-8 py-16">
        <div className="max-w-[440px] text-center">
          <div className="text-[10px] uppercase tracking-[0.18em] text-ink-3">
            {issue.name}
          </div>
          <h2 className="mt-4 text-[28px] font-medium leading-[1.1] tracking-tight text-ink">
            Published {issue.date}.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-ink-2">
            This issue's body content isn't preserved in this prototype.
          </p>
        </div>
      </div>
    );
  }

  const isFresh =
    newsletter.issues.length <= 1 && newsletter.sourceActivity.length === 0;
  return (
    <div className="flex h-full flex-col items-center justify-center px-8 py-16">
      <div className="max-w-[440px] text-center">
        <div className="text-[10px] uppercase tracking-[0.18em] text-ink-3">{issue.name}</div>
        <h2 className="mt-4 text-[28px] font-medium leading-[1.1] tracking-tight text-ink">
          Blank canvas.
        </h2>
        <p className="mt-4 text-[14px] leading-relaxed text-ink-2">
          {isFresh
            ? `Tell Marabel what ${newsletter.name} is about — audience, voice, the kind of stories you want — and the first draft will assemble here.`
            : "This issue is empty. Add sources or describe what you want covered, and Marabel will start drafting."}
        </p>
        <div className="mt-8 inline-flex items-center gap-1.5 text-[12px] text-ink-3">
          <span>←</span>
          <span>Use the chat on the left</span>
        </div>
      </div>
    </div>
  );
}

function ParagraphBlock({
  body,
  cites,
  sources,
  onChange,
}: {
  body: string;
  cites: number[];
  sources: { id: number; name: string; url: string }[];
  onChange: (next: string) => void;
}) {
  return (
    <p className="relative">
      <EditableText
        value={body}
        onChange={onChange}
        multiline
        className="inline"
        ariaLabel="Paragraph body"
      />
      {cites.map((c) => (
        <span
          key={c}
          className="cite"
          title={sources.find((src) => src.id === c)?.name}
        >
          {c}
        </span>
      ))}
    </p>
  );
}

function ReadOnlyParagraph({
  body,
  cites,
  sources,
}: {
  body: string;
  cites: number[];
  sources: { id: number; name: string; url: string }[];
}) {
  return (
    <p>
      {body}
      {cites.map((c) => (
        <span
          key={c}
          className="cite"
          title={sources.find((src) => src.id === c)?.name}
        >
          {c}
        </span>
      ))}
    </p>
  );
}

function StatusPill({ status }: { status: Issue["status"] }) {
  const map = {
    draft: { label: "Draft", color: "bg-ink-4 text-ink-2" },
    in_progress: { label: "In progress", color: "bg-amber-tint text-amber" },
    published: { label: "Published", color: "bg-emerald-tint text-emerald" },
    archived: { label: "Archived", color: "bg-veil text-ink-3" },
  } as const;
  const v = map[status];
  return (
    <span className={`inline-flex items-center px-2 py-0.5 text-[11px] font-medium ${v.color}`}>
      {v.label}
    </span>
  );
}
