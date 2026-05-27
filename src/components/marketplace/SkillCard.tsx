import Link from "next/link";
import { type Skill, findAuthor, formatUSD } from "@/data/marketplace";
import { SkillTypeTag } from "./SkillTypeTag";
import { AuthorAvatar } from "./AuthorAvatar";

export function SkillCard({ skill }: { skill: Skill }) {
  const author = findAuthor(skill.authorId);
  if (!author) return null;

  const indexedSources = skill.sources.filter((s) => s.state === "indexed").length;

  return (
    <Link
      href={`/marketplace/skills/${skill.slug}`}
      className="group flex flex-col justify-between border border-line bg-paper p-6 transition-colors hover:bg-veil"
      style={{ minHeight: 280 }}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <SkillTypeTag />
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            {skill.category}
          </div>
        </div>

        <div className="mt-5 text-[20px] font-medium leading-tight tracking-tight text-ink">
          {skill.name}
        </div>

        <p className="mt-3 line-clamp-3 text-[14px] leading-[1.55] text-ink-2">
          {skill.expertise}
        </p>
      </div>

      <div className="mt-6 flex items-end justify-between border-t border-line pt-4">
        <div className="flex items-center gap-2.5">
          <AuthorAvatar
            initials={author.initials}
            photoUrl={author.photoUrl}
            size={32}
          />
          <div className="flex flex-col">
            <span className="text-[13px] text-ink">{author.name}</span>
            <span className="text-[12px] text-ink-2">
              {indexedSources} indexed source{indexedSources === 1 ? "" : "s"}
            </span>
          </div>
        </div>
        <div className="text-right">
          <div className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-2">
            From
          </div>
          <div className="tabular text-[15px] text-ink">
            {formatUSD(skill.pricing.basePrice)}
            <span className="text-ink-2">/mo</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
