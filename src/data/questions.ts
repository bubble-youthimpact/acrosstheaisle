/** Assessment questions. Stage 1 sorts personality preferences; stage 2 records governance preferences. */

export type Dimension = "EI" | "SN" | "TF" | "JP";

export interface PersonalityQuestion {
  readonly id: string;
  readonly dimension: Dimension;
  readonly prompt: string;
  /** Option A maps to the first letter of the dimension, option B to the second. */
  readonly a: string;
  readonly b: string;
}

export interface LeadershipQuestion {
  readonly id: string;
  readonly theme: string;
  readonly prompt: string;
  readonly a: string;
  readonly b: string;
  readonly aLabel: string;
  readonly bLabel: string;
}

export const PERSONALITY_QUESTIONS: ReadonlyArray<PersonalityQuestion> = [
  { id: "p1", dimension: "EI", prompt: "After a long week of school or work, you recharge by…", a: "Meeting friends or joining a group activity.", b: "Spending quiet time alone or with one close friend." },
  { id: "p2", dimension: "SN", prompt: "When you learn something new, you prefer…", a: "Concrete facts, examples and step-by-step detail.", b: "The big idea first, and how it connects to other ideas." },
  { id: "p3", dimension: "TF", prompt: "A friend asks for advice on a hard choice. You focus first on…", a: "Weighing the pros and cons logically.", b: "How each option will affect the people involved." },
  { id: "p4", dimension: "JP", prompt: "For a group project, you would rather…", a: "Agree a clear plan and deadlines early.", b: "Keep options open and adapt as you go." },
  { id: "p5", dimension: "EI", prompt: "In a class discussion, you usually…", a: "Think out loud and speak up early.", b: "Think things through before you speak." },
  { id: "p6", dimension: "SN", prompt: "You trust ideas more when they are…", a: "Proven by experience and evidence.", b: "Original and full of future possibilities." },
  { id: "p7", dimension: "TF", prompt: "When a rule seems unfair to someone, you…", a: "Apply it consistently; fairness means the same rule for everyone.", b: "Look for an exception that respects the person's situation." },
  { id: "p8", dimension: "JP", prompt: "On a free weekend, you prefer to…", a: "Have a plan for what you will do.", b: "See what comes up and decide on the spot." },
  { id: "p9", dimension: "EI", prompt: "At an event where you know few people, you…", a: "Introduce yourself to several new people.", b: "Stay with the people you already know." },
  { id: "p10", dimension: "SN", prompt: "When reading a story, you notice most…", a: "The details of what actually happens.", b: "The themes, symbols and hidden meanings." },
  { id: "p11", dimension: "TF", prompt: "You feel most proud when people describe you as…", a: "Fair, logical and competent.", b: "Kind, understanding and supportive." },
  { id: "p12", dimension: "JP", prompt: "Unfinished tasks make you feel…", a: "Uneasy until they are done.", b: "Fine; you finish them when the timing feels right." },
];

export const LEADERSHIP_QUESTIONS: ReadonlyArray<LeadershipQuestion> = [
  { id: "l1", theme: "Decision-making", prompt: "Facing a major national decision, a leader should…", a: "Consult widely before deciding.", b: "Decide quickly and take personal responsibility.", aLabel: "Consultative", bLabel: "Decisive" },
  { id: "l2", theme: "Pace of change", prompt: "When a country needs change, it is better to…", a: "Reform gradually so institutions can adapt.", b: "Transform things boldly and quickly.", aLabel: "Gradual", bLabel: "Rapid" },
  { id: "l3", theme: "Power", prompt: "To get things done, a leader should…", a: "Share power with parliaments, courts and local leaders.", b: "Concentrate authority so plans are carried out.", aLabel: "Shared power", bLabel: "Central authority" },
  { id: "l4", theme: "Opponents", prompt: "Toward political opponents, a leader should mostly…", a: "Seek reconciliation and common ground.", b: "Confront them firmly when they block progress.", aLabel: "Reconcile", bLabel: "Confront" },
  { id: "l5", theme: "Communication", prompt: "The most important way to lead the public is…", a: "Inspiring speeches and a clear vision.", b: "Quiet, steady delivery of results.", aLabel: "Inspire", bLabel: "Deliver" },
  { id: "l6", theme: "Crisis", prompt: "In a sudden crisis, a leader should…", a: "Move carefully and avoid risky experiments.", b: "Act boldly and try new approaches.", aLabel: "Cautious", bLabel: "Bold" },
  { id: "l7", theme: "Priorities", prompt: "When they conflict, a government should prioritise…", a: "Individual rights and freedoms.", b: "Public order and collective stability.", aLabel: "Rights first", bLabel: "Order first" },
  { id: "l8", theme: "International", prompt: "In world affairs, a country is stronger when it…", a: "Builds alliances and cooperation.", b: "Relies on its own strength and self-reliance.", aLabel: "Alliances", bLabel: "Self-reliance" },
  { id: "l9", theme: "Rules", prompt: "When old systems hold a country back, a leader should…", a: "Work within existing rules and change them lawfully.", b: "Break with the old system if necessary.", aLabel: "Within the rules", bLabel: "Break with the system" },
  { id: "l10", theme: "Leadership role", prompt: "The leader's own role should be to…", a: "Be the visible face and symbol of the nation.", b: "Empower a capable team and stay in the background.", aLabel: "Visible figurehead", bLabel: "Team-centred" },
];
