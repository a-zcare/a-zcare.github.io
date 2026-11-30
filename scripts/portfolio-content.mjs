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
      'Manage customers, documents, tasks, and requests in one workspace with Document AI for scans and PDFs.',
      'Klienti, dokumenti, uzdevumi un pieprasījumi vienuviet, ar Document AI skenējumiem un PDF failiem.',
      'Клиенты, документы, задачи и заявки в одном рабочем пространстве с Document AI для сканов и PDF.',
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
  {
    name: 'Device Lab',
    description: [
      'Explore the A-Z Care devices and watch interface.',
      'Iepazīstiet A-Z Care ierīces un pulksteņa saskarni.',
      'Посмотрите устройства A-Z Care и интерфейс часов.',
    ],
    image: 'device-lab.png',
    demo: `${host}/az-care-demo/device-lab.html`,
  },
];

export const intranet = {
  name: ['Intranet', 'Iekštīkls', 'Интранет'],
  description: [
    'An employee portal for company news, internal documents, contacts, and time off.',
    'Darbinieku portāls uzņēmuma ziņām, iekšējiem dokumentiem, kontaktiem un prombūtnei.',
    'Портал для сотрудников с новостями, внутренними документами, контактами и календарём отсутствий.',
  ],
  platforms: [
    'Available as a SharePoint Online web part with Microsoft Graph, or as a self-hosted application with PostgreSQL and Keycloak.',
    'Pieejams kā SharePoint Online tīmekļa daļa ar Microsoft Graph vai kā pašmitināta lietotne ar PostgreSQL un Keycloak.',
    'Две версии портала: веб-часть SharePoint Online с Microsoft Graph и приложение для самостоятельного размещения с PostgreSQL и Keycloak.',
  ],
  features: [
    {
      title: ['News and announcements', 'Ziņas un paziņojumi', 'Новости и объявления'],
      text: [
        'The home page brings together news, announcements, quick links, and daily content. Editors can publish and archive announcements.',
        'Sākumlapā ir ziņas, paziņojumi, ātrās saites un dienas saturs. Redaktori var publicēt un arhivēt paziņojumus.',
        'На главной собраны новости, объявления, быстрые ссылки и материалы дня. Редакторы могут публиковать и архивировать объявления.',
      ],
    },
    {
      title: ['Documents and search', 'Dokumenti un meklēšana', 'Документы и поиск'],
      text: [
        'Browse folders, preview or download files, and save items to favorites. Global search covers employees, documents, and announcements.',
        'Pārlūkojiet mapes, priekšskatiet un lejupielādējiet failus, kā arī saglabājiet vienumus izlasē. Meklēšana aptver darbiniekus, dokumentus un paziņojumus.',
        'В библиотеке можно открывать папки, просматривать и скачивать файлы, а также добавлять материалы в избранное. Общий поиск охватывает сотрудников, документы и объявления.',
      ],
    },
    {
      title: ['Contacts and time off', 'Kontakti un prombūtne', 'Контакты и отпуска'],
      text: [
        'Find colleagues and their contact details. Record vacation and other absences, assign a substitute, and switch between weekly, monthly, and list views.',
        'Atrodiet kolēģus un viņu kontaktinformāciju. Reģistrējiet atvaļinājumus un citu prombūtni, norādiet aizvietotāju un pārslēdzieties starp nedēļas, mēneša un saraksta skatu.',
        'В справочнике есть контакты коллег. Сотрудники могут внести отпуск или другое отсутствие, указать заместителя и открыть календарь на неделю, месяц или в виде списка.',
      ],
    },
    {
      title: ['Portal administration', 'Portāla pārvaldība', 'Управление порталом'],
      text: [
        'User, moderator, and administrator roles govern editing and settings. Administrators can configure navigation, links, and widgets. The self-hosted version also records audit events.',
        'Lietotāja, moderatora un administratora lomas nosaka rediģēšanas un iestatījumu tiesības. Administratori var pielāgot navigāciju, saites un logrīkus. Pašmitinātā versija reģistrē arī audita notikumus.',
        'Роли сотрудника, модератора и администратора определяют доступ к редактированию и настройкам. Администраторы настраивают навигацию, ссылки и виджеты. В автономной версии также ведётся журнал аудита.',
      ],
    },
  ],
};

