import { isNative } from "@/native/platform";

/**
 * Adds one document to the "feedback" collection in Firestore (project across-the-aisle-be6a2).
 * The key is Firebase's public web key; the database rules allow creating feedback and nothing else.
 */
const PROJECT = "across-the-aisle-be6a2";
const KEY = "AIzaSyAZgVLkxFzURC_5euRrlgPQqC7ffoHzHuM";
const ENDPOINT = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents:commit?key=${KEY}`;

export interface FeedbackRow {
  readonly name: string | null;
  readonly role: string | null;
  readonly topic: string;
  readonly message: string;
}

export function feedbackFields(row: FeedbackRow, source: "app" | "website"): Record<string, { stringValue: string }> {
  const fields: Record<string, { stringValue: string }> = {
    topic: { stringValue: row.topic },
    message: { stringValue: row.message },
    source: { stringValue: source },
  };
  if (row.name !== null) fields["name"] = { stringValue: row.name };
  if (row.role !== null) fields["role"] = { stringValue: row.role };
  return fields;
}

export async function sendFeedback(row: FeedbackRow): Promise<boolean> {
  const id = crypto.randomUUID();
  const body = {
    writes: [
      {
        update: { name: `projects/${PROJECT}/databases/(default)/documents/feedback/${id}`, fields: feedbackFields(row, isNative ? "app" : "website") },
        currentDocument: { exists: false },
        // sentAt is filled in by Google's server clock, which the rules require.
        updateTransforms: [{ fieldPath: "sentAt", setToServerValue: "REQUEST_TIME" }],
      },
    ],
  };
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(20_000),
    });
    return response.ok;
  } catch {
    return false;
  }
}
