import { describe, expect, it } from "vitest";
import { applyApproval, levelFromXp, rewardProgress, journeyIndex } from "@/lib/game-logic";

describe("game rules", () => {
  it("Alex with 640 XP is level 4", () => {
    expect(levelFromXp(640)).toBe(4);
  });
  it("approval adds mission XP and never removes it", () => {
    expect(applyApproval(640, 20)).toBe(660);
    expect(applyApproval(640, -50)).toBe(640);
  });
  it("reward progress toward 2000 XP", () => {
    expect(rewardProgress(1200, 2000)).toBe(60);
    expect(rewardProgress(2500, 2000)).toBe(100);
  });
  it("journey checkpoint follows XP milestones", () => {
    expect(journeyIndex(640)).toBe(2);
  });
});
