export type Capability = {
  slug: string;
  code: string;
  name: string;
  nameRu: string;
  summary: string;
  details: string[];
  badge: "tech" | "restricted" | "classified";
  tag: string;
};

export const CAPABILITIES: Capability[] = [
  {
    slug: "autonomous-navigation",
    code: "CAP-01",
    name: "Autonomous Navigation",
    nameRu: "Автономная навигация",
    summary: "GPS-denied навигация для UAV/UGV с использованием SLAM, visual odometry и инерциальных систем.",
    details: [
      "SLAM-алгоритмы для картографирования в реальном времени",
      "Visual odometry без GPS в закрытых пространствах",
      "Fusion данных IMU, LiDAR, камер и радара",
      "Terrain-following для малых высот",
    ],
    badge: "tech",
    tag: "NAV",
  },
  {
    slug: "ai-targeting",
    code: "CAP-02",
    name: "AI Targeting Systems",
    nameRu: "AI-системы наведения",
    summary: "Нейросетевое обнаружение и классификация целей с автономным наведением и трекингом.",
    details: [
      "YOLOv8-based объектная детекция в реальном времени",
      "Multi-target tracking с Kalman filter",
      "Классификация типов целей: техника, персонал, дроны",
      "Thermal + RGB fusion для всепогодной работы",
    ],
    badge: "classified",
    tag: "AI",
  },
  {
    slug: "swarm-algorithms",
    code: "CAP-03",
    name: "Swarm Intelligence",
    nameRu: "Роевой интеллект",
    summary: "Алгоритмы децентрализованной координации для роёв до 512 агентов UAV/UGV.",
    details: [
      "Distributed consensus без центрального сервера",
      "Collision avoidance в плотных роях",
      "Динамическое распределение задач между агентами",
      "Mesh-сеть для ad-hoc связи роя",
    ],
    badge: "classified",
    tag: "SWARM",
  },
  {
    slug: "counter-uav",
    code: "CAP-04",
    name: "Counter-UAV Systems",
    nameRu: "Противодроновые системы",
    summary: "Обнаружение, классификация и нейтрализация малоразмерных БПЛА всех классов.",
    details: [
      "RF-детекция: 433MHz, 900MHz, 2.4GHz, 5.8GHz протоколы",
      "Radar-based tracking с точностью до 1м",
      "Кинетические и РЭБ методы нейтрализации",
      "Интеграция с системами C2 и ПВО",
    ],
    badge: "restricted",
    tag: "C-UAV",
  },
  {
    slug: "eod-detection",
    code: "CAP-05",
    name: "EOD & Mine Detection",
    nameRu: "Обнаружение ВОП и мин",
    summary: "Автономное обнаружение и нейтрализация взрывоопасных предметов и минных полей.",
    details: [
      "Ground-penetrating radar для обнаружения скрытых ИЭУ",
      "Metal detector fusion с AI-классификацией",
      "Автономная маршрутизация по минным полям",
      "Документирование и картографирование угроз",
    ],
    badge: "restricted",
    tag: "EOD",
  },
  {
    slug: "c2-systems",
    code: "CAP-06",
    name: "Command & Control",
    nameRu: "Системы C2",
    summary: "Тактические системы командования и управления для координации смешанных сил UAV/UGV.",
    details: [
      "Real-time situational awareness dashboard",
      "Mission planning с автоматической генерацией маршрутов",
      "Encrypted comms с AES-256 шифрованием",
      "Интеграция со стандартами NATO C2",
    ],
    badge: "tech",
    tag: "C2",
  },
  {
    slug: "edge-ai",
    code: "CAP-07",
    name: "Edge AI Computing",
    nameRu: "Вычисления Edge AI",
    summary: "Встраиваемые AI-модули для автономных решений в условиях ограниченных ресурсов и связи.",
    details: [
      "NVIDIA Jetson и custom FPGA платформы",
      "Квантизованные нейросети для 10W систем",
      "Inference <10ms для real-time задач",
      "Over-the-air обновления моделей",
    ],
    badge: "tech",
    tag: "EDGE",
  },
  {
    slug: "sensor-fusion",
    code: "CAP-08",
    name: "Sensor Fusion",
    nameRu: "Слияние данных сенсоров",
    summary: "Мультисенсорная интеграция: оптика, тепловизоры, радар, LiDAR в единую картину поля боя.",
    details: [
      "Kalman и particle filter fusion алгоритмы",
      "Thermal-RGB stereo для 3D восстановления сцены",
      "LiDAR point cloud processing в реальном времени",
      "SAR данные для разведки под покровом",
    ],
    badge: "tech",
    tag: "SENSOR",
  },
  {
    slug: "ew-systems",
    code: "CAP-09",
    name: "Electronic Warfare",
    nameRu: "Радиоэлектронная борьба",
    summary: "Средства РЭБ: глушение, спуфинг GPS/RF и защита собственных систем от РЭБ-атак.",
    details: [
      "Широкополосное подавление сигналов управления БПЛА",
      "GPS spoofing detection и ECCM-защита",
      "Software-defined radio платформа",
      "Направленное подавление 360° / ±45°",
    ],
    badge: "classified",
    tag: "EW",
  },
  {
    slug: "isr-platforms",
    code: "CAP-10",
    name: "ISR Platforms",
    nameRu: "Разведка и наблюдение",
    summary: "Разведывательно-дозорные платформы для сбора, обработки и распределения разведданных.",
    details: [
      "Persistent surveillance UAV с эндurance >6 часов",
      "EO/IR гиростабилизированные камеры 4K",
      "Автоматическая генерация разведывательных отчётов",
      "Encrypted data link с наземными станциями",
    ],
    badge: "restricted",
    tag: "ISR",
  },
  {
    slug: "digital-twin",
    code: "CAP-11",
    name: "Defense Digital Twin",
    nameRu: "Цифровой двойник обороны",
    summary: "Цифровые двойники для моделирования боевых сценариев, тестирования и обучения операторов.",
    details: [
      "Физически корректная симуляция на Unreal Engine 5",
      "Hardware-in-the-loop (HIL) тестирование",
      "Генерация синтетических данных для обучения AI",
      "Интеграция с реальными системами C2",
    ],
    badge: "tech",
    tag: "SIM",
  },
  {
    slug: "comms-security",
    code: "CAP-12",
    name: "Secure Communications",
    nameRu: "Защищённые коммуникации",
    summary: "Военные протоколы связи с квантово-устойчивым шифрованием и anti-jamming защитой.",
    details: [
      "FHSS и DSSS spread spectrum для anti-jamming",
      "Post-quantum криптография (CRYSTALS-Kyber)",
      "Mesh-сеть самовосстановления при выходе узлов",
      "COMSEC соответствие стандартам МО РК",
    ],
    badge: "restricted",
    tag: "COMM",
  },
];

export function getCapability(slug: string): Capability | undefined {
  return CAPABILITIES.find((c) => c.slug === slug);
}
