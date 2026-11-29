import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Localized } from "./i18n";
import { applyApproval } from "./game-logic";

// In-memory prototype state. Shapes mirror future Lovable Cloud tables
// (children, missions, assignments, rewards) so they can be swapped for queries later.
export type Difficulty = "easy" | "medium" | "hard";
export interface Mission {
  id: string;
  title: Localized;
  desc: Localized;
  minutes: number;
  xp: number;
  difficulty: Difficulty;
}
export type AssignmentStatus = "todo" | "active" | "pending" | "approved" | "retry";
export interface Assignment {
  id: string;
  missionId: string;
  status: AssignmentStatus;
  extraMinutes: number;
}
export interface ChildProfile {
  name: string;
  age: number;
  avatar: number;
  journeyDays: number;
  day: number;
  dailyGoal: number;
}
export interface Reward {
  name: Localized;
  goal: number;
}

export const MAX_MISSIONS = 60;

const SAMPLE_MISSIONS: Mission[] = [
  { id: "m1", minutes: 5, xp: 20, difficulty: "easy",
    title: { en: "Toy Rescue", pt: "Resgate dos Brinquedos", es: "Rescate de Juguetes", fr: "Sauvetage des Jouets" },
    desc: { en: "Put toys away", pt: "Guardar os brinquedos", es: "Guardar los juguetes", fr: "Ranger les jouets" } },
  { id: "m2", minutes: 5, xp: 15, difficulty: "easy",
    title: { en: "Bed Reset", pt: "Cama Pronta", es: "Cama Lista", fr: "Lit Impeccable" },
    desc: { en: "Make the bed", pt: "Arrumar a cama", es: "Hacer la cama", fr: "Faire le lit" } },
  { id: "m3", minutes: 3, xp: 10, difficulty: "easy",
    title: { en: "Clean Hero", pt: "Herói do Sorriso", es: "Héroe Limpio", fr: "Héros Brillant" },
    desc: { en: "Brush teeth", pt: "Escovar os dentes", es: "Cepillarse los dientes", fr: "Se brosser les dents" } },
  { id: "m4", minutes: 20, xp: 40, difficulty: "hard",
    title: { en: "Study Quest", pt: "Missão Estudo", es: "Misión Estudio", fr: "Quête d'Étude" },
    desc: { en: "Complete homework", pt: "Fazer a lição de casa", es: "Terminar la tarea", fr: "Finir les devoirs" } },
  { id: "m5", minutes: 15, xp: 30, difficulty: "medium",
    title: { en: "Reading Adventure", pt: "Aventura da Leitura", es: "Aventura Lectora", fr: "Aventure Lecture" },
    desc: { en: "Read a book", pt: "Ler um livro", es: "Leer un libro", fr: "Lire un livre" } },
];

interface GameState {
  child: ChildProfile;
  reward: Reward;
  xp: number;
  lifetimeCompleted: number;
  library: Mission[];
  today: Assignment[];
}

let counter = 100;
const newId = (p: string) => `${p}${++counter}`;

function initial(): GameState {
  return {
    child: { name: "Alex", age: 7, avatar: 0, journeyDays: 30, day: 9, dailyGoal: 3 },
    reward: { name: { en: "My New Bicycle", pt: "Minha Bicicleta Nova", es: "Mi Bici Nueva", fr: "Mon Nouveau Vélo" }, goal: 2000 },
    xp: 640,
    lifetimeCompleted: 18,
    library: SAMPLE_MISSIONS,
    today: [
      { id: "a1", missionId: "m1", status: "todo", extraMinutes: 0 },
      { id: "a2", missionId: "m3", status: "approved", extraMinutes: 0 },
      { id: "a3", missionId: "m5", status: "pending", extraMinutes: 0 },
    ],
  };
}

function useGameState() {
  const [s, setS] = useState<GameState>(initial);

  const upsertMission = useCallback((m: Omit<Mission, "id"> & { id?: string }) => {
    let ok = true;
    setS((p) => {
      if (m.id) return { ...p, library: p.library.map((x) => (x.id === m.id ? { ...x, ...m, id: x.id } : x)) };
      if (p.library.length >= MAX_MISSIONS) { ok = false; return p; }
      return { ...p, library: [{ ...m, id: newId("m") }, ...p.library] };
    });
    return ok;
  }, []);
  const deleteMission = useCallback((id: string) =>
    setS((p) => ({ ...p, library: p.library.filter((m) => m.id !== id), today: p.today.filter((a) => a.missionId !== id || a.status === "approved") })), []);
  const duplicateMission = useCallback((id: string) =>
    setS((p) => {
      const m = p.library.find((x) => x.id === id);
      if (!m || p.library.length >= MAX_MISSIONS) return p;
      const title = Object.fromEntries(Object.entries(m.title).map(([k, v]) => [k, `${v} 2`]));
      return { ...p, library: [...p.library, { ...m, id: newId("m"), title }] };
    }), []);
  const assignMission = useCallback((missionId: string) =>
    setS((p) => ({ ...p, today: [...p.today, { id: newId("a"), missionId, status: "todo", extraMinutes: 0 }] })), []);
  const setStatus = (id: string, status: AssignmentStatus, extra = 0) =>
    setS((p) => ({ ...p, today: p.today.map((a) => (a.id === id ? { ...a, status, extraMinutes: a.extraMinutes + extra } : a)) }));
  const startMission = useCallback((id: string) => setStatus(id, "active"), []);
  const completeMission = useCallback((id: string) => setStatus(id, "pending"), []);
  const retryMission = useCallback((id: string) => setStatus(id, "retry"), []);
  const addTime = useCallback((id: string) => setStatus(id, "retry", 5), []);
  const approveMission = useCallback((id: string) =>
    setS((p) => {
      const a = p.today.find((x) => x.id === id);
      const m = a && p.library.find((x) => x.id === a.missionId);
      if (!a || !m || a.status !== "pending") return p;
      return {
        ...p,
        xp: applyApproval(p.xp, m.xp),
        lifetimeCompleted: p.lifetimeCompleted + 1,
        today: p.today.map((x) => (x.id === id ? { ...x, status: "approved" } : x)),
      };
    }), []);
  const updateChild = useCallback((c: Partial<ChildProfile>) => setS((p) => ({ ...p, child: { ...p.child, ...c } })), []);
  const updateReward = useCallback((r: Partial<Reward>) => setS((p) => ({ ...p, reward: { ...p.reward, ...r } })), []);

  const missionById = useCallback((id: string) => s.library.find((m) => m.id === id), [s.library]);

  return useMemo(() => ({
    ...s, upsertMission, deleteMission, duplicateMission, assignMission, startMission,
    completeMission, retryMission, addTime, approveMission, updateChild, updateReward, missionById,
  }), [s, upsertMission, deleteMission, duplicateMission, assignMission, startMission, completeMission, retryMission, addTime, approveMission, updateChild, updateReward, missionById]);
}

type Game = ReturnType<typeof useGameState>;
const Ctx = createContext<Game | null>(null);
export function GameProvider({ children }: { children: ReactNode }) {
  const g = useGameState();
  return <Ctx.Provider value={g}>{children}</Ctx.Provider>;
}
export function useGame() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useGame outside GameProvider");
  return c;
}
