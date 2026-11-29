export const sections = [
  {
    id: 'commercial',
    title: ['Commercial Products', 'Komerciālie produkti', 'Коммерческие продукты'],
    projects: [
      {
        name: 'A-Z Care',
        status: 'prototype',
        stack: 'HTML · CSS · JavaScript',
        description: [
          'A family-safety concept with interactive phone and watch simulations.',
          'Ģimenes drošības koncepts ar interaktīvām tālruņa un pulksteņa simulācijām.',
          'Концепция семейной безопасности с интерактивными симуляциями телефона и часов.',
        ],
        problem: [
          'Explore how a family could respond to an alert or suspicious message before relying on a real device.',
          'Izpētīt, kā ģimene varētu reaģēt uz trauksmi vai aizdomīgu ziņu, pirms paļauties uz reālu ierīci.',
          'Понять, как семья может отреагировать на сигнал тревоги или подозрительное сообщение, прежде чем полагаться на реальное устройство.',
        ],
        image: 'care.png',
        demo: '/az-care-demo/',
      },
      {
        name: 'A-Z Platform',
        status: 'mvp',
        stack: 'React · TypeScript · Node.js',
        description: [
          'A modular workspace for everyday business operations.',
          'Modulāla darba vide ikdienas uzņēmējdarbības procesiem.',
          'Модульная рабочая среда для повседневных бизнес-процессов.',
        ],
        problem: [
          'Bring scattered records, tasks and approvals into a shared workflow.',
          'Apvienot izkaisītus ierakstus, uzdevumus un apstiprinājumus kopīgā darba plūsmā.',
          'Объединить разрозненные записи, задачи и согласования в общем рабочем процессе.',
        ],
        demo: '/az-platform-demo/',
      },
    ],
  },
  {
    id: 'clients',
    title: ['Client Projects', 'Klientu projekti', 'Клиентские проекты'],
    projects: [
      {
        name: 'TaxSolutions',
        status: 'workingConcept',
        stack: 'Next.js · TypeScript',
        description: [
          'A concept for presenting tax and accounting services online.',
          'Nodokļu un grāmatvedības pakalpojumu tiešsaistes prezentācijas koncepts.',
          'Концепт сайта налоговых и бухгалтерских услуг.',
        ],
        problem: [
          'Help people understand the services and find the right next step.',
          'Palīdzēt cilvēkiem izprast pakalpojumus un izvēlēties nākamo soli.',
          'Помочь посетителям разобраться в услугах и выбрать следующий шаг.',
        ],
        image: 'taxsolutions.png',
        demo: [
          'https://a-zcare.github.io/taxsolutions/en',
          'https://a-zcare.github.io/taxsolutions/lv',
          'https://a-zcare.github.io/taxsolutions/ru',
        ],
      },
      {
        name: 'Flower Paradise',
        status: 'concept',
        stack: 'React · TypeScript · Vite',
        description: [
          'A florist storefront concept with bouquet collections and occasion-based browsing.',
          'Ziedu veikala koncepts ar pušķu kolekcijām un izvēli pēc notikuma.',
          'Концепт витрины цветочного магазина с коллекциями букетов и подбором по поводу.',
        ],
        problem: [
          'Make it easier to find flowers suited to a particular occasion.',
          'Atvieglot konkrētam notikumam piemērotu ziedu atrašanu.',
          'Упростить поиск цветов для конкретного события.',
        ],
        image: 'flower-paradise.png',
        demo: 'https://a-zcare.github.io/FlowerParadise/',
      },
    ],
  },
  {
    id: 'open-source',
    title: ['Open Source', 'Atvērtais pirmkods', 'Открытый код'],
    projects: [
      {
        name: 'Top Deck',
        status: 'workingCandidate',
        stack: 'Chrome Manifest V3 · React · TypeScript',
        description: [
          'A Chrome new-tab extension for visual bookmarks and notes.',
          'Chrome jaunās cilnes paplašinājums vizuālajām grāmatzīmēm un piezīmēm.',
          'Расширение новой вкладки Chrome для визуальных закладок и заметок.',
        ],
        problem: [
          'Keep frequently used links and quick notes within reach.',
          'Turēt bieži lietotās saites un īsās piezīmes pa rokai.',
          'Держать часто используемые ссылки и короткие заметки под рукой.',
        ],
      },
      {
        name: 'az-agent-kit',
        status: 'workingCandidate',
        stack: 'Markdown · Python',
        description: [
          'Reusable instructions and workflows for AI-assisted engineering.',
          'Atkārtoti izmantojamas instrukcijas un darba plūsmas inženierijai ar MI atbalstu.',
          'Переиспользуемые инструкции и рабочие процессы для разработки с ИИ.',
        ],
        problem: [
          'Carry review and delivery practices between projects without rebuilding them each time.',
          'Pārnest pārbaudes un piegādes praksi starp projektiem, to ikreiz neizstrādājot no jauna.',
          'Переносить практики ревью и поставки между проектами без их повторной настройки с нуля.',
        ],
      },
    ],
  },
  {
    id: 'ai-tools',
    title: ['AI Tools', 'MI rīki', 'Инструменты ИИ'],
    projects: [
      {
        name: 'az-local-ai',
        status: 'alpha',
        stack: 'Python · Ollama',
        description: [
          'A toolkit for experimenting with local AI workflows.',
          'Rīku komplekts eksperimentiem ar lokālām MI darba plūsmām.',
          'Набор инструментов для экспериментов с локальными ИИ-процессами.',
        ],
        problem: [
          'Evaluate local models on everyday tasks without a hosted model service.',
          'Novērtēt lokālos modeļus ikdienas uzdevumos bez mitināta modeļu pakalpojuma.',
          'Проверять локальные модели на повседневных задачах без облачного сервиса моделей.',
        ],
      },
      {
        name: 'Document AI',
        status: 'privatePrototype',
        stack: 'Python · Tesseract',
        description: [
          'A document-processing prototype for text extraction and review.',
          'Dokumentu apstrādes prototips teksta izgūšanai un pārskatīšanai.',
          'Прототип обработки документов для извлечения и проверки текста.',
        ],
        problem: [
          'Reduce manual transcription when information arrives as scans or PDFs.',
          'Mazināt manuālu pārrakstīšanu, ja informācija saņemta skenējumos vai PDF failos.',
          'Сократить ручной ввод, когда информация поступает в сканах или PDF.',
        ],
      },
    ],
  },
  {
    id: 'enterprise',
    title: ['Enterprise Solutions', 'Uzņēmumu risinājumi', 'Корпоративные решения'],
    projects: [
      {
        name: 'Security Awareness',
        status: 'workingPrivate',
        stack: 'Next.js · TypeScript · H5P',
        description: [
          'A workplace security-awareness learning platform.',
          'Darbinieku kiberdrošības izpratnes mācību platforma.',
          'Платформа обучения сотрудников основам кибербезопасности.',
        ],
        problem: [
          'Give teams a structured way to practise recognising suspicious messages.',
          'Dot komandām strukturētu veidu, kā trenēties atpazīt aizdomīgus ziņojumus.',
          'Дать командам структурированный способ тренироваться в распознавании подозрительных сообщений.',
        ],
      },
    ],
  },
  {
    id: 'research',
    title: [
      'Research and Experiments',
      'Pētniecība un eksperimenti',
      'Исследования и эксперименты',
    ],
    projects: [
      {
        name: 'A-Z Care Device Lab',
        status: 'simulation',
        stack: 'HTML · CSS · JavaScript',
        description: [
          'A browser lab for exploring simulated phone and watch interactions.',
          'Pārlūka laboratorija simulētu tālruņa un pulksteņa mijiedarbību izpētei.',
          'Браузерная лаборатория симуляций взаимодействия телефона и часов.',
        ],
        problem: [
          'Observe how device interfaces behave during a simulated SOS or loss of connectivity.',
          'Novērot ierīču saskarņu darbību simulēta SOS vai savienojuma zuduma laikā.',
          'Посмотреть, как ведут себя интерфейсы устройств при симуляции SOS или потере связи.',
        ],
        image: 'device-lab.png',
        demo: '/az-care-demo/device-lab.html',
      },
    ],
  },
];

