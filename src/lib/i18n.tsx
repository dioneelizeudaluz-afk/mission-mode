import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";

export const LANGS = [
  { code: "en", label: "English (US)", flag: "EN" },
  { code: "pt", label: "Português (BR)", flag: "PT" },
  { code: "es", label: "Español", flag: "ES" },
  { code: "fr", label: "Français", flag: "FR" },
] as const;
export type Lang = (typeof LANGS)[number]["code"];
export type Localized = Partial<Record<Lang, string>>;

const en = {
  tagline: "Turn daily battles into missions.",
  heroSub: "Parents turn everyday tasks into exciting space missions. Kids earn XP, level up, and unlock real rewards you choose.",
  ctaStart: "Start Your Journey",
  ctaExplore: "Explore the Game",
  howItWorks: "How It Works",
  step1Title: "Create Missions",
  step1Body: "Describe a task in your words. We turn it into a mission your child wants to play.",
  step2Title: "Earn XP",
  step2Body: "Kids beat the timer, press I'M DONE, and you approve to award XP.",
  step3Title: "Build Your Journey",
  step3Body: "Every mission moves your explorer across planets on a space map.",
  step4Title: "Unlock Real Rewards",
  step4Body: "Set goals like a new bike or a special outing. XP unlocks them.",
  langTitle: "Speaks your family's language",
  langBody: "English, Português, Español and Français — switch anytime.",
  footer: "Made for curious explorers and the parents who guide them.",
  parent: "Parent",
  child: "Explorer",
  switchToChild: "Explorer mode",
  switchToParent: "Parent mode",
  // setup
  setupWelcome: "Welcome, Mission Control",
  setupIntro: "You're the commander. You create missions, set XP and approve every win.",
  childName: "Child's name or nickname",
  childAge: "Age",
  chooseAvatar: "Choose an avatar",
  journeyDuration: "Journey duration",
  days: "days",
  dailyGoal: "Daily mission goal",
  missionsPerDay: "missions per day",
  rewardSetup: "Grand reward",
  rewardName: "Reward name",
  xpGoal: "XP goal",
  next: "Next",
  back: "Back",
  launch: "Launch journey",
  stepOf: "Step {a} of {b}",
  // parent
  welcomeBack: "Welcome back, Commander",
  currentJourney: "Current journey",
  dayOf: "Day {a} of {b}",
  xpEarned: "XP earned",
  level: "Level",
  todaysMissions: "Today's missions",
  completed: "Completed",
  awaitingApproval: "Awaiting approval",
  journeyProgress: "Journey progress",
  rewardProgress: "Reward progress",
  createMission: "Create Mission",
  manageLibrary: "Manage Mission Library",
  review: "Review",
  noneWaiting: "No missions waiting. Nice!",
  // library
  missionLibrary: "Mission Library",
  ofMax: "{a} / {b} missions",
  search: "Search missions",
  all: "All",
  easy: "Easy",
  medium: "Medium",
  hard: "Hard",
  edit: "Edit",
  delete: "Delete",
  duplicate: "Duplicate",
  assign: "Assign today",
  assigned: "Assigned",
  save: "Save",
  cancel: "Cancel",
  title: "Title",
  description: "Description",
  minutes: "min",
  duration: "Duration (min)",
  difficulty: "Difficulty",
  libraryFull: "Library is full (60 missions).",
  noResults: "No missions match.",
  // create
  createPrompt: "What do you want your child to accomplish?",
  createExample: "Clean the bedroom, put toys away and organize clothes.",
  generate: "Generate mission",
  generating: "Designing your mission…",
  demoNote: "Demo preview — sample suggestions, no AI connected yet.",
  suggestedMission: "Suggested mission",
  approveMission: "Approve Mission",
  missionSaved: "Mission added to the library",
  // child
  hiExplorer: "Hi, {name}!",
  readyForMission: "Ready for today's missions?",
  activeMission: "Active mission",
  start: "Start",
  continue: "Continue",
  specialReward: "Special reward",
  achievements: "Achievements",
  noMissions: "No missions today. Ask Mission Control!",
  waiting: "Waiting",
  done: "Done",
  tryAgain: "Try again",
  // nav
  home: "Home",
  missions: "Missions",
  journey: "Journey",
  rewards: "Rewards",
  profile: "Profile",
  // active
  instructions: "Mission briefing",
  pause: "Pause",
  resume: "Resume",
  imDone: "I'M DONE!",
  timeUp: "Time's up — finish strong, you can still press I'M DONE!",
  // complete
  missionComplete: "Mission complete!",
  completeMsg: "Great job, Explorer! Your mission is waiting for approval.",
  xpPending: "XP pending",
  parentApproval: "Parent approval",
  pending: "Pending",
  backToBase: "Back to base",
  // review
  missionReview: "Mission review",
  approve: "Approve Mission",
  retry: "Try Again",
  addTime: "Add More Time",
  approvedToast: "+{xp} XP awarded!",
  retryToast: "Sent back with encouragement",
  timeToast: "+5 minutes added",
  retryMsg: "Almost there, Explorer! Let's give it another go.",
  // journey
  nextMilestone: "Next milestone",
  youAreHere: "You are here",
  locked: "Locked",
  missionsDone: "missions completed",
  planets: ["Launch Pad", "Moon Base", "Nebula Reef", "Comet Canyon", "Star Forge", "Treasure Planet"],
  // rewards
  unlocked: "Unlocked!",
  unlockMsg: "You did it! Time to claim your reward.",
  xpToGo: "{n} XP to go",
  // profile
  sound: "Sound effects",
  music: "Music",
  language: "Language",
  parentAccess: "Parent access",
  parentAccessBody: "Missions, XP and rewards are managed in Parent mode.",
  ach1: "First Mission",
  ach2: "Level 3",
  ach3: "Speedy Explorer",
  ach4: "Week Streak",
  demoState: "Prototype: progress resets when the page reloads.",
};
export type Dict = typeof en;

