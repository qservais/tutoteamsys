import { describe, expect, it } from "vitest";

import { computeFreshness } from "./freshness";

const now = new Date("2026-07-15T00:00:00Z");

describe("computeFreshness", () => {
  it("returns archived when status is archived", () => {
    expect(computeFreshness({ status: "archived" }, now)).toBe("archived");
  });

  it("returns interface-may-have-changed when a platform version note exists", () => {
    expect(computeFreshness({ status: "published", platformVersionNote: "UI a changé" }, now)).toBe(
      "interface-may-have-changed",
    );
  });

  it("returns review-overdue when reviewDueAt is in the past", () => {
    expect(computeFreshness({ status: "published", reviewDueAt: "2026-01-01" }, now)).toBe(
      "review-overdue",
    );
  });

  it("returns review-soon within the threshold window", () => {
    expect(computeFreshness({ status: "published", reviewDueAt: "2026-07-20" }, now)).toBe(
      "review-soon",
    );
  });

  it("returns verified-recently when far from the due date", () => {
    expect(computeFreshness({ status: "published", reviewDueAt: "2026-12-01" }, now)).toBe(
      "verified-recently",
    );
  });

  it("returns null when there is no due date and nothing else applies", () => {
    expect(computeFreshness({ status: "draft" }, now)).toBeNull();
  });
});
