import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { rememberLang } from "@/i18n/client-lang";
import { useLang } from "@/i18n/LangContext";

export function LanguageSwitch(): React.JSX.Element {
  const lang = useLang();
  const next = lang === "ko" ? "en" : "ko";
  return (
    <Button
      variant="outline"
      size="sm"
      className="min-h-9 shrink-0 max-[400px]:px-2.5 app:h-9"
      lang={next}
      aria-label={next === "ko" ? "한국어로 보기" : "Switch to English"}
      onClick={() => {
        rememberLang(next);
      }}
    >
      <Languages aria-hidden="true" className="max-[350px]:hidden" />
      {next === "ko" ? "한국어" : "English"}
    </Button>
  );
}
