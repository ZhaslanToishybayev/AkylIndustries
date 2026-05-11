export type System = {
  slug: string;
  code: string;
  name: string;
  nameRu: string;
  tagline: string;
  description: string;
  specs: { label: string; value: string }[];
  capabilities: string[];
  badge: "tech" | "restricted" | "classified";
  tag: string;
  status: "active" | "development" | "testing";
};

export const SYSTEMS: System[] = [
  {
    slug: "fpv-drone-ai",
    code: "SYS-001",
    name: "FPV Drone AI Platform",
    nameRu: "FPV Дрон AI Платформа",
    tagline: "Автономная FPV-платформа с AI-наведением",
    description: "Высокоскоростная FPV-платформа с нейросетевым наведением, автономным полётом и роевой координацией. Разработана для тактических операций в условиях GPS-denied среды.",
    specs: [
      { label: "Скорость", value: "180 км/ч" },
      { label: "Дальность", value: "10 км" },
      { label: "Время полёта", value: "22 мин" },
      { label: "Payload", value: "800г" },
      { label: "AI Inference", value: "<8 мс" },
    ],
    capabilities: ["ai-targeting", "autonomous-navigation", "swarm-algorithms", "edge-ai"],
    badge: "tech",
    tag: "UAV",
    status: "active",
  },
  {
    slug: "ai-tankette",
    code: "SYS-002",
    name: "AI Tankette UGV",
    nameRu: "AI Танкетка UGV",
    tagline: "Автономная наземная платформа для разведки и поддержки",
    description: "Гусеничная наземная платформа с AI-управлением для разведки, огневой поддержки и логистики в опасных зонах. Работает автономно или в связке с оператором.",
    specs: [
      { label: "Масса", value: "180 кг" },
      { label: "Скорость", value: "25 км/ч" },
      { label: "Запас хода", value: "120 км" },
      { label: "Payload", value: "60 кг" },
      { label: "Защита", value: "STANAG 4569 L2" },
    ],
    capabilities: ["autonomous-navigation", "ai-targeting", "sensor-fusion", "c2-systems"],
    badge: "restricted",
    tag: "UGV",
    status: "testing",
  },
  {
    slug: "swarm-coord",
    code: "SYS-003",
    name: "Swarm Coordination System",
    nameRu: "Система роевой координации",
    tagline: "Мультиагентная координация роёв UAV/UGV",
    description: "Децентрализованная система управления роями до 512 UAV/UGV агентов. Работает без центрального командного узла через mesh-сеть с консенсусными алгоритмами.",
    specs: [
      { label: "Макс. рой", value: "512 агентов" },
      { label: "Latency", value: "<50 мс" },
      { label: "Диапазон", value: "50 км²" },
      { label: "Протокол", value: "802.11p mesh" },
      { label: "Uptime", value: "99.7%" },
    ],
    capabilities: ["swarm-algorithms", "comms-security", "c2-systems", "edge-ai"],
    badge: "classified",
    tag: "SWARM",
    status: "development",
  },
  {
    slug: "counter-uav",
    code: "SYS-004",
    name: "Counter-UAV Network",
    nameRu: "Противодроновая сеть",
    tagline: "Комплексная система обнаружения и нейтрализации БПЛА",
    description: "Стационарные и мобильные узлы обнаружения БПЛА с многоуровневой нейтрализацией: RF-глушение, перехват кинетикой, лазерные системы.",
    specs: [
      { label: "Дальность обнаружения", value: "15 км" },
      { label: "Высота", value: "до 5 000 м" },
      { label: "Время реакции", value: "<2 сек" },
      { label: "Скорость цели", value: "до 500 км/ч" },
      { label: "Режимы", value: "RF / Kinetic / Laser" },
    ],
    capabilities: ["counter-uav", "sensor-fusion", "ew-systems", "c2-systems"],
    badge: "tech",
    tag: "C-UAV",
    status: "active",
  },
  {
    slug: "mine-detection",
    code: "SYS-005",
    name: "Autonomous Mine Detection",
    nameRu: "Автономное обнаружение мин",
    tagline: "Роботизированное разминирование и картографирование угроз",
    description: "Автономная платформа для обнаружения, картографирования и нейтрализации противопехотных и противотанковых мин, ИЭУ на местности.",
    specs: [
      { label: "Глубина обнаружения", value: "40 см" },
      { label: "Точность", value: "98.3%" },
      { label: "Скорость", value: "2 км/ч" },
      { label: "Ширина прохода", value: "1.2 м" },
      { label: "Сенсоры", value: "GPR + Metal + AI" },
    ],
    capabilities: ["eod-detection", "autonomous-navigation", "sensor-fusion"],
    badge: "restricted",
    tag: "EOD",
    status: "testing",
  },
  {
    slug: "mission-core-os",
    code: "SYS-006",
    name: "Mission Core OS",
    nameRu: "Операционная система миссий",
    tagline: "C2 ОС для управления тактическими операциями",
    description: "Защищённая операционная система для планирования и управления тактическими операциями с поддержкой UAV/UGV флотов, разведки и огневых задач.",
    specs: [
      { label: "Шифрование", value: "AES-256 + PQC" },
      { label: "Latency C2", value: "<100 мс" },
      { label: "Узлов сети", value: "до 1024" },
      { label: "Платформы", value: "Linux / RTOS" },
      { label: "Стандарты", value: "NATO APP-6D" },
    ],
    capabilities: ["c2-systems", "comms-security", "digital-twin"],
    badge: "tech",
    tag: "C2",
    status: "active",
  },
  {
    slug: "tactical-robotics",
    code: "SYS-007",
    name: "Tactical Robotics Platform",
    nameRu: "Тактическая роботизированная платформа",
    tagline: "Модульные тактические роботы для патрулирования и разведки",
    description: "Семейство модульных наземных роботов для периметральной охраны, разведки в здании, разминирования и тактической поддержки пехоты.",
    specs: [
      { label: "Масса", value: "35–180 кг" },
      { label: "Автономность", value: "8 часов" },
      { label: "Payload", value: "Модульный" },
      { label: "IP", value: "IP67" },
      { label: "Температура", value: "-40°C / +60°C" },
    ],
    capabilities: ["autonomous-navigation", "sensor-fusion", "c2-systems"],
    badge: "tech",
    tag: "GROUND",
    status: "active",
  },
  {
    slug: "defense-sim",
    code: "SYS-008",
    name: "Defense Digital Twin",
    nameRu: "Цифровой двойник обороны",
    tagline: "Высокоточная симуляция для обучения и тестирования",
    description: "Среда высокоточного моделирования боевых сценариев на базе Unreal Engine 5 с hardware-in-the-loop поддержкой и генерацией синтетических данных для AI.",
    specs: [
      { label: "Физика", value: "Unreal Engine 5" },
      { label: "HIL", value: "Поддержка" },
      { label: "Сцены", value: ">50 театров" },
      { label: "Агенты", value: "до 2048" },
      { label: "Данные", value: "Синтетик AI dataset" },
    ],
    capabilities: ["digital-twin", "swarm-algorithms", "ai-targeting"],
    badge: "tech",
    tag: "SIM",
    status: "active",
  },
];

export function getSystem(slug: string): System | undefined {
  return SYSTEMS.find((s) => s.slug === slug);
}