const pt: Dict = {
  tagline: "Transforme batalhas diárias em missões.",
  heroSub: "Pais transformam tarefas do dia a dia em missões espaciais. As crianças ganham XP, sobem de nível e desbloqueiam recompensas reais.",
  ctaStart: "Comece sua jornada", ctaExplore: "Explorar o jogo", howItWorks: "Como funciona",
  step1Title: "Crie missões", step1Body: "Descreva uma tarefa com suas palavras. Nós a transformamos numa missão divertida.",
  step2Title: "Ganhe XP", step2Body: "A criança vence o cronômetro, aperta TERMINEI e você aprova o XP.",
  step3Title: "Construa a jornada", step3Body: "Cada missão leva o explorador por planetas num mapa espacial.",
  step4Title: "Desbloqueie recompensas reais", step4Body: "Defina metas como uma bicicleta nova ou um passeio especial.",
  langTitle: "Fala o idioma da sua família", langBody: "English, Português, Español e Français — troque quando quiser.",
  footer: "Feito para exploradores curiosos e os pais que os guiam.",
  parent: "Responsável", child: "Explorador", switchToChild: "Modo explorador", switchToParent: "Modo responsável",
  setupWelcome: "Bem-vindo, Controle da Missão", setupIntro: "Você é o comandante. Cria missões, define XP e aprova cada conquista.",
  childName: "Nome ou apelido da criança", childAge: "Idade", chooseAvatar: "Escolha um avatar",
  journeyDuration: "Duração da jornada", days: "dias", dailyGoal: "Meta diária de missões", missionsPerDay: "missões por dia",
  rewardSetup: "Grande recompensa", rewardName: "Nome da recompensa", xpGoal: "Meta de XP",
  next: "Próximo", back: "Voltar", launch: "Iniciar jornada", stepOf: "Etapa {a} de {b}",
  welcomeBack: "Bem-vindo de volta, Comandante", currentJourney: "Jornada atual", dayOf: "Dia {a} de {b}",
  xpEarned: "XP ganho", level: "Nível", todaysMissions: "Missões de hoje", completed: "Concluídas",
  awaitingApproval: "Aguardando aprovação", journeyProgress: "Progresso da jornada", rewardProgress: "Progresso da recompensa",
  createMission: "Criar missão", manageLibrary: "Biblioteca de missões", review: "Revisar", noneWaiting: "Nenhuma missão aguardando!",
  missionLibrary: "Biblioteca de missões", ofMax: "{a} / {b} missões", search: "Buscar missões", all: "Todas",
  easy: "Fácil", medium: "Média", hard: "Difícil", edit: "Editar", delete: "Excluir", duplicate: "Duplicar",
  assign: "Atribuir hoje", assigned: "Atribuída", save: "Salvar", cancel: "Cancelar", title: "Título", description: "Descrição",
  minutes: "min", duration: "Duração (min)", difficulty: "Dificuldade", libraryFull: "Biblioteca cheia (60 missões).", noResults: "Nenhuma missão encontrada.",
  createPrompt: "O que você quer que seu filho realize?", createExample: "Limpar o quarto, guardar os brinquedos e organizar as roupas.",
  generate: "Gerar missão", generating: "Criando sua missão…", demoNote: "Prévia de demonstração — sugestões de exemplo, sem IA conectada.",
  suggestedMission: "Missão sugerida", approveMission: "Aprovar missão", missionSaved: "Missão adicionada à biblioteca",
  hiExplorer: "Olá, {name}!", readyForMission: "Pronto para as missões de hoje?", activeMission: "Missão ativa",
  start: "Começar", continue: "Continuar", specialReward: "Recompensa especial", achievements: "Conquistas",
  noMissions: "Sem missões hoje. Fale com o Controle!", waiting: "Aguardando", done: "Feita", tryAgain: "Tentar de novo",
  home: "Início", missions: "Missões", journey: "Jornada", rewards: "Prêmios", profile: "Perfil",
  instructions: "Briefing da missão", pause: "Pausar", resume: "Retomar", imDone: "TERMINEI!",
  timeUp: "O tempo acabou — termine com força, ainda dá para apertar TERMINEI!",
  missionComplete: "Missão cumprida!", completeMsg: "Ótimo trabalho, Explorador! Sua missão está aguardando aprovação.",
  xpPending: "XP pendente", parentApproval: "Aprovação dos pais", pending: "Pendente", backToBase: "Voltar à base",
  missionReview: "Revisão de missões", approve: "Aprovar missão", retry: "Tentar de novo", addTime: "Mais tempo",
  approvedToast: "+{xp} XP concedidos!", retryToast: "Enviada de volta com incentivo", timeToast: "+5 minutos adicionados",
  retryMsg: "Quase lá, Explorador! Vamos tentar mais uma vez.",
  nextMilestone: "Próximo marco", youAreHere: "Você está aqui", locked: "Bloqueado", missionsDone: "missões concluídas",
  planets: ["Plataforma", "Base Lunar", "Recife Nebulosa", "Cânion do Cometa", "Forja Estelar", "Planeta Tesouro"],
  unlocked: "Desbloqueado!", unlockMsg: "Você conseguiu! Hora de pegar sua recompensa.", xpToGo: "Faltam {n} XP",
  sound: "Efeitos sonoros", music: "Música", language: "Idioma", parentAccess: "Acesso dos pais",
  parentAccessBody: "Missões, XP e recompensas são gerenciados no modo responsável.",
  ach1: "Primeira missão", ach2: "Nível 3", ach3: "Explorador veloz", ach4: "Semana seguida",
  demoState: "Protótipo: o progresso reinicia ao recarregar a página.",
};

