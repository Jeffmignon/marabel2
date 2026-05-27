"use client";

import { useState } from "react";
import { INBOX } from "@/data/marketplace";
import { ApprovalCard } from "@/components/marketplace/ApprovalCard";

export default function InboxPage() {
  const [filter, setFilter] = useState<"all" | "unread" | "requests">("all");
  const events = INBOX.filter((e) => {
    if (filter === "unread") return !e.read;
    if (filter === "requests") return e.kind === "subscription_request";
    return true;
  });

  return (
    <div className="mx-auto h-full max-w-[920px] overflow-y-auto px-10 py-12">
      <header className="mb-8">
        <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
          Inbox
        </div>
        <h1 className="mt-3 text-[32px] font-medium tracking-tight text-ink">
          Subscription requests & notifications
        </h1>
        <p className="mt-3 text-[14px] text-ink-2">
          Approve or refuse brand access — per skill, or across all your
          skills.
        </p>
      </header>

      <div className="mb-4 flex items-center gap-1">
        {(["all", "unread", "requests"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`border px-2.5 py-1 text-[12px] capitalize ${
              filter === f
                ? "border-accent bg-accent-tint text-accent"
                : "border-line text-ink-2 hover:bg-veil"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-3 pb-16">
        {events.map((e) => (
          <ApprovalCard key={e.id} event={e} />
        ))}
      </div>
    </div>
  );
}
