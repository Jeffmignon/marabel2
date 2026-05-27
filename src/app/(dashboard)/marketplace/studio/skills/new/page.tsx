"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES } from "@/data/marketplace";

const STEPS = ["Define", "Sources", "Review", "Publish"] as const;

export default function NewSkillFlowPage() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [statement, setStatement] = useState("");

  return (
    <div className="mx-auto grid h-full max-w-[1180px] grid-cols-[1fr_360px] gap-10 overflow-y-auto px-10 py-10">
      <main className="flex flex-col">
        <Link
          href="/marketplace/studio/skills"
          className="text-[12px] text-ink-3 hover:text-ink"
        >
          ← Skills
        </Link>

        <h1 className="mt-3 text-[28px] font-medium tracking-tight text-ink">
          Create an expertise skill
        </h1>

        <ol className="mt-6 flex items-center gap-2 border-b border-line pb-4">
          {STEPS.map((label, i) => {
            const active = i === step;
            const done = i < step;
            return (
              <li
                key={label}
                className="flex items-center gap-2 text-[12px]"
                onClick={() => setStep(i)}
                role="button"
              >
                <span
                  className={`tabular flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                    active
                      ? "border-accent bg-accent text-white"
                      : done
                      ? "border-accent text-accent"
                      : "border-line text-ink-3"
                  }`}
                >
                  {i + 1}
                </span>
                <span
                  className={
                    active ? "text-ink" : done ? "text-ink-2" : "text-ink-3"
                  }
                >
                  {label}
                </span>
                {i < STEPS.length - 1 ? (
                  <span className="ml-2 h-px w-8 bg-line" />
                ) : null}
              </li>
            );
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-6">
          {step === 0 ? (
            <>
              <Field label="Skill name">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. American Home Cooking"
                  className="w-full border border-line bg-paper px-3 py-2 text-[14px] text-ink focus:outline-none"
                />
              </Field>
              <Field label="Category">
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border border-line bg-paper px-3 py-2 text-[14px] text-ink"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field
                label="Expertise statement"
                hint="One sentence that describes the knowledge this skill makes available — and what it does not do. This is the contract with subscribing brands."
              >
                <textarea
                  value={statement}
                  onChange={(e) => setStatement(e.target.value)}
                  rows={4}
                  placeholder="Source-grounded expertise on [domain] — [what it informs]. Does not impersonate the author's voice."
                  className="w-full resize-none border border-line bg-paper px-3 py-2 text-[14px] text-ink focus:outline-none"
                />
              </Field>
            </>
          ) : null}

          {step === 1 ? (
            <div className="border border-dashed border-line bg-chrome p-10 text-center">
              <div className="text-[13px] text-ink-2">
                Drop PDF, EPUB, DOCX, or paste URLs.
              </div>
              <div className="mt-1 text-[11px] text-ink-3">
                Each source requires a licensing attestation.
              </div>
              <button className="mt-5 border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
                Upload sources
              </button>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="border border-line bg-paper p-6">
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                Test console
              </div>
              <p className="mt-2 text-[13px] text-ink-2">
                After sources index, you can query the skill and confirm
                citations resolve correctly.
              </p>
              <input
                placeholder="Try a sample query…"
                className="mt-5 w-full border border-line bg-paper px-3 py-2 text-[13px] text-ink"
              />
            </div>
          ) : null}

          {step === 3 ? (
            <div className="border border-line bg-paper p-6">
              <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
                Pre-flight
              </div>
              <ul className="mt-3 flex flex-col gap-2 text-[13px] text-ink-2">
                <li>○ Profile verified</li>
                <li>○ Expertise statement set</li>
                <li>○ ≥1 licensed source indexed</li>
                <li>○ Pricing locked</li>
                <li>○ Sample query passes</li>
              </ul>
              <button className="mt-5 border border-accent bg-accent px-4 py-2 text-[13px] text-white hover:bg-accent-soft">
                Submit for review
              </button>
            </div>
          ) : null}
        </div>

        <div className="mt-10 flex items-center justify-between border-t border-line pt-4">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="text-[12px] text-ink-3 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Back
          </button>
          <button
            onClick={() => setStep(Math.min(STEPS.length - 1, step + 1))}
            disabled={step === STEPS.length - 1}
            className="border border-accent bg-accent px-4 py-2 text-[13px] text-white hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
        </div>
      </main>

      <aside className="sticky top-4 self-start border border-line bg-paper p-5">
        <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
          Preview
        </div>
        <div className="mt-4 border-l-2 border-accent pl-3">
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            Expertise Skill · {category}
          </div>
          <div className="mt-1 text-[16px] font-medium text-ink">
            {name || "Untitled skill"}
          </div>
          <p className="mt-2 text-[12px] leading-[1.5] text-ink-2">
            {statement || "Your expertise statement will appear here."}
          </p>
        </div>
      </aside>
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col">
      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        {label}
      </span>
      {hint ? (
        <span className="mt-1 text-[11px] text-ink-3">{hint}</span>
      ) : null}
      <div className="mt-2">{children}</div>
    </label>
  );
}
