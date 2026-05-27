"use client";

import { useState } from "react";
import { CURRENT_AUTHOR_ID, findAuthor } from "@/data/marketplace";
import { AuthorAvatar } from "@/components/marketplace/AuthorAvatar";
import { StatusPill } from "@/components/marketplace/StatusPill";

export default function ProfilePage() {
  const author = findAuthor(CURRENT_AUTHOR_ID)!;
  const [name, setName] = useState(author.name);
  const [headline, setHeadline] = useState(author.headline);
  const [bio, setBio] = useState(author.bio);
  const [splitAuthor, setSplitAuthor] = useState(author.payoutSplit.author);
  const [splitPublisher, setSplitPublisher] = useState(
    author.payoutSplit.publisher,
  );
  const [splitAgent, setSplitAgent] = useState(author.payoutSplit.agent);

  const splitTotal = splitAuthor + splitPublisher + splitAgent;
  const splitValid = splitTotal === 100;

  return (
    <div className="mx-auto h-full max-w-[1100px] overflow-y-auto px-10 py-12">
      <header className="mb-10 flex items-end justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
            Profile
          </div>
          <h1 className="mt-3 text-[28px] font-medium tracking-tight text-ink">
            Public author profile
          </h1>
        </div>
        <StatusPill tone="emerald">Verified by Marabel</StatusPill>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <main className="flex flex-col gap-8">
          <section>
            <SectionHead label="Identity" />
            <div className="mt-3 flex flex-col gap-4">
              <Field label="Display name">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-line bg-paper px-3 py-2 text-[14px] text-ink"
                />
              </Field>
              <Field label="Headline">
                <input
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full border border-line bg-paper px-3 py-2 text-[14px] text-ink"
                />
              </Field>
              <Field label="Bio">
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  rows={4}
                  className="w-full resize-none border border-line bg-paper px-3 py-2 text-[14px] leading-[1.55] text-ink"
                />
              </Field>
            </div>
          </section>

          <section>
            <SectionHead label="Credentials" />
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {author.credentials.map((c) => (
                <li
                  key={c}
                  className="border border-line bg-veil px-2 py-1 text-[12px] text-ink-2"
                >
                  {c} ×
                </li>
              ))}
              <li className="border border-dashed border-line px-2 py-1 text-[12px] text-ink-3">
                + Add credential
              </li>
            </ul>
          </section>

          <section>
            <SectionHead label="Payout split" />
            <p className="mt-2 text-[12px] text-ink-2">
              Applied as default to new skills. Each skill can override its
              own split. Must total 100%.
            </p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <SplitField
                label="Author"
                value={splitAuthor}
                onChange={setSplitAuthor}
              />
              <SplitField
                label="Publisher"
                value={splitPublisher}
                onChange={setSplitPublisher}
              />
              <SplitField
                label="Agent"
                value={splitAgent}
                onChange={setSplitAgent}
              />
            </div>
            <div
              className={`mt-3 text-[12px] ${
                splitValid ? "text-emerald" : "text-rose"
              }`}
            >
              Total: {splitTotal}%{splitValid ? " ✓" : " — must equal 100"}
            </div>
          </section>

          <section className="flex items-center justify-end gap-2 border-t border-line pt-4">
            <button className="border border-line bg-paper px-3 py-1.5 text-[12px] text-ink-2 hover:bg-veil">
              Cancel
            </button>
            <button
              disabled={!splitValid}
              className="border border-accent bg-accent px-4 py-2 text-[13px] text-white hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-40"
            >
              Save profile
            </button>
          </section>
        </main>

        <aside className="self-start border border-line bg-paper p-5">
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            Public preview
          </div>
          <div className="mt-4 flex items-center gap-3">
            <AuthorAvatar
              initials={author.initials}
              photoUrl={author.photoUrl}
              size={56}
            />
            <div>
              <div className="text-[15px] font-medium text-ink">{name}</div>
              <div className="text-[12px] text-ink-3">{headline}</div>
            </div>
          </div>
          <p
            className="mt-4 text-[13px] leading-[1.6] text-ink-2"
            style={{ fontFamily: "Georgia, 'Spectral', serif" }}
          >
            {bio}
          </p>
        </aside>
      </div>
    </div>
  );
}

function SectionHead({ label }: { label: string }) {
  return (
    <h2 className="border-b border-line pb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
      {label}
    </h2>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col">
      <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        {label}
      </span>
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

function SplitField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <label className="border border-line bg-paper p-3">
      <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
        {label}
      </div>
      <div className="mt-2 flex items-baseline gap-1">
        <input
          type="number"
          min={0}
          max={100}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="tabular w-full bg-transparent text-[22px] font-medium tracking-tight text-ink focus:outline-none"
        />
        <span className="text-[14px] text-ink-3">%</span>
      </div>
    </label>
  );
}
