const host = 'https://a-zcare.github.io';

export const projects = [
  {
    name: 'A-Z Care',
    description: [
      'Interactive phone and watch simulations for family safety.',
      'Interaktīvas tālruņa un pulksteņa simulācijas ģimenes drošībai.',
      'Интерактивные симуляции телефона и часов для семейной безопасности.',
    ],
    image: 'showcase-care.webp',
    demo: `${host}/az-care-demo/`,
  },
  {
    name: 'A-Z Platform',
    description: [
      'Manage customers, documents, tasks, and requests in one workspace.',
      'Klienti, dokumenti, uzdevumi un pieprasījumi vienuviet.',
      'Клиенты, документы, задачи и заявки в одном рабочем пространстве.',
    ],
    image: 'showcase-platform.webp',
    demo: `${host}/az-platform-demo/`,
  },
  {
    name: 'TaxSolutions',
    description: [
      'A website for accounting services and tax advice.',
      'Grāmatvedības pakalpojumu un nodokļu konsultāciju vietne.',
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
      'A florist storefront with bouquets for every occasion.',
      'Ziedu veikala vitrīna ar pušķiem dažādiem notikumiem.',
      'Витрина цветочного магазина с букетами на разные случаи.',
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
    'My portfolio of family safety products, business software, and client websites.',
    'Mans portfolio ar risinājumiem ģimenes drošībai un uzņēmumu darbam, kā arī klientu vietnēm.',
    'Моё портфолио продуктов для семейной безопасности и бизнеса, а также сайтов для клиентов.',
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