export const toolGroups = [
  {
    title: ['Browser', 'Pārlūks', 'Браузер'],
    tools: [
      {
        name: 'Top Deck',
        repo: 'https://github.com/a-zcare/top-deck',
        description: [
          'A Chrome new tab with visual bookmarks and notes.',
          'Chrome jaunā cilne ar vizuālajām grāmatzīmēm un piezīmēm.',
          'Новая вкладка Chrome с визуальными закладками и заметками.',
        ],
      },
      {
        name: 'Browser Bookmarks',
        description: [
          'Illustrations for bookmark tiles on browser start pages.',
          'Ilustrācijas grāmatzīmju elementiem pārlūka sākumlapā.',
          'Иллюстрации для плиток закладок на стартовой странице браузера.',
        ],
      },
    ],
  },
  {
    title: ['Artificial Intelligence', 'Mākslīgais intelekts', 'Искусственный интеллект'],
    tools: [
      {
        name: 'AZ Agent Kit',
        repo: 'https://github.com/a-zcare/az-agent-kit-public',
        description: [
          'Reusable instructions and workflows for AI coding agents.',
          'Atkārtoti izmantojamas instrukcijas un darba plūsmas MI izstrādes aģentiem.',
          'Готовые инструкции и рабочие процессы для ИИ-агентов разработки.',
        ],
      },
      {
        name: 'AZ Local AI',
        repo: 'https://github.com/a-zcare/az-local-ai-public',
        description: [
          'Run models and AI tools locally for chat, document search, and creative work.',
          'Darbiniet modeļus un MI rīkus lokāli tērzēšanai, dokumentu meklēšanai un radošam darbam.',
          'Локальный запуск моделей и ИИ-инструментов для чата, поиска по документам и творческих задач.',
        ],
      },
    ],
  },
  {
    title: ['Bots and Integrations', 'Boti un integrācijas', 'Боты и интеграции'],
    tools: [
      {
        name: 'Azella for Telegram',
        repo: 'https://github.com/a-zcare/azella-telegram',
        localizedName: ['Azella for Telegram', 'Azella Telegram platformai', 'Azella для Telegram'],
        description: [
          'A Telegram bot for searching and organizing a personal catalog, with optional AI.',
          'Telegram bots personīgā kataloga meklēšanai un kārtošanai ar izvēles MI funkcijām.',
          'Бот Telegram для поиска и ведения личного каталога с опциональными функциями ИИ.',
        ],
      },
      {
        name: 'Azella for Discord',
        localizedName: ['Azella for Discord', 'Azella Discord platformai', 'Azella для Discord'],
        description: [
          'A Discord bot for private AI chat using a provider you configure.',
          'Discord bots privātai MI tērzēšanai ar jūsu izvēlētu pakalpojuma sniedzēju.',
          'Бот Discord для личного чата с ИИ через настроенного вами провайдера.',
        ],
      },
      {
        name: 'Mute Sync',
        repo: 'https://github.com/a-zcare/mute-sync',
        description: [
          'Share a private Discord mute list with a group and track manual mute confirmations.',
          'Kopīgojiet privātu Discord apklusināšanas sarakstu ar grupu un sekojiet manuālajiem apstiprinājumiem.',
          'Общий список заглушения для закрытой группы Discord с отметками о ручном отключении звука.',
        ],
      },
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
  skipCase: ['Skip to case study', 'Pāriet pie projekta apraksta', 'Перейти к кейсу'],
  navigation: ['Site sections', 'Vietnes sadaļas', 'Разделы сайта'],
  projects: ['Projects', 'Projekti', 'Проекты'],
  tools: ['Tools', 'Rīki', 'Инструменты'],
  languages: ['Language', 'Valoda', 'Язык'],
  caseStudy: ['View case study', 'Skatīt projekta aprakstu', 'Смотреть кейс'],
  caseIllustration: [
    'Illustration using fictional employee and document data',
    'Ilustrācijā izmantoti izdomāti darbinieku un dokumentu dati',
    'Иллюстрация с вымышленными сотрудниками и документами',
  ],
  repositories: ['View on GitHub', 'Skatīt GitHub', 'Открыть на GitHub'],
  mockNews: [
    'Office seed swap on Friday',
    'Piektdien birojā notiks sēklu apmaiņa',
    'В пятницу в офисе обмен семенами',
  ],
  mockDocument: [
    'Office garden guide.pdf',
    'Biroja dārza ceļvedis.pdf',
    'Памятка об офисном саде.pdf',
  ],
  mockCalendar: ['Absence calendar', 'Prombūtnes kalendārs', 'Календарь отсутствий'],
  mockVacation: ['Vacation · 8–10 June', 'Atvaļinājums · 8.–10. jūnijs', 'Отпуск · 8–10 июня'],
  demo: ['Open demo', 'Atvērt demonstrāciju', 'Открыть демо'],
  screenshot: ['Screenshot', 'Ekrānattēls', 'Скриншот'],
};
