import type { LucideIcon } from "lucide-react";

import { GraduationCap, House, Library, Menu, SquareCheckBig } from "lucide-react";

export interface Tab {
  readonly to: "/" | "/quiz" | "/leaders" | "/learn" | "/more";
  readonly icon: LucideIcon;
  readonly en: string;
  readonly ko: string;
  /** Pages that keep this tab lit. */
  readonly owns: ReadonlyArray<string>;
}

export const TABS: ReadonlyArray<Tab> = [
  { to: "/", icon: House, en: "Home", ko: "홈", owns: [] },
  { to: "/quiz", icon: SquareCheckBig, en: "Quiz", ko: "검사", owns: ["/results"] },
  { to: "/leaders", icon: Library, en: "Leaders", ko: "지도자", owns: ["/leaders/", "/compare"] },
  { to: "/learn", icon: GraduationCap, en: "Learn", ko: "배우기", owns: ["/civic-education", "/timelines", "/discussion", "/workshops"] },
  { to: "/more", icon: Menu, en: "More", ko: "더보기", owns: ["/saved", "/about", "/feedback", "/privacy", "/credits"] },
];

/** Menu shown across the top of the website on a wide screen, where there is no bottom bar. */
export const WIDE_NAV = [
  { to: "/quiz", en: "Assessment", ko: "검사" },
  { to: "/leaders", en: "Leaders", ko: "지도자" },
  { to: "/compare", en: "Compare", ko: "비교" },
  { to: "/timelines", en: "Timelines", ko: "연표" },
  { to: "/learn", en: "Learn", ko: "배우기" },
  { to: "/saved", en: "Saved", ko: "저장한 항목" },
  { to: "/about", en: "How it works", ko: "방법론" },
] as const;
