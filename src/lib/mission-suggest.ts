// Frontend demo of mission suggestions. Not AI: keyword templates with sample outputs.
// Later: replace with a server function calling the AI Gateway in the parent's language.
import type { Lang } from "./i18n";
import type { Difficulty } from "./game-store";

export interface Suggestion { title: string; desc: string; minutes: number; xp: number; difficulty: Difficulty }

type T = Record<Lang, [string, string]>;
const TEMPLATES: { keys: string[]; minutes: number; xp: number; difficulty: Difficulty; text: T }[] = [
  { keys: ["room", "bedroom", "toy", "clothes", "quarto", "brinquedo", "roupa", "habitación", "juguete", "ropa", "chambre", "jouet", "vêtement"],
    minutes: 15, xp: 35, difficulty: "medium", text: {
      en: ["Operation Bedroom Rescue", "Captain, your base needs you! Rescue every toy back to its home, then fold your clothes into their space lockers."],
      pt: ["Operação Resgate do Quarto", "Capitão, sua base precisa de você! Leve cada brinquedo de volta para casa e guarde as roupas nos armários espaciais."],
      es: ["Operación Rescate del Cuarto", "¡Capitán, tu base te necesita! Devuelve cada juguete a su lugar y guarda la ropa en sus casilleros espaciales."],
      fr: ["Opération Sauvetage de la Chambre", "Capitaine, ta base a besoin de toi ! Ramène chaque jouet chez lui, puis range tes vêtements dans les casiers spatiaux."] } },
  { keys: ["teeth", "brush", "dente", "escova", "diente", "dent", "brosse"],
    minutes: 3, xp: 10, difficulty: "easy", text: {
      en: ["Sparkle Shield", "Power up your smile shield! Brush every tooth for the whole timer."],
      pt: ["Escudo Brilhante", "Ative o escudo do sorriso! Escove todos os dentes até o fim do cronômetro."],
      es: ["Escudo Brillante", "¡Activa el escudo de tu sonrisa! Cepilla cada diente hasta que termine el reloj."],
      fr: ["Bouclier Étincelant", "Active le bouclier sourire ! Brosse chaque dent jusqu'à la fin du chrono."] } },
  { keys: ["homework", "study", "lição", "estudar", "tarea", "estudiar", "devoir", "étud"],
    minutes: 20, xp: 40, difficulty: "hard", text: {
      en: ["Brain Booster Quest", "Mission Control needs your genius! Finish your homework to fuel the rocket."],
      pt: ["Missão Turbo Cérebro", "O Controle precisa do seu talento! Termine a lição para abastecer o foguete."],
      es: ["Misión Supercerebro", "¡El Control necesita tu genio! Termina la tarea para cargar el cohete."],
      fr: ["Quête Super-Cerveau", "Le Contrôle a besoin de ton génie ! Termine tes devoirs pour remplir la fusée."] } },
];
const GENERIC: T = {
  en: ["Star Helper Mission", "A special task from Mission Control: {task}. Finish it before the timer lands!"],
  pt: ["Missão Ajudante Estelar", "Uma tarefa especial do Controle: {task}. Termine antes do cronômetro pousar!"],
  es: ["Misión Ayudante Estelar", "Una tarea especial del Control: {task}. ¡Termínala antes de que aterrice el reloj!"],
  fr: ["Mission Aide Stellaire", "Une tâche spéciale du Contrôle : {task}. Termine-la avant l'atterrissage du chrono !"],
};

export function suggestMission(input: string, lang: Lang): Suggestion {
  const low = input.toLowerCase();
  const tpl = TEMPLATES.find((t) => t.keys.some((k) => low.includes(k)));
  if (tpl) return { title: tpl.text[lang][0], desc: tpl.text[lang][1], minutes: tpl.minutes, xp: tpl.xp, difficulty: tpl.difficulty };
  return { title: GENERIC[lang][0], desc: GENERIC[lang][1].replace("{task}", input.trim()), minutes: 10, xp: 20, difficulty: "easy" };
}
