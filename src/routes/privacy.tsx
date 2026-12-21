import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHeader } from "@/components/site/PageHeader";
import { POLICY } from "@/data/privacy";
import { useLang, useT } from "@/i18n/LangContext";
import { localMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: ({ match }) => localMeta(match.context.lang, ["Privacy Policy", "What Across the Aisle keeps on your device and what it sends."], ["개인정보 처리방침", "Across the Aisle이 기기에 저장하는 정보와 전송하는 정보."]),
  component: Privacy,
});

function Privacy(): React.JSX.Element {
  const t = useT();
  const policy = POLICY[useLang()];
  return (
    <>
      <PageHeader eyebrow={t("Privacy", "개인정보")} title={policy.title}>
        {t("What Across the Aisle keeps on your device, and what is sent when you use it.", "Across the Aisle이 기기에 저장하는 정보와 이용할 때 전송되는 정보입니다.")}
      </PageHeader>
      <div className="mx-auto max-w-3xl px-5 py-6">
        <p className="text-sm text-muted-foreground">{policy.updated}</p>
        {policy.sections.map(([heading, paragraphs]) => (
          <section key={heading} className="border-t border-border py-10 first-of-type:border-t-0 first-of-type:pt-6 app:max-md:py-6">
            <h2 className="text-3xl font-semibold app:max-md:text-2xl">{heading}</h2>
            <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">{paragraphs.map((text) => <p key={text}>{text}</p>)}</div>
          </section>
        ))}
        <p><Link to="/feedback" className="font-medium text-accent underline">{t("Open the feedback form", "의견 양식 열기")}</Link></p>
      </div>
    </>
  );
}
