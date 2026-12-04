// Public copy is curated here. The renderer reads only the fields it uses.
// Never import private manifests, configuration, source files, or operational metadata.
export const site = 'https://a-zcare.github.io';
export const github = 'https://github.com/a-zcare';
export const careDemo = site + '/az-care-demo/';
export const intro =
  'Product concepts, client work and open-source tools. Demos use fictional data; each project states its real status.';

const demo = (path) => site + path;
const repo = (name) => github + '/' + name;

export const projects = [
  {
    id: 'az-platform',
    slug: 'az-platform',
    name: 'Platform',
    summary: 'Customer records, document workflows and intranet tools in one workspace.',
    group: 'products',
    category: 'Business platform',
    description:
      'A modular workspace for customer records, document workflows, intranet content and AI-assisted operations.',
    overview:
      'Platform brings everyday operations into one workspace. The public walkthrough uses fictional examples to show how teams could move between customer records, work queues, approvals and internal information.',
    status: 'Public product walkthrough',
    development:
      'The public walkthrough is a static mock-up with fictional records. The platform includes customer records, document workflows, an Intranet and background jobs.',
    color: 'blue',
    logo: { text: 'A–Z' },
    screenshots: [
      {
        file: 'showcase-platform.webp',
        card: {
          file: 'showcase-platform-card-640.webp',
          preview: 'showcase-platform-card-320.webp',
          width: 640,
          height: 251,
          alt: 'Sample dashboard showing work queues and fictional customer records',
        },
        width: 1200,
        height: 682,
        small: 'showcase-platform-640.webp',
        alt: 'Platform dashboard with work queues and example records',
        caption: 'Public walkthrough with fictional data',
      },
    ],
    demo: demo('/az-platform-demo/'),
    github: repo('az-platform-demo'),
    stack: ['TypeScript', 'Node.js', 'React', 'SQLite', 'HTML and CSS demo'],
    features: [
      ['CRM and work queues', 'Track contacts, customer work and follow-up tasks.'],
      [
        'Documents and approvals',
        'Organize documents and route reviews. The walkthrough also shows a simulated invoice review.',
      ],
      [
        'Intranet',
        'The platform includes news, a directory and an internal calendar. SharePoint and self-hosted variants are maintained separately.',
      ],
      [
        'AI and automation',
        'The platform supports local AI jobs and queue processing. The walkthrough shows a simulated queue summary.',
      ],
    ],
  },
  {
    id: 'az-care',
    slug: 'az-care',
    name: 'Care',
    summary: 'Try family check-ins and safety alerts on a simulated phone and watch.',
    group: 'products',
    category: 'Family safety concept',
    description:
      'Explore how a phone and wearable could help families check in and respond to a safety alert.',
    overview:
      'Care explores family check-ins across a mobile interface and a wearable. The Device Lab lets visitors try example journeys in the browser.',
    status: 'Interactive concept demo',
    development:
      'Device Lab uses fictional people and simulated health, location and SOS actions. The demo runs in the browser.',
    color: 'mint',
    logo: { file: 'care-mark.svg' },
    screenshots: [
      {
        file: 'showcase-care.webp',
        card: {
          file: 'showcase-care-640.webp',
          preview: 'showcase-care-card-320.webp',
          width: 640,
          height: 364,
        },
        width: 1200,
        height: 682,
        small: 'showcase-care-640.webp',
        alt: 'Phone and wearable controls in the Care Device Lab',
        caption: 'Device Lab with simulated device actions',
      },
      {
        file: 'care-phone.webp',
        width: 1200,
        height: 682,
        small: 'care-phone-640.webp',
        alt: 'Care phone concept and companion watch interface',
        caption: 'Public Care overview',
      },
    ],
    demo: careDemo,
    github: repo('az-care-demo'),
    links: [{ name: 'Device Lab', url: careDemo + 'device-lab.html' }],
    stack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      [
        'Mobile and wearable interfaces',
        'Explore phone and watch screens for family safety and check-ins.',
      ],
      ['Device Lab', 'Try interactive device controls and simulated SOS and health journeys.'],
    ],
  },
  {
    id: 'azella',
    slug: 'azella',
    name: 'Azella',
    summary: 'A Telegram and Discord assistant for personal catalogs and optional AI.',
    group: 'products',
    category: 'Messaging assistant',
    description: 'A Telegram and Discord assistant for personal catalogs and optional AI.',
    overview:
      'Azella helps save, organize and find books, films, recipes, places and other personal entries. Discord has a standalone assistant mode and can connect to Studio for shared catalog workflows.',
    status: 'Published source',
    development:
      'Telegram and Discord ship as separate packages with a shared Core. Studio is optional. A separate, optional Mute Sync service can be enabled for Discord.',
    color: 'blue',
    logo: { file: 'azella-mark.webp' },
    screenshots: [
      {
        file: 'azella-concept.svg',
        width: 1200,
        height: 700,
        alt: 'Concept illustration of an Azella conversation and fictional catalog items',
        caption: 'Concept illustration · fictional catalog',
      },
    ],
    github: repo('azella'),
    links: [{ name: 'Releases', url: repo('azella') + '/releases' }],
    stack: ['Python', 'SQLite', 'PostgreSQL for Studio', 'Docker Compose'],
    features: [
      ['Telegram catalogs', 'Save and find films, books, recipes, places and other entries.'],
      [
        'Discord assistant',
        'Use standalone commands and optional AI, or connect Studio and Core for catalog features.',
      ],
      [
        'Shared Core and Studio',
        'Core shares providers and catalog metadata. Studio supports configured linked accounts and queued delivery.',
      ],
    ],
  },
  {
    id: 'taxsolutions',
    slug: 'taxsolutions',
    name: 'TaxSolutions',
    summary: 'An accounting site concept for services and consultation booking.',
    group: 'clients',
    category: 'Accounting services',
    description:
      'An accounting services website concept with service information and consultation scheduling flows.',
    overview:
      'The site shows how a visitor can explore accounting services and find the next step for a consultation.',
    status: 'Public concept demo',
    development:
      'The demo uses fictional details. Booking and contact forms display notices in place of sending submissions.',
    color: 'sky',
    logo: { file: 'tax-mark.svg' },
    screenshots: [
      {
        file: 'showcase-taxsolutions-en.webp',
        card: {
          file: 'showcase-taxsolutions-en-640.webp',
          preview: 'showcase-taxsolutions-en-card-320.webp',
          width: 640,
          height: 364,
        },
        width: 1200,
        height: 682,
        small: 'showcase-taxsolutions-en-640.webp',
        alt: 'English TaxSolutions demo with accounting services and consultation options',
        caption: 'Public English demo',
      },
    ],
    demo: demo('/taxsolutions/en/'),
    github: repo('taxsolutions'),
    stack: ['Next.js static export', 'React', 'TypeScript'],
    features: [
      ['Service discovery', 'Browse accounting and tax service information.'],
      [
        'Scheduling and contact flows',
        'See how a consultation request or contact action would begin.',
      ],
    ],
  },
  {
    id: 'flower-paradise',
    slug: 'flower-paradise',
    name: 'Flower Paradise',
    summary: 'A florist storefront concept with seasonal bouquets and a simulated cart.',
    group: 'clients',
    category: 'Florist storefront',
    description:
      'A florist storefront concept with seasonal collections, interactive bouquet options and a simulated cart.',
    overview:
      'Browse flowers, explore seasonal arrangements and try ordering with fictional products and prices. Choose EN in the demo’s language menu to switch from Latvian to English.',
    status: 'Public concept demo',
    development:
      'Cart, checkout and reservation flows are browser-local simulations. The demo uses fictional order data.',
    color: 'rose',
    logo: { file: 'flower-mark.svg' },
    screenshots: [
      {
        file: 'showcase-flower-paradise.webp',
        card: {
          file: 'showcase-flower-paradise-640.webp',
          preview: 'showcase-flower-paradise-card-320.webp',
          width: 640,
          height: 364,
        },
        width: 1200,
        height: 682,
        small: 'showcase-flower-paradise-640.webp',
        alt: 'Flower Paradise storefront with seasonal bouquet photography',
        caption: 'Public storefront demo in English',
      },
    ],
    demo: demo('/FlowerParadise/'),
    github: repo('FlowerParadise'),
    stack: ['HTML', 'CSS', 'JavaScript', 'Service worker'],
    features: [
      ['Seasonal storefront', 'Browse floral collections and individual arrangements.'],
      [
        'Interactive configurators',
        'Explore bouquet and gift options before trying the simulated cart.',
      ],
      ['Ordering flow', 'Try checkout and reservation paths using demo data.'],
    ],
  },
  {
    id: 'az-ai-center',
    slug: 'az-ai-center',
    name: 'AI Center',
    summary: 'Launch coding agents, queue tasks and manage optional local AI services.',
    group: 'tools',
    category: 'Local AI tooling',
    description:
      'Launch coding agents, manage a persistent task queue and run optional local AI services from one workspace.',
    overview:
      'AI Center launches Claude Code or Codex, manages the task queue and connects to optional local models through Ollama. Agent Kit is a reusable catalog of workflow instructions that you can use on its own or select per project in AI Center.',
    status: 'Published source and releases',
    development:
      'Public releases and setup documentation are available. Providers, models and optional services depend on the local setup.',
    color: 'violet',
    logo: { file: 'ai-mark.svg' },
    screenshots: [
      {
        file: 'ai-center.webp',
        card: {
          file: 'ai-center-card-640.webp',
          preview: 'ai-center-card-320.webp',
          width: 640,
          height: 439,
          alt: 'Launcher controls for local services, applications and coding agents',
        },
        width: 644,
        height: 768,
        alt: 'AI Center launcher in a test session with agent, service and queue controls',
        caption: 'Launcher with a public test fixture',
      },
    ],
    github: repo('az-local-ai'),
    links: [
      { name: 'Releases', url: repo('az-local-ai') + '/releases' },
      { name: 'Agent Kit', url: repo('az-agent-kit') },
    ],
    stack: ['Python', 'Shell', 'tmux', 'Ollama'],
    features: [
      [
        'Agent launcher',
        'Choose a project and launch a configured agent with that project as context.',
      ],
      ['Persistent task queue', 'View task status and pause, resume or retry queue work.'],
      [
        'Agent Kit sources',
        'Select workflows for planning, implementation, testing and release review. AI Center pins Git catalogs to a commit and can also read local catalogs.',
      ],
    ],
  },
  {
    id: 'chrome-tabdeck',
    slug: 'chrome-tabdeck',
    name: 'Top Deck',
    summary: 'A Chrome new tab workspace for bookmarks, notes and calendars.',
    group: 'tools',
    category: 'Browser extension',
    description:
      'A Chrome new tab workspace for visual bookmarks, notes, search and calendar views.',
    overview: 'Top Deck makes the new tab page a place to organize and retrieve links and notes.',
    status: 'Published source and releases',
    development:
      'Public releases are available. Bookmark and Google Calendar integrations use optional permissions.',
    color: 'amber',
    logo: { file: 'tabdeck-mark.png' },
    screenshots: [
      {
        file: 'tabdeck.webp',
        card: {
          file: 'tabdeck-640.webp',
          preview: 'tabdeck-card-320.webp',
          width: 640,
          height: 400,
        },
        width: 1200,
        height: 750,
        small: 'tabdeck-640.webp',
        alt: 'Top Deck workspace with bookmark tiles and workspace settings',
        caption: 'Top Deck workspace in Chrome',
      },
    ],
    github: repo('chrome-tabdeck'),
    links: [{ name: 'Releases', url: repo('chrome-tabdeck') + '/releases' }],
    stack: ['TypeScript', 'React', 'Chrome Manifest V3'],
    features: [
      ['Visual bookmarks', 'Organize links into groups and profiles.'],
      ['Notes and search', 'Find tiles, Chrome bookmarks and notes from the workspace.'],
      ['Calendar', 'View local events and optionally connect Google Calendar.'],
    ],
  },
];
