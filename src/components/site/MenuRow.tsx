import type { LucideIcon } from "lucide-react";

import { ChevronRight } from "lucide-react";

export function MenuRow({ icon: Icon, title, text }: { readonly icon: LucideIcon; readonly title: string; readonly text?: string }): React.JSX.Element {
  return (
    <span className="flex min-h-16 items-center gap-4 px-4 py-3">
      <Icon className="size-5 shrink-0 text-accent" aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{title}</span>
        {text !== undefined && <span className="mt-0.5 block text-sm text-muted-foreground">{text}</span>}
      </span>
      <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
    </span>
  );
}

export const MENU_LIST = "divide-y divide-border overflow-hidden rounded-lg border border-border bg-card [&_a]:block active:[&_a]:bg-muted";
