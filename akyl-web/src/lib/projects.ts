export type Project = {
  slug: string;
  code: string;
  name: string;
  nameRu: string;
  objective: string;
  description: string;
  milestones: { date: string; title: string; done: boolean }[];
  partners: string[];
  budget: string;
  timeline: string;
  badge: "tech" | "restricted" | "classified";
  program: string;
  status: "active" | "completed" | "planning";
};

export const PROJECTS: Project[] = [
  {
    slug: "fpv-drone-ai-program",
    code: "AKI-001",
    name: "FPV Drone AI Platform",
    nameRu: "FPV Дрон AI Платформа",
    objective: "Автономная FPV-платформа с AI-наведением и роевой координацией.",
    description: "Создание серийнопригодной FPV-платформы с интегрированным AI-модулем наведения, способной работать в GPS-denied среде и координироваться в роях до 64 единиц.",
    milestones: [
      { date: "Q1 2024", title: "Прототип v1 — базовый AI-полёт", done: true },
      { date: "Q3 2024", title: "Полевые испытания, AI-наведение", done: true },
      { date: "Q1 2025", title: "Роевая координация x8 дронов", done: true },
      { date: "Q3 2025", title: "Предсерийная партия 50 единиц", done: false },
      { date: "Q1 2026", title: "Передача МО РК, серия 200+", done: false },
    ],
    partners: ["МО РК", "КазМунайГаз Инжиниринг"],
    budget: "Конфиденциально",
    timeline: "2024–2026",
    badge: "restricted",
    program: "МО · UAV",
    status: "active",
  },
  {
    slug: "ai-tankette-program",
    code: "AKI-002",
    name: "AI Tankette Platform",
    nameRu: "AI Танкетка Платформа",
    objective: "Автономная наземная платформа для разведки и поддержки.",
    description: "Разработка гусеничной автономной платформы класса лёгкой танкетки для решения задач разведки, огневой поддержки пехоты и логистики в зонах с высоким риском потерь.",
    milestones: [
      { date: "Q2 2024", title: "ТЗ и эскизный проект", done: true },
      { date: "Q4 2024", title: "Прототип ходовой части", done: true },
      { date: "Q2 2025", title: "Интеграция AI и сенсоров", done: false },
      { date: "Q4 2025", title: "Полевые испытания МО РК", done: false },
      { date: "Q2 2026", title: "Опытная серия 10 единиц", done: false },
    ],
    partners: ["МО РК", "Казахстанские Инженерные Войска"],
    budget: "Конфиденциально",
    timeline: "2024–2026",
    badge: "classified",
    program: "МО · UGV",
    status: "active",
  },
  {
    slug: "swarm-coordination",
    code: "AKI-003",
    name: "Swarm Coordination Systems",
    nameRu: "Система роевой координации",
    objective: "Мультиагентная координация роёв UAV/UGV в реальном времени.",
    description: "Разработка децентрализованной системы управления смешанными роями UAV/UGV для тактического применения. Обеспечение координации без центрального сервера управления.",
    milestones: [
      { date: "Q1 2025", title: "Алгоритм консенсуса v1", done: true },
      { date: "Q3 2025", title: "Рой x16 агентов в лабе", done: false },
      { date: "Q1 2026", title: "Полевые испытания x32 агентов", done: false },
      { date: "Q3 2026", title: "Масштабирование до 128 агентов", done: false },
    ],
    partners: ["МО РК", "Назарбаев Университет"],
    budget: "R&D бюджет",
    timeline: "2025–2026",
    badge: "classified",
    program: "R&D · SWARM",
    status: "active",
  },
  {
    slug: "mine-detection",
    code: "AKI-004",
    name: "Mine Detection Systems",
    nameRu: "Системы обнаружения мин",
    objective: "Автономное обнаружение и нейтрализация взрывоопасных объектов.",
    description: "Создание автономного роботизированного комплекса для гуманитарного разминирования и поддержки сапёрных подразделений в боевых условиях.",
    milestones: [
      { date: "Q2 2024", title: "Прототип GPR-сенсорного блока", done: true },
      { date: "Q4 2024", title: "AI-классификация типов мин", done: true },
      { date: "Q2 2025", title: "Интеграция на UGV-платформу", done: false },
      { date: "Q4 2025", title: "Испытания на полигоне КазИнж", done: false },
    ],
    partners: ["КазИнж", "МЧС РК"],
    budget: "Государственный контракт",
    timeline: "2024–2025",
    badge: "restricted",
    program: "КазИнж · EOD",
    status: "active",
  },
  {
    slug: "mission-planning",
    code: "AKI-005",
    name: "Mission Planning Systems",
    nameRu: "Системы планирования миссий",
    objective: "C2-системы планирования и управления тактическими операциями.",
    description: "Разработка программного комплекса тактического командования с интеграцией разведданных, планировщиком маршрутов и управлением смешанными силами в реальном времени.",
    milestones: [
      { date: "Q1 2024", title: "MVP Mission Core OS", done: true },
      { date: "Q3 2024", title: "Интеграция с UAV телеметрией", done: true },
      { date: "Q1 2025", title: "Шифрование AES-256 + PQC", done: true },
      { date: "Q3 2025", title: "Пилот в учениях МО РК", done: false },
      { date: "Q1 2026", title: "Принятие в штат МО РК", done: false },
    ],
    partners: ["МО РК", "Министерство цифрового развития РК"],
    budget: "Конфиденциально",
    timeline: "2024–2026",
    badge: "tech",
    program: "МО · C2",
    status: "active",
  },
  {
    slug: "tactical-robotics",
    code: "AKI-006",
    name: "Autonomous Tactical Robotics",
    nameRu: "Автономная тактическая робототехника",
    objective: "Платформы тактической робототехники для патрулирования и разведки.",
    description: "Семейство модульных тактических роботов для периметральной охраны объектов, разведки в зданиях и зонах заражения, а также поддержки пехотных операций.",
    milestones: [
      { date: "Q3 2024", title: "Прототип Scout-1 для зданий", done: true },
      { date: "Q1 2025", title: "Patrol-2 для периметра", done: false },
      { date: "Q3 2025", title: "Испытания охраны объектов", done: false },
      { date: "Q1 2026", title: "Серийное производство", done: false },
    ],
    partners: ["МО РК", "КНБ РК"],
    budget: "Государственный контракт",
    timeline: "2024–2026",
    badge: "restricted",
    program: "МО · GROUND",
    status: "active",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
