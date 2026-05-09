"use client";

import { useEffect, useRef, useState } from "react";
import type { DocSection, Issue, Newsletter } from "@/context/WorkspaceContext";
import { useWorkspace } from "@/context/WorkspaceContext";

type Role = "marabel" | "user" | "step";

interface Message {
  id: string;
  role: Role;
  body: string;
  detail?: string;
  state?: "done" | "active";
  ts: string;
}

interface ChatPaneProps {
  newsletter: Newsletter;
  issue: Issue;
  width?: number;
  readOnly?: boolean;
}

const initialMessages: Message[] = [
  {
    id: "m1",
    role: "marabel",
    ts: "09:42",
    body: "Morning. I'm working on Issue #12, sending Tuesday. I pulled three new pieces from TechCrunch and Forrester — the Brief is drafted, Field Notes is in progress.",
  },
  { id: "s1", role: "step", ts: "09:43", body: "Read TechCrunch", detail: "3 articles · AI & Marketing", state: "done" },
  { id: "s2", role: "step", ts: "09:44", body: "Drafted The Brief", detail: '"Five AI trends reshaping B2B marketing"', state: "done" },
  { id: "s3", role: "step", ts: "09:45", body: "Checking Brand Voice", detail: "Passed · 2 minor suggestions", state: "done" },
  { id: "s4", role: "step", ts: "09:46", body: "Drafting Field Notes", detail: "Pulling from customer call transcripts", state: "active" },
  {
    id: "m2",
    role: "marabel",
    ts: "09:46",
    body: "Try: \"sharpen the headline\", \"add a section about supply chain\", \"submit for review\", or just edit the document directly.",
  },
];

const quickPrompts = [
  "Sharpen the headline",
  "Add a section about supply chain",
  "Submit for review",
];

const PUNCHY_HEADLINES = [
  "AI just rewrote the B2B marketing playbook",
  "The five AI shifts your CMO can't ignore",
  "Marketing in 2026: ship faster, attribute messier",
  "Your dashboards are lying. AI made them obsolete.",
];

