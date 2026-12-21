import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, GitCompare, History, MessagesSquare, Presentation } from "lucide-react";

import { MENU_LIST, MenuRow } from "@/components/site/MenuRow";
import { PageHeader } from "@/components/site/PageHeader";
import { useT } from "@/i18n/LangContext";

export const Route = createFileRoute("/learn")({ component: Learn });

const ITEMS = [
  { to: "/civic-education", icon: BookOpen, title: ["Learn Politics Basics", "정치 기초 배우기"], text: ["15 lessons on government and democracy", "정부와 민주주의에 관한 수업 자료 15개"] },
  { to: "/timelines", icon: History, title: ["Historical timelines", "역사 연표"], text: ["Key moments across eras and regions", "시대와 지역을 넘나드는 주요 사건"] },
  { to: "/compare", icon: GitCompare, title: ["Leadership comparison", "리더십 비교"], text: ["Put two leaders side by side", "두 지도자를 나란히 비교하기"] },
  { to: "/discussion", icon: MessagesSquare, title: ["Discussion questions", "토론 질문"], text: ["Prompts for classrooms and families", "교실과 가정에서 쓸 수 있는 질문"] },
  { to: "/workshops", icon: Presentation, title: ["Workshop materials", "워크숍 자료"], text: ["Lesson outlines you can print", "인쇄할 수 있는 수업 계획"] },
] as const;

function Learn(): React.JSX.Element {
  const t = useT();
  return (
    <>
      <PageHeader eyebrow={t("Educational resources", "교육 자료")} title={t("Learn", "배우기")}>
        {t("For students, teachers and families.", "학생, 교사, 가족을 위한 자료입니다.")}
      </PageHeader>
      <ul className={`mx-5 my-6 ${MENU_LIST}`}>
        {ITEMS.map((item) => (
          <li key={item.to}>
            <Link to={item.to}><MenuRow icon={item.icon} title={t(item.title[0], item.title[1])} text={t(item.text[0], item.text[1])} /></Link>
          </li>
        ))}
      </ul>
    </>
  );
}
