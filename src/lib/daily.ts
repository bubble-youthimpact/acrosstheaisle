import type { Leader } from "@/data/leaders";

import { LEADERS } from "@/data/leaders";

/** Every leader appears once before any repeats: the step shares no factor with the list length. */
export function leaderOfTheDay(date: Date = new Date()): Leader {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
  let step = 7;
  while (gcd(step, LEADERS.length) !== 1) {
    step += 1;
  }
  const leader = LEADERS[(day * step) % LEADERS.length];
  if (leader === undefined) {
    throw new Error("No leaders");
  }
  return leader;
}
