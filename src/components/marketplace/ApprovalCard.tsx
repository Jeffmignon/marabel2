"use client";

import { findBrand, findSkill, type InboxEvent } from "@/data/marketplace";
import { StatusPill } from "./StatusPill";

export function ApprovalCard({ event }: { event: InboxEvent }) {
  const brand = event.brandId ? findBrand(event.brandId) : null;
  const skill = event.skillId ? findSkill(event.skillId) : null;

  const isRequest = event.kind === "subscription_request";

  return (
    <article className="border border-line bg-paper">
      <div className="flex items-start justify-between border-b border-line px-5 py-3">
        <div className="flex flex-col">
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-3">
            {event.kind.replace("_", " ")}
          </div>
          <div className="mt-1 text-[14px] text-ink">{event.message}</div>
        </div>
        <div className="flex items-center gap-2">
          {!event.read ? <StatusPill tone="ink">New</StatusPill> : null}
          <span className="tabular text-[11px] text-ink-3">{event.createdAt}</span>
        </div>
      </div>

      {brand || skill ? (
        <div className="grid grid-cols-2 gap-px bg-line">
          {brand ? (
            <div className="bg-paper p-4">
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                Brand
              </div>
              <div className="mt-1 text-[13px] text-ink">{brand.name}</div>
              <div className="text-[11px] text-ink-3">
                {brand.category} · {brand.verified ? "Verified" : "Unverified"}
              </div>
            </div>
          ) : null}
          {skill ? (
            <div className="bg-paper p-4">
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                Skill
              </div>
              <div className="mt-1 text-[13px] text-ink">{skill.name}</div>
              <div className="text-[11px] text-ink-3">{skill.category}</div>
            </div>
          ) : null}
        </div>
      ) : null}

      {isRequest ? (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-3">
          <div className="text-[12px] text-ink-2">
            Intended use will be reviewed alongside the brand profile.
          </div>
          <div className="flex items-center gap-2">
            <button className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
              Refuse
            </button>
            <button className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
              Approve this skill only
            </button>
            <button className="border border-accent bg-accent px-3 py-1.5 text-[12px] text-white hover:bg-accent-soft">
              Approve
            </button>
          </div>
        </div>
      ) : null}
    </article>
  );
}