export const languages = ['en', 'lv', 'ru'];

export const copy = {
  title: ['Project portfolio', 'Projektu portfolio', 'Портфолио проектов'],
  intro: [
    'Explore software products, concept sites and experiments. Each project lists its current status and any available demo.',
    'Iepazīstiet programmatūras produktus, konceptu vietnes un eksperimentus. Katram projektam norādīta tā pašreizējā stadija un pieejamā demonstrācija.',
    'Программные продукты, концепт-сайты и эксперименты. Для каждого проекта указаны его текущий статус и доступное демо.',
  ],
  skip: ['Skip to projects', 'Pāriet pie projektiem', 'Перейти к проектам'],
  categories: ['Project categories', 'Projektu kategorijas', 'Категории проектов'],
  languages: ['Language', 'Valoda', 'Язык'],
  system: ['System', 'Sistēmas', 'Системная'],
  light: ['Light', 'Gaišā', 'Светлая'],
  dark: ['Dark', 'Tumšā', 'Тёмная'],
  theme: ['Theme', 'Motīvs', 'Тема'],
  problem: ['Problem', 'Problēma', 'Задача'],
  stack: ['Technologies', 'Tehnoloģijas', 'Технологии'],
  demo: ['View demo', 'Skatīt demonstrāciju', 'Смотреть демо'],
  details: ['Project details', 'Par projektu', 'О проекте'],
  noDemo: [
    'Public demo unavailable',
    'Publiska demonstrācija nav pieejama',
    'Публичное демо недоступно',
  ],
  screenshot: ['Screenshot', 'Ekrānattēls', 'Скриншот'],
  status: {
    prototype: [
      'Prototype with public web simulation',
      'Prototips ar publisku tīmekļa simulāciju',
      'Прототип с публичной веб-симуляцией',
    ],
    mvp: ['Private MVP', 'Privāts MVP', 'Приватный MVP'],
    workingConcept: [
      'Working concept site',
      'Darbojoša koncepta vietne',
      'Работающий концепт-сайт',
    ],
    concept: ['Public concept demo', 'Publiska koncepta demonstrācija', 'Публичное концепт-демо'],
    workingCandidate: [
      'Working · Open source candidate',
      'Darbojas · Atvērtā pirmkoda kandidāts',
      'Работает · Кандидат в открытый код',
    ],
    alpha: ['Private alpha', 'Privāta alfa versija', 'Приватная альфа-версия'],
    privatePrototype: ['Private prototype', 'Privāts prototips', 'Приватный прототип'],
    workingPrivate: [
      'Working private project',
      'Darbojošs privāts projekts',
      'Работающий приватный проект',
    ],
    simulation: ['Public web simulation', 'Publiska tīmekļa simulācija', 'Публичная веб-симуляция'],
  },
};