const es: Dict = {
  tagline: "Convierte las batallas diarias en misiones.",
  heroSub: "Los padres convierten tareas cotidianas en misiones espaciales. Los niños ganan XP, suben de nivel y desbloquean premios reales.",
  ctaStart: "Comienza tu viaje", ctaExplore: "Explora el juego", howItWorks: "Cómo funciona",
  step1Title: "Crea misiones", step1Body: "Describe una tarea con tus palabras. La convertimos en una misión divertida.",
  step2Title: "Gana XP", step2Body: "Tu hijo vence el reloj, pulsa ¡TERMINÉ! y tú apruebas el XP.",
  step3Title: "Construye tu viaje", step3Body: "Cada misión lleva al explorador por planetas en un mapa espacial.",
  step4Title: "Desbloquea premios reales", step4Body: "Define metas como una bici nueva o una salida especial.",
  langTitle: "Habla el idioma de tu familia", langBody: "English, Português, Español y Français — cambia cuando quieras.",
  footer: "Hecho para exploradores curiosos y los padres que los guían.",
  parent: "Padre/Madre", child: "Explorador", switchToChild: "Modo explorador", switchToParent: "Modo padres",
  setupWelcome: "Bienvenido, Control de Misión", setupIntro: "Tú eres el comandante. Creas misiones, fijas XP y apruebas cada logro.",
  childName: "Nombre o apodo del niño", childAge: "Edad", chooseAvatar: "Elige un avatar",
  journeyDuration: "Duración del viaje", days: "días", dailyGoal: "Meta diaria de misiones", missionsPerDay: "misiones por día",
  rewardSetup: "Gran premio", rewardName: "Nombre del premio", xpGoal: "Meta de XP",
  next: "Siguiente", back: "Atrás", launch: "Lanzar viaje", stepOf: "Paso {a} de {b}",
  welcomeBack: "Bienvenido de nuevo, Comandante", currentJourney: "Viaje actual", dayOf: "Día {a} de {b}",
  xpEarned: "XP ganado", level: "Nivel", todaysMissions: "Misiones de hoy", completed: "Completadas",
  awaitingApproval: "Esperando aprobación", journeyProgress: "Progreso del viaje", rewardProgress: "Progreso del premio",
  createMission: "Crear misión", manageLibrary: "Biblioteca de misiones", review: "Revisar", noneWaiting: "¡Ninguna misión esperando!",
  missionLibrary: "Biblioteca de misiones", ofMax: "{a} / {b} misiones", search: "Buscar misiones", all: "Todas",
  easy: "Fácil", medium: "Media", hard: "Difícil", edit: "Editar", delete: "Eliminar", duplicate: "Duplicar",
  assign: "Asignar hoy", assigned: "Asignada", save: "Guardar", cancel: "Cancelar", title: "Título", description: "Descripción",
  minutes: "min", duration: "Duración (min)", difficulty: "Dificultad", libraryFull: "Biblioteca llena (60 misiones).", noResults: "No hay misiones.",
  createPrompt: "¿Qué quieres que logre tu hijo?", createExample: "Limpiar la habitación, guardar los juguetes y ordenar la ropa.",
  generate: "Generar misión", generating: "Diseñando tu misión…", demoNote: "Vista de demostración — sugerencias de ejemplo, sin IA conectada.",
  suggestedMission: "Misión sugerida", approveMission: "Aprobar misión", missionSaved: "Misión añadida a la biblioteca",
  hiExplorer: "¡Hola, {name}!", readyForMission: "¿Listo para las misiones de hoy?", activeMission: "Misión activa",
  start: "Empezar", continue: "Continuar", specialReward: "Premio especial", achievements: "Logros",
  noMissions: "No hay misiones hoy. ¡Pregunta al Control!", waiting: "Esperando", done: "Hecha", tryAgain: "Otra vez",
  home: "Inicio", missions: "Misiones", journey: "Viaje", rewards: "Premios", profile: "Perfil",
  instructions: "Informe de misión", pause: "Pausa", resume: "Seguir", imDone: "¡TERMINÉ!",
  timeUp: "Se acabó el tiempo — ¡termina fuerte, aún puedes pulsar TERMINÉ!",
  missionComplete: "¡Misión cumplida!", completeMsg: "¡Buen trabajo, Explorador! Tu misión está esperando aprobación.",
  xpPending: "XP pendiente", parentApproval: "Aprobación de padres", pending: "Pendiente", backToBase: "Volver a la base",
  missionReview: "Revisión de misiones", approve: "Aprobar misión", retry: "Intentar de nuevo", addTime: "Más tiempo",
  approvedToast: "¡+{xp} XP otorgados!", retryToast: "Devuelta con ánimo", timeToast: "+5 minutos añadidos",
  retryMsg: "¡Casi lo logras, Explorador! Intentémoslo otra vez.",
  nextMilestone: "Próximo hito", youAreHere: "Estás aquí", locked: "Bloqueado", missionsDone: "misiones completadas",
  planets: ["Plataforma", "Base Lunar", "Arrecife Nebulosa", "Cañón Cometa", "Forja Estelar", "Planeta Tesoro"],
  unlocked: "¡Desbloqueado!", unlockMsg: "¡Lo lograste! Hora de reclamar tu premio.", xpToGo: "Faltan {n} XP",
  sound: "Efectos de sonido", music: "Música", language: "Idioma", parentAccess: "Acceso de padres",
  parentAccessBody: "Misiones, XP y premios se gestionan en el modo padres.",
  ach1: "Primera misión", ach2: "Nivel 3", ach3: "Explorador veloz", ach4: "Racha semanal",
  demoState: "Prototipo: el progreso se reinicia al recargar la página.",
};

