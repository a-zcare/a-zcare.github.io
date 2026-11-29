const host = 'https://a-zcare.github.io';

export const projects = [
  {
    name: 'A-Z Care',
    description: [
      'A family safety concept with interactive phone and watch simulations.',
      'Ģimenes drošības koncepts ar interaktīvām tālruņa un pulksteņa simulācijām.',
      'Концепция семейной безопасности с интерактивными симуляциями телефона и часов.',
    ],
    image: 'showcase-care.webp',
    demo: `${host}/az-care-demo/`,
  },
  {
    name: 'A-Z Platform',
    description: [
      'A workspace for managing customers, documents, tasks, and requests.',
      'Darba vide klientu, dokumentu, uzdevumu un pieprasījumu pārvaldībai.',
      'Рабочая среда для управления клиентами, документами, задачами и заявками.',
    ],
    image: 'showcase-platform.webp',
    demo: `${host}/az-platform-demo/`,
  },
  {
    name: 'TaxSolutions',
    description: [
      'A website for exploring accounting services and tax consultations.',
      'Vietne, kur iepazīt grāmatvedības pakalpojumus un nodokļu konsultācijas.',
      'Сайт бухгалтерских услуг и налоговых консультаций.',
    ],
    image: [
      'showcase-taxsolutions-en.webp',
      'showcase-taxsolutions-lv.webp',
      'showcase-taxsolutions-ru.webp',
    ],
    demo: [`${host}/taxsolutions/en/`, `${host}/taxsolutions/lv/`, `${host}/taxsolutions/ru/`],
  },
  {
    name: 'Flower Paradise',
    description: [
      'A florist storefront with bouquet collections for different occasions.',
      'Ziedu veikala vitrīna ar pušķu kolekcijām dažādiem notikumiem.',
      'Витрина цветочного магазина с коллекциями букетов для разных поводов.',
    ],
    image: 'showcase-flower-paradise.webp',
    demo: `${host}/FlowerParadise/`,
  },
];

export const tools = [
  {
    name: 'Top Deck',
    description: [
      'A Chrome new tab with visual bookmarks and notes.',
      'Chrome jaunā cilne ar vizuālajām grāmatzīmēm un piezīmēm.',
      'Новая вкладка Chrome с визуальными закладками и заметками.',
    ],
  },
  {
    name: 'Agent Kit',
    description: [
      'Reusable instructions and workflows for AI-assisted software development.',
      'Atkārtoti izmantojamas instrukcijas un darba plūsmas programmatūras izstrādei ar MI.',
      'Готовые инструкции и рабочие процессы для разработки с ИИ.',
    ],
  },
  {
    name: 'Local AI',
    description: [
      'A toolkit for trying out local AI models on everyday tasks.',
      'Rīku komplekts lokālo MI modeļu izmēģināšanai ikdienas uzdevumos.',
      'Набор инструментов для проверки локальных моделей ИИ на повседневных задачах.',
    ],
  },
  {
    name: 'Document AI',
    description: [
      'A tool for extracting and reviewing text from scans and PDFs.',
      'Rīks teksta izgūšanai no skenētiem dokumentiem un PDF failiem un tā pārbaudei.',
      'Инструмент для извлечения и проверки текста из сканов и PDF.',
    ],
  },
];

export const languages = ['en', 'lv', 'ru'];
export const title = 'A-Z Ecosystem';

export const copy = {
  intro: [
    'I build software for family safety and business operations, along with client websites and tools for everyday work.',
    'Es veidoju risinājumus ģimenes drošībai un uzņēmumu darbam, kā arī klientu vietnes un rīkus ikdienai.',
    'Создаю приложения для семейной безопасности и бизнеса, сайты для клиентов и инструменты для повседневной работы.',
  ],
  skip: ['Skip to projects', 'Pāriet pie projektiem', 'Перейти к проектам'],
  navigation: ['On this page', 'Šajā lapā', 'На этой странице'],
  projects: ['Projects', 'Projekti', 'Проекты'],
  tools: ['Tools', 'Rīki', 'Инструменты'],
  languages: ['Language', 'Valoda', 'Язык'],
  system: ['System', 'Sistēmas', 'Системная'],
  light: ['Light', 'Gaišā', 'Светлая'],
  dark: ['Dark', 'Tumšā', 'Тёмная'],
  theme: ['Theme', 'Motīvs', 'Тема'],
  demo: ['Open demo', 'Atvērt demonstrāciju', 'Открыть демо'],
  screenshot: ['Screenshot', 'Ekrānattēls', 'Скриншот'],
};
