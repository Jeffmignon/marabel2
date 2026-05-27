"use client";

import Link from "next/link";
import { use } from "react";
import { notFound } from "next/navigation";
import { SKILLS, findAuthorByHandle } from "@/data/marketplace";
import { AuthorAvatar } from "@/components/marketplace/AuthorAvatar";
import { SkillCard } from "@/components/marketplace/SkillCard";

export default function AuthorPublicProfilePage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = use(params);
  const author = findAuthorByHandle(handle);
  if (!author) return notFound();

  const authorSkills = SKILLS.filter(
    (s) => s.authorId === author.id && s.status === "public",
  );

  return (
    <div className="mx-auto h-full max-w-[1280px] overflow-y-auto px-8 py-10">
      <Link
        href="/marketplace"
        className="text-[12px] text-ink-3 hover:text-ink"
      >
        ← Marketplace
      </Link>

      <header className="mt-4 grid grid-cols-1 gap-8 border-b border-line pb-10 lg:grid-cols-[auto_1fr]">
        <AuthorAvatar
          initials={author.initials}
          photoUrl={author.photoUrl}
          size={140}
        />
        <div>
          <div className="text-[11px] uppercase tracking-[0.18em] text-ink-3">
            Author
            {author.verified ? <span className="ml-2 text-emerald">Verified by Marabel</span> : null}
          </div>
          <h1 className="mt-3 text-[34px] font-medium leading-[1.1] tracking-tight text-ink">
            {author.name}
          </h1>
          <div className="mt-2 text-[14px] text-ink-2">{author.headline}</div>
          <p
            className="mt-5 max-w-[640px] text-[15px] leading-[1.65] text-ink"
            style={{ fontFamily: "Georgia, 'Spectral', serif" }}
          >
            {author.bio}
          </p>
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {author.credentials.map((c) => (
              <li
                key={c}
                className="border border-line bg-veil px-2 py-1 text-[12px] text-ink-2"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <section className="mt-10">
        <div className="mb-4 flex items-baseline gap-3">
          <h2 className="text-[11px] uppercase tracking-[0.14em] text-ink-3">
            Skills from {author.name}
          </h2>
          <span className="tabular text-[11px] text-ink-3">
            {authorSkills.length}
          </span>
        </div>
        {authorSkills.length > 0 ? (
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-line bg-line pb-16 md:grid-cols-2 lg:grid-cols-3">
            {authorSkills.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
          </div>
        ) : (
          <p className="text-[13px] text-ink-2">No public skills yet.</p>
        )}
      </section>
    </div>
  );
}
