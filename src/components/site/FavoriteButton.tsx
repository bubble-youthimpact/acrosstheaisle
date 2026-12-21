import { Heart } from "lucide-react";

import { useT } from "@/i18n/LangContext";
import { cn } from "@/lib/utils";
import { tap } from "@/native/shell";
import { toggleFavorite, useAppState } from "@/native/store";

export function FavoriteButton({ slug, name, className }: { readonly slug: string; readonly name: string; readonly className?: string }): React.JSX.Element {
  const t = useT();
  const saved = useAppState().favorites.includes(slug);
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={t(`Save ${name} to favorites`, `${name} 즐겨찾기에 저장`)}
      onClick={() => {
        tap();
        toggleFavorite(slug);
      }}
      className={cn("grid size-11 place-items-center rounded-full bg-card text-foreground shadow-card active:bg-muted", className)}
    >
      <Heart className={cn("size-5", saved && "fill-accent text-accent")} aria-hidden="true" />
    </button>
  );
}
