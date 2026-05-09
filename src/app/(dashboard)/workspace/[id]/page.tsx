"use client";

import { use, useEffect, useState } from "react";
import { notFound, useSearchParams } from "next/navigation";
import Link from "next/link";
import { AppShell } from "@/components/chrome/AppShell";
import { ChatPane } from "@/components/workspace/ChatPane";
import { SourcesPane } from "@/components/workspace/SourcesPane";
import { IssueDocument } from "@/components/workspace/IssueDocument";
import { StudioPane } from "@/components/workspace/StudioPane";
import { PaneRail } from "@/components/workspace/PaneRail";
import { ResizeHandle } from "@/components/workspace/ResizeHandle";
import { ChevronLeft } from "@/components/workspace/Icons";
import { EditableText } from "@/components/workspace/EditableText";
import { useWorkspace } from "@/context/WorkspaceContext";

interface PageProps {
  params: Promise<{ id: string }>;
}

const CHAT_MIN = 300;
const CHAT_MAX = 720;
const CHAT_DEFAULT = 380;
const STORAGE_KEY = "marabel:chatWidth";

export default function WorkspacePage({ params }: PageProps) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const issueParam = searchParams.get("issue");

  const { newsletters, updateIssueSections, renameNewsletter } = useWorkspace();
  const [sourcesOpen, setSourcesOpen] = useState(true);
  const [studioOpen, setStudioOpen] = useState(true);
  const [chatWidth, setChatWidth] = useState(CHAT_DEFAULT);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const n = parseInt(saved, 10);
      if (!isNaN(n) && n >= CHAT_MIN && n <= CHAT_MAX) setChatWidth(n);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, String(chatWidth));
  }, [chatWidth]);

  function startResize(e: React.MouseEvent) {
    e.preventDefault();
    const startX = e.clientX;
    const startWidth = chatWidth;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const onMove = (ev: MouseEvent) => {
      const next = Math.min(CHAT_MAX, Math.max(CHAT_MIN, startWidth + (ev.clientX - startX)));
      setChatWidth(next);
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }

  const newsletter = newsletters.find((nl) => nl.id === id);
  if (!newsletter) return notFound();

  const inProgress =
    newsletter.issues.find((i) => i.status === "in_progress") ?? newsletter.issues[0];
  const requested = issueParam
    ? newsletter.issues.find((i) => i.id === issueParam)
    : null;
  const currentIssue = requested ?? inProgress;
  const isViewingPast = !!requested && requested.id !== inProgress.id;
  const readOnly = isViewingPast || currentIssue.status === "published" || currentIssue.status === "archived";

  return (
    <AppShell
      left={
        <nav className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 border border-line bg-paper px-2.5 py-1 text-[12px] text-ink-2 transition-colors hover:bg-veil hover:text-ink"
          >
            <ChevronLeft width={12} height={12} />
            All newsletters
          </Link>
          <span className="text-ink-4">·</span>
          <EditableText
            value={newsletter.name}
            onChange={(name) => renameNewsletter(newsletter.id, name)}
            className="text-[13px] font-medium text-ink"
            ariaLabel="Newsletter name"
          />
          {isViewingPast && (
            <>
              <span className="text-ink-4">·</span>
              <span className="text-[13px] text-ink-2">{currentIssue.name}</span>
            </>
          )}
        </nav>
      }
      right={
        <span className="hidden text-[12px] text-ink-3 md:inline">
          {readOnly ? `published ${currentIssue.date}` : `next send ${newsletter.nextSend}`}
        </span>
      }
    >
      <div className="flex h-full flex-col">
        {isViewingPast && (
          <div className="flex shrink-0 items-center justify-between border-b border-line bg-amber-tint/40 px-4 py-2 text-[12px]">
            <span className="text-ink">
              Viewing a past issue — read only.
            </span>
            <Link
              href={`/workspace/${newsletter.id}`}
              className="font-medium text-accent hover:underline"
            >
              ← Back to current issue
            </Link>
          </div>
        )}
        <div className="flex flex-1 overflow-hidden">
          {sourcesOpen ? (
            <SourcesPane
              newsletter={newsletter}
              onCollapse={() => setSourcesOpen(false)}
            />
          ) : (
            <PaneRail side="left" label="Sources" onExpand={() => setSourcesOpen(true)} />
          )}
          <ChatPane
            newsletter={newsletter}
            issue={currentIssue}
            width={chatWidth}
            readOnly={readOnly}
          />
          <ResizeHandle onMouseDown={startResize} ariaLabel="Resize chat pane" />
          <IssueDocument
            newsletter={newsletter}
            issue={currentIssue}
            sections={currentIssue.sections ?? []}
            onSectionsChange={(next) =>
              updateIssueSections(newsletter.id, currentIssue.id, next)
            }
            readOnly={readOnly}
          />
          {studioOpen ? (
            <StudioPane
              newsletter={newsletter}
              issue={currentIssue}
              onCollapse={() => setStudioOpen(false)}
            />
          ) : (
            <PaneRail side="right" label="Studio" onExpand={() => setStudioOpen(true)} />
          )}
        </div>
      </div>
    </AppShell>
  );
}
