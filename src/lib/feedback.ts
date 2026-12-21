/** Adds one row to the same feedback table the website uses. The key is the public, insert-only one. */
const URL_BASE: string = import.meta.env["VITE_SUPABASE_URL"];
const KEY: string = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

export interface FeedbackRow {
  readonly name: string | null;
  readonly role: string | null;
  readonly topic: string;
  readonly message: string;
}

export async function sendFeedback(row: FeedbackRow): Promise<boolean> {
  // Older keys are tokens and go in both headers; newer sb_publishable_ keys are not.
  const auth: Record<string, string> = KEY.startsWith("sb_") ? {} : { Authorization: `Bearer ${KEY}` };
  try {
    const response = await fetch(`${URL_BASE}/rest/v1/feedback`, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json", Prefer: "return=minimal", ...auth },
      body: JSON.stringify(row),
      signal: AbortSignal.timeout(20_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
