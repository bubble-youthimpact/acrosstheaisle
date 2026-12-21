import { Link } from "@tanstack/react-router";

import type { Leader } from "@/data/leaders";

import { label, localizeLeader } from "@/data/localize";
import { useLang } from "@/i18n/LangContext";

import { isNative } from "@/native/shell";

import { FavoriteButton } from "./FavoriteButton";
import { Portrait } from "./Portrait";

interface LeaderCardProps {
  readonly leader: Leader;
  /** In the app: portrait, name and country only, for two-column lists. */
  readonly compact?: boolean;
}

export function LeaderCard({ leader: source, compact = false }: LeaderCardProps): React.JSX.Element {
  const lang = useLang();
  const leader = localizeLeader(source, lang);
  const small = compact && isNative;
  return (
    <article className="relative h-full">
      <Link
        to="/leaders/$slug"
        params={{ slug: leader.slug }}
        className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card shadow-card transition-shadow hover:shadow-lg"
      >
        <Portrait src={leader.portrait} name={leader.name} className="aspect-[4/5]" />
        {small ? (
          <div className="p-3">
            <h3 className="text-lg font-semibold leading-snug">{leader.name}</h3>
            <p className="mt-0.5 text-sm text-muted-foreground">{leader.country}</p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col p-5">
            <p className="eyebrow">{leader.country}</p>
            <h3 className="mt-1 text-xl font-semibold">{leader.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              {leader.office} · {leader.yearsInOffice}
            </p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed">{leader.summary}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {leader.styles.map((style) => (
                <span key={style} className="rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-foreground">
                  {label(style, lang)}
                </span>
              ))}
            </div>
          </div>
        )}
      </Link>
      {isNative && <FavoriteButton slug={leader.slug} name={leader.name} className="absolute right-2 top-2" />}
    </article>
  );
}
