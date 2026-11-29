// Pure game rules. Kept framework-free so they can move to the server later.
export const XP_PER_LEVEL = 200;

export function levelFromXp(xp: number): number {
  return Math.floor(Math.max(0, xp) / XP_PER_LEVEL) + 1;
}

export function levelProgress(xp: number): { into: number; needed: number; pct: number } {
  const into = Math.max(0, xp) % XP_PER_LEVEL;
  return { into, needed: XP_PER_LEVEL, pct: (into / XP_PER_LEVEL) * 100 };
}

export function rewardProgress(xp: number, goal: number): number {
  if (goal <= 0) return 100;
  return Math.min(100, (Math.max(0, xp) / goal) * 100);
}

/** XP is only ever added on parent approval; never removed. */
export function applyApproval(xp: number, missionXp: number): number {
  return xp + Math.max(0, missionXp);
}

export const JOURNEY_MILESTONES = [0, 250, 500, 1000, 1500, 2000] as const;

export function journeyIndex(xp: number): number {
  let idx = 0;
  JOURNEY_MILESTONES.forEach((m, i) => {
    if (xp >= m) idx = i;
  });
  return idx;
}
