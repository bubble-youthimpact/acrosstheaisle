import { Scale } from "lucide-react";

import { useT } from "@/i18n/LangContext";
import { HERE } from "@/lib/site";

export function NeutralityNote(): React.JSX.Element {
  const t = useT();
  return (
    <aside className="flex gap-4 rounded-lg border border-accent/30 bg-accent-soft/60 p-5 text-sm leading-relaxed">
      <Scale className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
      <p>
        <strong>{t("Neutrality note:", "중립성 안내:")}</strong>{" "}
        {t(
          `a leadership-style match is not the same as agreeing with a politician's policies. This ${HERE.en} doesn\'t tell you what to believe. Results are illustrative, not diagnostic.`,
          `리더십 유형이 비슷하다는 것이 그 정치인의 정책에 동의한다는 뜻은 아닙니다. 이 ${HERE.ko} 무엇을 믿어야 하는지 말하지 않습니다. 결과는 예시일 뿐 진단이 아닙니다.`,
        )}
      </p>
    </aside>
  );
}