const fr: Dict = {
  tagline: "Transformez les batailles du quotidien en missions.",
  heroSub: "Les parents transforment les tâches du quotidien en missions spatiales. Les enfants gagnent de l'XP, montent de niveau et débloquent de vraies récompenses.",
  ctaStart: "Commencer l'aventure", ctaExplore: "Découvrir le jeu", howItWorks: "Comment ça marche",
  step1Title: "Créez des missions", step1Body: "Décrivez une tâche avec vos mots. Nous en faisons une mission amusante.",
  step2Title: "Gagnez de l'XP", step2Body: "L'enfant bat le chrono, appuie sur J'AI FINI et vous validez l'XP.",
  step3Title: "Construisez le voyage", step3Body: "Chaque mission fait avancer l'explorateur de planète en planète.",
  step4Title: "Débloquez de vraies récompenses", step4Body: "Fixez des objectifs comme un nouveau vélo ou une sortie spéciale.",
  langTitle: "Parle la langue de votre famille", langBody: "English, Português, Español et Français — changez à tout moment.",
  footer: "Conçu pour les explorateurs curieux et les parents qui les guident.",
  parent: "Parent", child: "Explorateur", switchToChild: "Mode explorateur", switchToParent: "Mode parent",
  setupWelcome: "Bienvenue, Contrôle de mission", setupIntro: "Vous êtes le commandant. Vous créez les missions, fixez l'XP et validez chaque victoire.",
  childName: "Prénom ou surnom de l'enfant", childAge: "Âge", chooseAvatar: "Choisissez un avatar",
  journeyDuration: "Durée du voyage", days: "jours", dailyGoal: "Objectif quotidien", missionsPerDay: "missions par jour",
  rewardSetup: "Grande récompense", rewardName: "Nom de la récompense", xpGoal: "Objectif XP",
  next: "Suivant", back: "Retour", launch: "Lancer le voyage", stepOf: "Étape {a} sur {b}",
  welcomeBack: "Bon retour, Commandant", currentJourney: "Voyage en cours", dayOf: "Jour {a} sur {b}",
  xpEarned: "XP gagnée", level: "Niveau", todaysMissions: "Missions du jour", completed: "Terminées",
  awaitingApproval: "En attente de validation", journeyProgress: "Progression du voyage", rewardProgress: "Progression de la récompense",
  createMission: "Créer une mission", manageLibrary: "Bibliothèque de missions", review: "Valider", noneWaiting: "Aucune mission en attente !",
  missionLibrary: "Bibliothèque de missions", ofMax: "{a} / {b} missions", search: "Rechercher", all: "Toutes",
  easy: "Facile", medium: "Moyen", hard: "Difficile", edit: "Modifier", delete: "Supprimer", duplicate: "Dupliquer",
  assign: "Assigner aujourd'hui", assigned: "Assignée", save: "Enregistrer", cancel: "Annuler", title: "Titre", description: "Description",
  minutes: "min", duration: "Durée (min)", difficulty: "Difficulté", libraryFull: "Bibliothèque pleine (60 missions).", noResults: "Aucune mission trouvée.",
  createPrompt: "Que voulez-vous que votre enfant accomplisse ?", createExample: "Ranger la chambre, ranger les jouets et plier les vêtements.",
  generate: "Générer la mission", generating: "Création de votre mission…", demoNote: "Aperçu de démonstration — exemples, aucune IA connectée.",
  suggestedMission: "Mission suggérée", approveMission: "Valider la mission", missionSaved: "Mission ajoutée à la bibliothèque",
  hiExplorer: "Salut, {name} !", readyForMission: "Prêt pour les missions du jour ?", activeMission: "Mission en cours",
  start: "Commencer", continue: "Continuer", specialReward: "Récompense spéciale", achievements: "Succès",
  noMissions: "Pas de mission aujourd'hui. Demande au Contrôle !", waiting: "En attente", done: "Faite", tryAgain: "Réessayer",
  home: "Accueil", missions: "Missions", journey: "Voyage", rewards: "Trésors", profile: "Profil",
  instructions: "Briefing", pause: "Pause", resume: "Reprendre", imDone: "J'AI FINI !",
  timeUp: "Temps écoulé — termine en beauté, tu peux encore appuyer sur J'AI FINI !",
  missionComplete: "Mission accomplie !", completeMsg: "Bravo, Explorateur ! Ta mission attend la validation.",
  xpPending: "XP en attente", parentApproval: "Validation parentale", pending: "En attente", backToBase: "Retour à la base",
  missionReview: "Validation des missions", approve: "Valider la mission", retry: "Réessayer", addTime: "Plus de temps",
  approvedToast: "+{xp} XP attribués !", retryToast: "Renvoyée avec encouragement", timeToast: "+5 minutes ajoutées",
  retryMsg: "Presque, Explorateur ! On essaie encore une fois.",
  nextMilestone: "Prochaine étape", youAreHere: "Tu es ici", locked: "Verrouillé", missionsDone: "missions terminées",
  planets: ["Rampe", "Base Lunaire", "Récif Nébuleuse", "Canyon Comète", "Forge Stellaire", "Planète Trésor"],
  unlocked: "Débloqué !", unlockMsg: "Tu as réussi ! Va chercher ta récompense.", xpToGo: "Encore {n} XP",
  sound: "Effets sonores", music: "Musique", language: "Langue", parentAccess: "Accès parent",
  parentAccessBody: "Missions, XP et récompenses se gèrent en mode parent.",
  ach1: "Première mission", ach2: "Niveau 3", ach3: "Explorateur rapide", ach4: "Semaine parfaite",
  demoState: "Prototype : la progression se réinitialise au rechargement.",
};

const DICTS: Record<Lang, Dict> = { en, pt, es, fr };
type StringKey = { [K in keyof Dict]: Dict[K] extends string ? K : never }[keyof Dict];

interface I18nCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
  d: Dict;
  loc: (v: Localized) => string;
}
const Ctx = createContext<I18nCtx | null>(null);
const STORAGE_KEY = "missionmode.lang";

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && saved in DICTS) setLangState(saved as Lang);
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    window.localStorage.setItem(STORAGE_KEY, l);
  }, []);
  const d = DICTS[lang];
  const t = useCallback(
    (key: StringKey, vars?: Record<string, string | number>) => {
      let s: string = d[key];
      if (vars) for (const [k, v] of Object.entries(vars)) s = s.replace(`{${k}}`, String(v));
      return s;
    },
    [d],
  );
  const loc = useCallback((v: Localized) => v[lang] ?? v.en ?? Object.values(v)[0] ?? "", [lang]);
  return <Ctx.Provider value={{ lang, setLang, t, d, loc }}>{children}</Ctx.Provider>;
}

export function useI18n() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useI18n outside I18nProvider");
  return c;
}
