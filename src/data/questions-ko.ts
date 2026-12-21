/** Korean text for the assessment questions, keyed by question id. */
export interface PersonalityQuestionText {
  readonly prompt: string;
  readonly a: string;
  readonly b: string;
}

export interface LeadershipQuestionText extends PersonalityQuestionText {
  readonly theme: string;
  readonly aLabel: string;
  readonly bLabel: string;
}

export const PERSONALITY_QUESTIONS_KO = {
  p1: { prompt: "학교나 직장에서 긴 한 주를 보낸 뒤, 나는 이렇게 기운을 되찾는다…", a: "친구들을 만나거나 모임 활동에 참여한다.", b: "혼자, 또는 가까운 친구 한 명과 조용한 시간을 보낸다." },
  p2: { prompt: "새로운 것을 배울 때 내가 더 좋아하는 것은…", a: "구체적인 사실과 예시, 단계별 설명.", b: "큰 그림을 먼저 보고, 그것이 다른 생각과 어떻게 이어지는지 아는 것." },
  p3: { prompt: "친구가 어려운 선택을 두고 조언을 구한다. 내가 먼저 살피는 것은…", a: "장단점을 논리적으로 따져 보는 것.", b: "각 선택이 관련된 사람들에게 미칠 영향." },
  p4: { prompt: "모둠 과제를 할 때 나는…", a: "일찍 분명한 계획과 마감일을 정하고 싶다.", b: "여러 가능성을 열어 두고 상황에 맞춰 가고 싶다." },
  p5: { prompt: "수업 토론에서 나는 보통…", a: "말하면서 생각을 정리하고 일찍 발언한다.", b: "충분히 생각한 다음에 말한다." },
  p6: { prompt: "내가 더 믿음이 가는 생각은…", a: "경험과 증거로 입증된 생각.", b: "독창적이고 미래의 가능성이 가득한 생각." },
  p7: { prompt: "어떤 규칙이 누군가에게 불공평해 보일 때 나는…", a: "규칙을 일관되게 적용한다. 공정함이란 모두에게 같은 규칙을 적용하는 것이다.", b: "그 사람의 사정을 존중하는 예외를 찾아본다." },
  p8: { prompt: "한가한 주말에 나는…", a: "무엇을 할지 계획을 세워 두는 편이 좋다.", b: "상황을 보고 그때그때 정하는 편이 좋다." },
  p9: { prompt: "아는 사람이 거의 없는 행사에서 나는…", a: "새로운 사람 여러 명에게 먼저 인사한다.", b: "이미 아는 사람들 곁에 머문다." },
  p10: { prompt: "이야기를 읽을 때 가장 눈에 들어오는 것은…", a: "실제로 일어나는 일의 세부 내용.", b: "주제와 상징, 숨은 의미." },
  p11: { prompt: "사람들이 나를 이렇게 말할 때 가장 뿌듯하다…", a: "공정하고 논리적이며 유능하다.", b: "친절하고 이해심 많으며 힘이 되어 준다." },
  p12: { prompt: "끝내지 못한 일이 있으면 나는…", a: "끝낼 때까지 마음이 불편하다.", b: "괜찮다. 때가 맞을 때 끝내면 된다." },
} satisfies Readonly<Record<string, PersonalityQuestionText>>;

export const LEADERSHIP_QUESTIONS_KO = {
  l1: { theme: "의사 결정", prompt: "국가의 중대한 결정을 앞두고 지도자는…", a: "결정하기 전에 폭넓게 의견을 들어야 한다.", b: "빠르게 결정하고 스스로 책임져야 한다.", aLabel: "협의형", bLabel: "결단형" },
  l2: { theme: "변화의 속도", prompt: "나라에 변화가 필요할 때 더 좋은 방법은…", a: "제도가 적응할 수 있도록 점진적으로 개혁하는 것.", b: "과감하고 빠르게 바꾸는 것.", aLabel: "점진적", bLabel: "급진적" },
  l3: { theme: "권력", prompt: "일을 해내려면 지도자는…", a: "의회, 법원, 지방 지도자와 권력을 나누어야 한다.", b: "계획이 실행되도록 권한을 집중해야 한다.", aLabel: "권력 분산", bLabel: "중앙 집중" },
  l4: { theme: "반대 세력", prompt: "정치적 반대 세력에 대해 지도자는 주로…", a: "화해와 공통점을 찾아야 한다.", b: "발전을 가로막을 때는 단호히 맞서야 한다.", aLabel: "화해", bLabel: "대결" },
  l5: { theme: "소통", prompt: "국민을 이끄는 가장 중요한 방법은…", a: "마음을 움직이는 연설과 분명한 비전.", b: "조용하고 꾸준하게 성과를 내는 것.", aLabel: "영감", bLabel: "성과" },
  l6: { theme: "위기", prompt: "갑작스러운 위기에서 지도자는…", a: "신중하게 움직이고 위험한 실험을 피해야 한다.", b: "과감하게 행동하고 새로운 방법을 시도해야 한다.", aLabel: "신중", bLabel: "과감" },
  l7: { theme: "우선순위", prompt: "둘이 충돌할 때 정부가 우선해야 하는 것은…", a: "개인의 권리와 자유.", b: "공공질서와 공동체의 안정.", aLabel: "권리 우선", bLabel: "질서 우선" },
  l8: { theme: "국제 관계", prompt: "국제 무대에서 나라가 더 강해지는 길은…", a: "동맹과 협력을 쌓는 것.", b: "스스로의 힘과 자립에 의지하는 것.", aLabel: "동맹", bLabel: "자립" },
  l9: { theme: "규칙", prompt: "낡은 제도가 나라의 발목을 잡을 때 지도자는…", a: "기존 규칙 안에서 일하며 합법적으로 바꾸어야 한다.", b: "필요하다면 낡은 제도와 결별해야 한다.", aLabel: "규칙 안에서", bLabel: "체제와 결별" },
  l10: { theme: "지도자의 역할", prompt: "지도자 자신의 역할은…", a: "눈에 보이는 나라의 얼굴이자 상징이 되는 것.", b: "유능한 팀에 힘을 실어 주고 뒤에 머무는 것.", aLabel: "전면의 상징", bLabel: "팀 중심" },
} satisfies Readonly<Record<string, LeadershipQuestionText>>;
