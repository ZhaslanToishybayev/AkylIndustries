export type Program = {
  slug: string;
  code: string;
  name: string;
  nameRu: string;
  partner: string;
  objective: string;
  scope: string[];
  badge: "tech" | "restricted" | "classified";
  tag: string;
  timeline: string;
};

export const PROGRAMS: Program[] = [
  {
    slug: "national-uav-program",
    code: "PROG-01",
    name: "National UAV Defense Program",
    nameRu: "Национальная программа UAV",
    partner: "МО РК",
    objective: "Создание отечественного флота тактических БПЛА для нужд Вооружённых сил РК.",
    scope: [
      "Разработка и серийное производство FPV AI платформ",
      "Обучение операторов и техников",
      "Создание инфраструктуры техобслуживания",
      "Локализация производства компонентов в Казахстане",
    ],
    badge: "restricted",
    tag: "МО · UAV",
    timeline: "2024–2026",
  },
  {
    slug: "border-security",
    code: "PROG-02",
    name: "Border Security Automation",
    nameRu: "Автоматизация охраны границ",
    partner: "КНБ РК",
    objective: "Автономные системы мониторинга и охраны государственной границы протяжённостью >7500 км.",
    scope: [
      "Развёртывание сети сенсорных узлов на границе",
      "ISR БПЛА для патрулирования участков",
      "AI-система анализа нарушений в реальном времени",
      "Интеграция с системами реагирования пограничных войск",
    ],
    badge: "classified",
    tag: "КНБ · BORDER",
    timeline: "2025–2028",
  },
  {
    slug: "critical-infrastructure",
    code: "PROG-03",
    name: "Critical Infrastructure Protection",
    nameRu: "Защита критической инфраструктуры",
    partner: "МО + МВД РК",
    objective: "Роботизированные системы охраны нефтегазовых объектов, АЭС и стратегических коммуникаций.",
    scope: [
      "Периметральная охрана UGV-роботами",
      "Противодроновые купола над объектами",
      "Центры мониторинга с AI-аналитикой",
      "Протоколы реагирования на инциденты",
    ],
    badge: "restricted",
    tag: "МО · CIP",
    timeline: "2024–2027",
  },
  {
    slug: "mine-clearance",
    code: "PROG-04",
    name: "National Mine Clearance Program",
    nameRu: "Национальная программа разминирования",
    partner: "КазИнж",
    objective: "Роботизированная очистка территорий от мин и ВОП совместно с Инженерными войсками РК.",
    scope: [
      "Автономные платформы обнаружения и нейтрализации",
      "Картографирование минных полей",
      "Обучение военных сапёров работе с роботами",
      "База данных угроз и отчётность ООН",
    ],
    badge: "restricted",
    tag: "КазИнж · EOD",
    timeline: "2024–2026",
  },
  {
    slug: "swarm-defense",
    code: "PROG-05",
    name: "Swarm Defense Initiative",
    nameRu: "Инициатива роевой обороны",
    partner: "МО РК · R&D",
    objective: "Разработка роевых тактик и систем управления для создания асимметричного превосходства.",
    scope: [
      "Алгоритмы тактического применения роёв",
      "Антироевые контрмеры и системы ПВО",
      "Учения с применением реальных роёв",
      "Доктрина применения роевых систем",
    ],
    badge: "classified",
    tag: "МО · SWARM",
    timeline: "2025–2029",
  },
  {
    slug: "digital-command",
    code: "PROG-06",
    name: "Digital Command Platform",
    nameRu: "Цифровая командная платформа",
    partner: "МО РК · C2",
    objective: "Единая цифровая платформа командования и управления силами на тактическом и оперативном уровне.",
    scope: [
      "Разработка Mission Core OS",
      "Интеграция UAV/UGV активов в единую картину",
      "Защищённые командные сети",
      "Обучение офицерского состава",
    ],
    badge: "tech",
    tag: "МО · C2",
    timeline: "2024–2027",
  },
  {
    slug: "defense-rd-center",
    code: "PROG-07",
    name: "National Defense R&D Center",
    nameRu: "Национальный оборонный R&D центр",
    partner: "МО + Назарбаев Университет",
    objective: "Создание государственного центра исследований и разработок в области оборонных технологий.",
    scope: [
      "Лаборатории AI, робототехники и РЭБ",
      "Программы докторантуры defense-tech",
      "Трансфер технологий в промышленность",
      "Международное оборонное сотрудничество",
    ],
    badge: "tech",
    tag: "МО · R&D",
    timeline: "2025–2030",
  },
  {
    slug: "export-program",
    code: "PROG-08",
    name: "Defense Export Program",
    nameRu: "Программа оборонного экспорта",
    partner: "КазЭкспортГарант",
    objective: "Позиционирование казахстанских оборонных технологий на международных рынках ЦASIA, MENA, Африка.",
    scope: [
      "Сертификация по стандартам экспортного контроля",
      "Партнёрства с defence prime-компаниями",
      "Демонстрационные программы для иностранных заказчиков",
      "Технологические офсеты и лицензирование",
    ],
    badge: "tech",
    tag: "ЭКСПОРТ",
    timeline: "2025–2028",
  },
];

export function getProgram(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}
