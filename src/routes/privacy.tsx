import { createFileRoute, Link } from "@tanstack/react-router";

import { POLICY } from "@/data/privacy";
import { useLang, useT } from "@/i18n/LangContext";

export const Route = createFileRoute("/privacy")({ component: Privacy });

function Privacy(): React.JSX.Element {
  const t = useT();
  const policy = POLICY[useLang()];
  return (
    <div className="mx-auto max-w-2xl px-5 py-8">
      <h1 className="text-3xl font-semibold">{policy.title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{policy.updated}</p>
      {policy.sections.map(([heading, paragraphs]) => (
        <section key={heading} className="mt-8">
          <h2 className="text-xl font-semibold">{heading}</h2>
          {paragraphs.map((text) => <p key={text} className="mt-2 leading-relaxed text-muted-foreground">{text}</p>)}
        </section>
      ))}
      <p className="mt-8"><Link to="/feedback" className="font-medium text-accent underline">{t("Open the feedback form", "의견 양식 열기")}</Link></p>
    </div>
  );
}