export function ChatPane({ newsletter, issue, width = 380, readOnly }: ChatPaneProps) {
  const {
    updateIssueSections,
    submitForReview,
    approveIssue,
    publishIssue,
  } = useWorkspace();

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, thinking]);

  function appendMarabel(body: string) {
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}-${Math.random()}`,
        role: "marabel",
        ts: nowTs(),
        body,
      },
    ]);
  }

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", body: trimmed, ts: nowTs() },
    ]);
    setInput("");
    setThinking(true);

    setTimeout(() => {
      const reply = handleIntent(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: "marabel",
          ts: nowTs(),
          body: reply,
        },
      ]);
      setThinking(false);
    }, 700);
  }

  function handleIntent(text: string): string {
    if (readOnly) {
      return "This issue is published. Open the in-progress issue to make changes.";
    }
    const t = text.toLowerCase();
    const sections = issue.sections ?? [];
    const totalSteps = newsletter.reviewers.length;
    const step = issue.approvalStep ?? 0;

    // Sharpen the headline
    if (/(sharp|punch|tighter|stronger).*headline|headline.*(sharp|punch|tighter|stronger)/.test(t)) {
      if (sections.length === 0) {
        return "There's no draft yet to sharpen — start with sources or describe the angle.";
      }
      const used = new Set(sections.map((s) => s.headline));
      const next = PUNCHY_HEADLINES.find((h) => !used.has(h)) ?? PUNCHY_HEADLINES[0];
      const updated = [{ ...sections[0], headline: next }, ...sections.slice(1)];
      updateIssueSections(newsletter.id, issue.id, updated);
      return `Swapped The Brief's headline to: "${next}". Want another option?`;
    }

    // Add a section
    const addMatch = t.match(/add (?:a |another )?section (?:about |on |for )?(.+)/i);
    if (addMatch) {
      const topic = addMatch[1].replace(/[.!?]+$/, "").trim();
      const labelTitle = topic
        .split(/\s+/)
        .map((w) => w[0]?.toUpperCase() + w.slice(1))
        .join(" ");
      const newSection: DocSection = {
        id: `s-${Date.now()}`,
        label: labelTitle,
        headline: `Notes on ${topic}`,
        paragraphs: [
          {
            id: `p-${Date.now()}`,
            body: `[Marabel will draft this section about ${topic} from your sources. For now, this is a placeholder you can edit.]`,
            cites: [],
          },
        ],
        sources: [],
      };
      updateIssueSections(newsletter.id, issue.id, [...sections, newSection]);
      return `Added a section "${labelTitle}". Once we have sources covering ${topic}, I'll fill in the body.`;
    }

    // Submit for review
    if (/^submit|submit for review|send for review|kick off review/.test(t)) {
      if (totalSteps === 0) return "There are no reviewers configured yet. Add one in the Studio.";
      if (step > 0) return "This issue is already in review.";
      submitForReview(newsletter.id, issue.id);
      const first = newsletter.reviewers.find((r) => r.step === 1)?.name ?? "the first reviewer";
      return `Submitted for review. ${first.split(" ")[0]} is up first.`;
    }

    // Approve
    if (/^approve|^approved|approve(d)? (it|this)/.test(t)) {
      if (step === 0) return "This issue hasn't been submitted for review yet.";
      if (step > totalSteps) return "Already past final approval — ready to push.";
      approveIssue(newsletter.id, issue.id);
      const next = step + 1;
      if (next > totalSteps) {
        return "Approved by all reviewers. Ready to push to platform.";
      }
      const nextReviewer = newsletter.reviewers.find((r) => r.step === next)?.name ?? "the next reviewer";
      return `Approved. Moved to ${nextReviewer.split(" ")[0]}.`;
    }

    // Push / publish
    if (/^push|publish|send (?:it|to platform)|^send$/.test(t)) {
      if (step <= totalSteps) return "Can't push yet — still in review.";
      if (issue.status === "published") return "This issue is already published.";
      publishIssue(newsletter.id, issue.id);
      return "Pushed to platform. The issue is published.";
    }

    if (/voice|tone|corporate|tighter/.test(t)) {
      return "I'll loosen the tone a notch — shorter sentences, less hedging. (Voice rewrite isn't fully wired yet in this prototype, but the change would land here.)";
    }

    return `Got it. "${text}" — I'll fold that into the next draft pass and flag it in the timeline.`;
  }

  return (
    <aside
      className="flex h-full shrink-0 flex-col border-r border-line bg-paper"
      style={{ width }}
    >
      <div className="flex h-11 shrink-0 items-center justify-between border-b border-line px-4">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
            M
          </span>
          <span className="text-[13px] font-medium text-ink">Marabel</span>
          <span className="ml-1 inline-flex items-center gap-1 rounded-sm bg-amber-tint px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-amber">
            <span className="h-1 w-1 rounded-full bg-amber" />
            {readOnly ? "Read only" : "Working"}
          </span>
        </div>
        <button className="text-[11px] text-ink-3 hover:text-ink-2" title="New thread">
          + New
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-5">
        <div className="mb-4 text-[11px] uppercase tracking-[0.14em] text-ink-3">
          {newsletter.name} · {issue.name}
        </div>

        <ul className="space-y-4">
          {messages.map((m) => (
            <MessageRow key={m.id} m={m} />
          ))}
          {thinking && (
            <li className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
                M
              </span>
              <span className="flex items-center gap-1 pt-1">
                <Dot delay={0} />
                <Dot delay={150} />
                <Dot delay={300} />
              </span>
            </li>
          )}
        </ul>
      </div>

      {!readOnly && (
        <div className="shrink-0 border-t border-line bg-paper">
          <div className="px-4 pt-3">
            <div className="flex flex-wrap gap-1.5">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => send(p)}
                  className="border border-line bg-paper px-2 py-1 text-[11px] text-ink-2 transition-colors hover:border-line-2 hover:bg-veil hover:text-ink"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 px-4 pt-3 pb-4"
          >
            <button
              type="button"
              className="flex h-8 w-8 shrink-0 items-center justify-center text-ink-3 hover:text-ink"
              title="Attach"
            >
              ＋
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              placeholder="Tell Marabel what to change…"
              className="min-h-[36px] flex-1 resize-none border border-line bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-ink-3 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="flex h-8 w-8 shrink-0 items-center justify-center bg-accent text-white transition-opacity disabled:opacity-30"
              title="Send"
            >
              ↑
            </button>
          </form>
        </div>
      )}
    </aside>
  );
}

function MessageRow({ m }: { m: Message }) {
  if (m.role === "step") {
    return (
      <li className="flex items-start gap-3 text-[12px] text-ink-2">
        <span className="tabular w-10 shrink-0 pt-px text-ink-3">{m.ts}</span>
        <span
          className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
            m.state === "active" ? "animate-pulse bg-amber" : "bg-emerald"
          }`}
        />
        <span className="min-w-0 flex-1">
          <span className={m.state === "active" ? "text-ink" : "text-ink-2"}>{m.body}</span>
          {m.detail && <span className="ml-1.5 text-ink-3">— {m.detail}</span>}
        </span>
      </li>
    );
  }

  if (m.role === "user") {
    return (
      <li className="flex items-start gap-3">
        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-line bg-paper text-[10px] font-medium text-ink-2">
          You
        </span>
        <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-ink">{m.body}</p>
      </li>
    );
  }

  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-white">
        M
      </span>
      <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-ink">{m.body}</p>
    </li>
  );
}

function Dot({ delay }: { delay: number }) {
  return (
    <span
      className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-3"
      style={{ animationDelay: `${delay}ms` }}
    />
  );
}

function nowTs() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
