import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";

import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/i18n/LangContext";
import { sendFeedback } from "@/lib/feedback";
import { localMeta } from "@/lib/seo";

export const Route = createFileRoute("/feedback")({
  head: ({ match }) =>
    localMeta(
      match.context.lang,
      ["Feedback & suggestions", "Suggest a leader, report an error or tell us how you use Across the Aisle."],
      ["의견과 제안", "지도자를 추천하거나 오류를 알려 주시거나 Across the Aisle을 어떻게 쓰고 계신지 들려주세요."],
    ),
  component: Feedback,
});

const schema = z.object({
  name: z.string().trim().max(100),
  role: z.string(),
  topic: z.string(),
  message: z.string().trim().min(5).max(2000),
});

const formField = z.string();

function field(data: FormData, key: string): string {
  const result = formField.safeParse(data.get(key));
  return result.success ? result.data : "";
}

function Feedback(): React.JSX.Element {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const t = useT();

  async function submit(form: HTMLFormElement): Promise<void> {
    const data = new FormData(form);
    const parsed = schema.safeParse({
      name: field(data, "name"),
      role: field(data, "role"),
      topic: field(data, "topic"),
      message: field(data, "message"),
    });
    if (!parsed.success) {
      setError(t("Please write a message of 5 to 2000 characters.", "메시지를 5자 이상 2000자 이하로 써 주세요."));
      return;
    }
    setError("");
    setBusy(true);
    const { name, role, topic, message } = parsed.data;
    const delivered = await sendFeedback({ name: name === "" ? null : name, role: role === "" ? null : role, topic, message });
    setBusy(false);
    if (delivered) {
      setSent(true);
    } else {
      toast.error(t("Your feedback couldn't be sent. Check your connection and try again.", "의견을 보내지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요."));
    }
  }

  return (
    <>
      <PageHeader eyebrow={t("Feedback & suggestions", "의견과 제안")} title={t("Help us improve", "더 나아지도록 도와주세요")}>
        {t(
          "Spotted an error, want a leader added, or have an idea for teachers? Tell us. Submissions are private.",
          "오류를 발견했거나, 추가했으면 하는 지도자가 있거나, 교사를 위한 아이디어가 있나요? 알려 주세요. 보내신 내용은 공개되지 않습니다.",
        )}
      </PageHeader>
      <div className="mx-auto max-w-2xl px-5 py-12 app:max-md:py-6">
        {sent ? (
          <div className="rounded-lg border border-accent/40 bg-accent-soft/50 p-8 text-center">
            <h2 className="text-2xl font-semibold">{t("Thank you", "감사합니다")}</h2>
            <p className="mt-2 text-muted-foreground">{t("Your feedback has been received.", "의견이 접수되었습니다.")}</p>
            <Button variant="outline" className="mt-5" onClick={() => { setSent(false); }}>{t("Send another", "하나 더 보내기")}</Button>
          </div>
        ) : (
          <form
            className="space-y-5 rounded-lg border border-border bg-card p-7 shadow-card app:max-md:p-5"
            onSubmit={(event) => { event.preventDefault(); void submit(event.currentTarget); }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div><Label htmlFor="name">{t("Name (optional)", "이름 (선택)")}</Label><Input id="name" name="name" maxLength={100} className="mt-1.5" /></div>
              <div>
                <Label htmlFor="role">{t("I am a… (optional)", "저는… (선택)")}</Label>
                <select id="role" name="role" className="mt-1.5 h-9 w-full rounded-md border border-input bg-card px-3 text-sm app:h-11 app:text-base">
                  <option value="">{t("Prefer not to say", "밝히지 않음")}</option><option value="Student">{t("Student", "학생")}</option><option value="Teacher">{t("Teacher", "교사")}</option><option value="Parent">{t("Parent", "학부모")}</option><option value="Other">{t("Other", "기타")}</option>
                </select>
              </div>
            </div>
            <div>
              <Label htmlFor="topic">{t("Topic", "주제")}</Label>
              <select id="topic" name="topic" className="mt-1.5 h-9 w-full rounded-md border border-input bg-card px-3 text-sm app:h-11 app:text-base">
                <option value="general">{t("General feedback", "일반 의견")}</option>
                <option value="correction">{t("Factual correction", "사실 정정")}</option>
                <option value="leader">{t("Suggest a leader", "지도자 추천")}</option>
                <option value="classroom">{t("Classroom use", "수업 활용")}</option>
              </select>
            </div>
            <div><Label htmlFor="message">{t("Message", "메시지")}</Label><Textarea id="message" name="message" rows={6} maxLength={2000} className="mt-1.5" required /></div>
            {error !== "" && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <p className="text-sm text-muted-foreground">{t("Sent to the developer. Please leave out sensitive information.", "개발자에게 전송됩니다. 민감한 정보는 적지 마세요.")} <Link to="/privacy" className="text-accent underline">{t("Privacy policy", "개인정보 처리방침")}</Link></p>
            <Button type="submit" disabled={busy}>{busy ? t("Sending…", "보내는 중…") : t("Send feedback", "의견 보내기")}</Button>
          </form>
        )}
      </div>
    </>
  );
}
