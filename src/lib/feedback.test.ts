import { describe, expect, it } from "vitest";
import { feedbackFields } from "./feedback";

describe("feedbackFields", () => {
  it("leaves out empty name and role, so the rules' field list holds", () => {
    expect(Object.keys(feedbackFields({ name: null, role: null, topic: "Bug", message: "Hi" }, "app")).sort()).toEqual(["message", "source", "topic"]);
  });
  it("keeps name and role when given", () => {
    const f = feedbackFields({ name: "Kim", role: "Teacher", topic: "Idea", message: "Hi" }, "website");
    expect(f["name"]).toEqual({ stringValue: "Kim" });
    expect(f["source"]).toEqual({ stringValue: "website" });
  });
});
