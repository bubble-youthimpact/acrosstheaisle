import type { LucideIcon } from "lucide-react";

import { Link } from "@tanstack/react-router";

import { useT } from "@/i18n/LangContext";
import { isNative } from "@/native/shell";

import { MENU_LIST, MenuRow } from "./MenuRow";

export interface ResourceItem {
  readonly to: "/civic-education" | "/timelines" | "/compare" | "/discussion" | "/workshops" | "/about";
  readonly icon: LucideIcon;
  readonly title: readonly [string, string];
  readonly text: readonly [string, string];
}

/** Boxes on the website, a tappable list in the app. */
export function ResourceLinks({ items, className = "mt-10" }: { readonly items: ReadonlyArray<ResourceItem>; readonly className?: string }): React.JSX.Element {
  const t = useT();
  if (isNative) {
    return (
      <ul className={`mt-6 ${MENU_LIST}`}>
        {items.map((item) => (
          <li key={item.to}>
            <Link to={item.to}><MenuRow icon={item.icon} title={t(item.title[0], item.title[1])} text={t(item.text[0], item.text[1])} /></Link>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <div className={`${className} grid gap-5 sm:grid-cols-2 lg:grid-cols-3`}>
      {items.map((item) => (
        <Link key={item.to} to={item.to} className="group rounded-lg border border-border bg-card p-6 transition-colors hover:border-accent">
          <item.icon className="size-6 text-accent" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-semibold group-hover:underline">{t(item.title[0], item.title[1])}</h3>
          <p className="mt-1 text-muted-foreground">{t(item.text[0], item.text[1])}</p>
        </Link>
      ))}
    </div>
  );
}
