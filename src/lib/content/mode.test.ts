import { describe, expect, it } from "vitest";

import { isBlockVisibleInMode, pickBlocksForMode } from "./mode";
import type { TutorialBlock, TutorialStep } from "@/types/content";

const step: TutorialStep = {
  id: "step-1",
  order: 1,
  title: "Étape",
  objective: "Objectif",
  required: true,
  quickSummary: "Résumé",
  blocks: [
    { id: "b1", type: "why", content: "Pourquoi" },
    { id: "b2", type: "mandatory", content: "Obligatoire", certainty: "obligatoire" },
    { id: "b3", type: "field-experience", content: "Terrain", certainty: "retour-experience" },
    { id: "b4", type: "checklist", items: [{ id: "c1", label: "Coché" }] },
  ],
  expectedResult: "Résultat",
  validationChecks: [],
};

describe("isBlockVisibleInMode", () => {
  it("shows every block in guided mode", () => {
    for (const block of step.blocks) {
      expect(isBlockVisibleInMode(block, "guided")).toBe(true);
    }
  });

  it("hides why/field-experience by default in quick mode", () => {
    const why = step.blocks.find((b) => b.id === "b1") as TutorialBlock;
    const fieldExperience = step.blocks.find((b) => b.id === "b3") as TutorialBlock;
    expect(isBlockVisibleInMode(why, "quick")).toBe(false);
    expect(isBlockVisibleInMode(fieldExperience, "quick")).toBe(false);
  });

  it("shows mandatory/checklist by default in quick mode", () => {
    const mandatory = step.blocks.find((b) => b.id === "b2") as TutorialBlock;
    const checklist = step.blocks.find((b) => b.id === "b4") as TutorialBlock;
    expect(isBlockVisibleInMode(mandatory, "quick")).toBe(true);
    expect(isBlockVisibleInMode(checklist, "quick")).toBe(true);
  });

  it("respects an explicit showInQuickMode override", () => {
    const forced: TutorialBlock = { id: "b5", type: "why", content: "x", showInQuickMode: true };
    expect(isBlockVisibleInMode(forced, "quick")).toBe(true);
  });
});

describe("pickBlocksForMode", () => {
  it("returns fewer blocks in quick mode than guided mode", () => {
    const quick = pickBlocksForMode(step, "quick");
    const guided = pickBlocksForMode(step, "guided");
    expect(quick.length).toBeLessThan(guided.length);
    expect(guided.length).toBe(step.blocks.length);
  });
});
