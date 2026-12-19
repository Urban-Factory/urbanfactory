/**
 * Тексты страниц (длинные блоки). Короткие строки интерфейса — в ui.ts.
 * EN — здесь; переводы — copy.hr.ts и copy.ru.ts (та же структура PageCopy).
 */
import type { Lang } from './ui';
import { hr } from './copy.hr.ts';
import { ru } from './copy.ru.ts';

type Item = { title: string; text: string };
type Group = { title: string; items: string[] };
// planning и engagement: форматы сгруппированы (задание 19.12.2026)
type GroupedBlock = { intro: string; groups: Group[] };

export interface PageCopy {
  services: {
    title: string;
    lead: string;
    analysis: { eyebrow: string; title: string; intro: string; questions: [string, string, string]; result: string; cta: string; subject: string; mapAlt: string; mapCaption: string };
    // investment: заголовок об опыте и три абзаца вместо intro (решение Михаила 19.12.2026)
    blocks: { planning: GroupedBlock; engagement: GroupedBlock; investment: { headline: string; paras: string[]; formats: string[] } };
    assetTypesTitle: string;
    assetTypes: string[];
    feature: { title: string; text: string; note: string };
    // «Сейчас в продаже» (Development & Investment): обобщённо, без цен, названий и адресов; картинки условные
    offer: {
      title: string; lead: string; cta: string; ctaAll: string; caption: string; subject: string;
      items: { id: 'marinas' | 'hotels' | 'land' | 'commercial' | 'shopping'; count: number; type: string; region: string; text: string }[];
    };
  };
  // Главная = страница агентства: lead — вводный абзац блока «Подход»
  agency: {
    lead: string;
    history: { year: string; title: string; text: string }[];
    approach: Item[];
    principles: Item[];
  };
  team: {
    // Блок «Основатель» на главной (#osnivac); summary — выделенная строка под биографией
    founder: { name: string; role: string; bio: string[]; summary: string; expertise: string[] };
    partners: { title: string; text: string }; // абзац «Партнёрская сеть» в блоке основателя
    // Участники проектов — блок «Project team» на страницах кейсов
    past: { project: string; people: { name: string; role: string }[] }[];
  };
  contact: { title: string; lead: string };
}

export const en: PageCopy = {
  services: {
    title: 'Services',
    lead: 'First we understand the place, then we propose a solution: a strategy for a city, an investment calculation for an owner, or a space for people.',
    analysis: {
      eyebrow: 'For every direction',
      title: 'First, understand the place',
      intro: 'Before any strategy or investment we answer three questions:',
      questions: ['What is allowed here', 'How people and goods get here', 'What will surround this place in ten years'],
      result: 'You receive a short report with maps. The site analysis is a paid service; the first consultation, where we agree on its scope, is free.',
      cta: 'Request a site analysis',
      subject: 'Site analysis',
      mapAlt: 'Schematic map of a site with numbered points: planning conditions, access by tram and road, and development planned around it',
      mapCaption: 'Schematic example, not a real site',
    },
    blocks: {
      planning: {
        intro:
          'We prepare strategies built to fit real budgets — from development strategies for small towns to tram, rail and cycling networks for a metropolitan region, and housing programmes for cities and developers. We check every project against real costs, real operators and real timelines, so it is ready for implementation from day one. We build traffic analyses with open-source tools and AI: the client receives a model to check and rerun on its own.',
        groups: [
          {
            title: 'Strategy and research',
            items: [
              'Development strategies at every scale: district, city, agglomeration, region',
              'Urban research: surveys, mobility data, stakeholder interviews',
              'Analytical groundwork for spatial plans: existing conditions, scenarios, indicators',
              'Housing programmes',
            ],
          },
          {
            title: 'Public transport and active mobility',
            items: [
              'Public transport: tram and light rail, urban and suburban rail, bus and trolleybus; interchanges and integrated fares',
              'Walking and cycling networks',
              'Sustainable urban mobility plans (SUMP)',
            ],
          },
          {
            title: 'Traffic analysis and data',
            items: [
              'Transport and parking studies',
              'Traffic modelling and microsimulation of intersections and networks',
              'Traffic counts from video with automatic detection of vehicles and pedestrians',
              'Traffic impact assessment of new developments',
              'Accessibility analysis: public transport, walking and cycling (15-minute city)',
            ],
          },
          {
            title: 'Funding and documentation',
            items: [
              'Feasibility studies and cost-benefit analysis (CBA)',
              'Project economics and partnership models',
              'Preparation and management of EU projects',
              'Briefs and documentation for design competitions and tenders',
            ],
          },
        ],
      },
      investment: {
        headline: 'Over 20 years where real estate development meets urban planning',
        paras: [
          'We assess every site twice. As developers — what it will cost and what it will return. As urban planners — what it will give residents, the neighbourhood and the city in ten years: jobs, comfortable streets, places to live and unwind.',
          'Our experience covers the full cycle for developers: finding and assembling sites, resettlement, design, permits, commissioning and sales. Then city strategies, transport and spatial planning. Housing, offices, logistics, markets, shopping and business centres.',
          'Today every property passes both tests — investment and urban. Together with our partners we take a project from site selection to permits and sale.',
        ],
        formats: [
          'Site and property analysis: spatial plans, location information (lokacijska informacija), accessibility',
          'Pre-purchase due diligence: planning conditions, restrictions and risks',
          'Best use of a site: what is most worth building and in what volume',
          'Planning of sites and properties: industrial, tourism and port areas; internal layout',
          'Calculations and investment support',
          'Sale and purchase of properties as a registered real estate agency',
          'Support for foreign investors: how processes work in Croatia; a network of lawyers, builders and partner agencies',
        ],
      },
      engagement: {
        intro:
          'Change in a city starts with conversation. We run events and participatory processes and design streets, parks and waterfronts together with the people who will use them — from the first workshop to a concept, a competition brief and custom-made urban furniture.',
        groups: [
          {
            title: 'Engagement',
            items: [
              'City festivals and public-space events',
              'Forums, conferences and expert sessions',
              'Participatory workshops and community engagement',
              'Discussion series and video interviews',
              'Working with municipalities and public authorities during project preparation',
              'Partnerships with business, universities and NGOs',
            ],
          },
          {
            title: 'Design',
            items: [
              'Concepts for streets, squares and boulevards',
              'Parks, rivers and waterfronts',
              'Transport design concepts',
              'Participatory design',
              'Modular and temporary installations',
              'Custom-made urban furniture',
              '3D visualisation and video simulation of traffic and public spaces',
            ],
          },
        ],
      },
    },
    assetTypesTitle: 'Property types',
    assetTypes: ['Marinas and private ports', 'Hotels and tourism properties', 'Production and logistics sites', 'Development land', 'Other commercial properties', 'Shopping centres'],
    feature: {
      title: 'Urban furniture',
      text: 'We furnish the street like an interior: seating, shade, greenery and stops shaped around people and place.',
      note: 'Custom-made — available to order separately.',
    },
    offer: {
      title: 'Currently on offer',
      lead: 'Properties currently available through Urban Factory and our partner network. Details on request.',
      cta: 'Request details',
      ctaAll: 'Ask about a property',
      caption: 'Illustrative schemes, not the actual properties.',
      subject: 'Enquiry',
      items: [
        { id: 'marinas', count: 3, type: 'Marinas and private ports', region: 'Dalmatia', text: 'Marinas and private ports on the Adriatic coast.' },
        { id: 'hotels', count: 2, type: 'Hotels and tourism properties', region: 'Dalmatia', text: 'Hotels on the Adriatic coast.' },
        { id: 'land', count: 2, type: 'Development land', region: 'Zagreb', text: 'Development land for sale.' },
        { id: 'commercial', count: 2, type: 'Other commercial properties', region: 'Zagreb / Zagreb region', text: 'Commercial properties.' },
        { id: 'shopping', count: 1, type: 'Shopping centres', region: 'Zagreb', text: 'A shopping centre for sale in Zagreb. Information on request.' },
      ],
    },
  },
  agency: {
    lead: 'Urban Factory is an international consultancy for spatial planning and investment, founded in Rostov-on-Don in 2013 and based in Zagreb, Croatia, since 2020.',
    history: [
      {
        year: '2013',
        title: 'Born at a festival',
        text: 'Urban Factory began at Urban Festival Rostov — a city festival about public space in Rostov-on-Don, where the name and the idea of the agency first appeared.',
      },
      {
        year: '2013–2016',
        title: 'From events to concepts',
        text: 'Festivals and public-space projects grew into long-term work: a concept for the city tram network, a cycling concept, a modular micro-park and a bridge proposal for cyclists and pedestrians.',
      },
      {
        year: '2016–2019',
        title: 'Strategies and international exchange',
        text: 'A development strategy adopted by a city council, a participatory boulevard design, an agglomeration rail concept and the revival of a city river — and a steady exchange with partners in Recife, Brazil.',
      },
      {
        year: '2020',
        title: 'Working from Zagreb',
        text: 'The Rostov 300 expert platform was the agency’s last major project in Rostov-on-Don. In the same year it moved its headquarters to Zagreb, Croatia.',
      },
      {
        year: 'Today',
        title: 'Croatia and Europe',
        text: 'Urban Factory by MAVEK design works in Croatia and the region on spatial planning, mobility, investment and public space, with partners across Europe.',
      },
    ],
    approach: [
      { title: 'Research', text: 'Every project starts with the city as it is: data, history, people and the real resources at hand.' },
      { title: 'Concept', text: 'A clear idea that can be explained on one page and defended in any room.' },
      { title: 'Public support', text: 'Festivals, forums, workshops and media turn a concept into a goal the city shares.' },
      { title: 'Development', text: 'The project is developed in detail — design, documentation and briefs for competitions and tenders — so it survives the hand-over.' },
      { title: 'Implementation support', text: 'After the brief is handed over, Urban Factory remains available as an adviser to the city and the contractors through construction and launch.' },
    ],
    principles: [
      {
        title: 'Feasible by design',
        text: 'Every concept comes with its economics: costs, revenues, operators and who pays. For Rostov-on-Don, Urban Factory proposed developing the existing tram network as the backbone of the city\'s rapid transit.',
      },
      {
        title: 'The city is the people',
        text: 'Every project starts and ends with the people who live in the place. Their knowledge is the main source.',
      },
      {
        title: 'Translators between worlds',
        text: 'Urban Factory speaks the languages of city administrations, business, experts and residents — and helps them understand each other.',
      },
      {
        title: 'Local roots, international exchange',
        text: 'International experience goes into local projects, and local experience into international ones — from Rostov-on-Don to Recife and Zagreb.',
      },
    ],
  },
  team: {
    founder: {
      name: 'Mihail Veklenko',
      role: 'Founder & CEO',
      bio: [
        'Mihail founded Urban Factory in Rostov-on-Don in 2013, after more than a decade in real estate and development.',
        'He initiated and led the agency’s key transport and planning projects — the Rostov tram network concept, the cycling programme for Rostov-on-Don, the Great Rostov agglomeration rail concept and the Socio-economic Development Strategy of the town of Zverevo to 2030 — and co-founded ANO Park Temernik and Urban Festival Rostov, where Urban Factory was born.',
        'He holds a Postgraduate Diploma in Urban Studies from The University of Manchester (joint programme with MSSES) and is enrolled in the postgraduate specialist study in Urban Transport (in progress) at the Faculty of Transport and Traffic Sciences in Zagreb.',
        'Since 2020 he has led the agency from Zagreb, Croatia.',
      ],
      summary: '13+ years in urban and transport planning; before that 10+ years in real estate development',
      expertise: [
        'City and territorial strategy',
        'Public transport and cycling',
        'Public engagement and events',
        'Project economics and partnerships',
        'International cooperation',
      ],
    },
    partners: {
      title: 'Partner network',
      text: 'For projects that require it, Urban Factory works with a licensed transport engineer and with other specialists as the project needs.',
    },
    past: [
      {
        project: 'rostov-tram',
        people: [
          { name: 'Mihail Veklenko', role: 'Initiator and project lead; urban and transport planner' },
          { name: 'Alexander Semenov', role: 'MOO “City and Transport” — partner' },
        ],
      },
      {
        project: 'cycling-rostov-on-don',
        people: [
          { name: 'Mihail Veklenko', role: 'Initiator and project lead; urban and transport planner' },
          { name: 'Dmitry Gusev', role: 'Head of the I Bike RnD media project; his company Velovod won the design tender and prepared the city cycle network scheme (2018–2019)' },
        ],
      },
      {
        project: 'zverevo-strategy-2030',
        people: [
          { name: 'Mihail Veklenko', role: 'Urban planner, project lead' },
          { name: 'Elena Ishchenko', role: 'Territorial marketing expert' },
          { name: 'Nikolay Pryanishnikov', role: 'MSSES' },
          { name: 'Grisha Krasnov', role: 'Videographer' },
          { name: 'Prof. Circe Monteiro', role: 'Expert round table' },
        ],
      },
      {
        project: 'kolesnikov-boulevard',
        people: [
          { name: 'Mihail Veklenko', role: 'Urban planner, project lead' },
          { name: 'Julia Litvinova', role: 'Architect' },
          { name: 'Mikael Sarkisyants', role: 'Architect' },
          { name: 'Alexey Matveenko', role: '“Gorod-Park” — workshop format' },
          { name: 'Elena Ishchenko', role: 'Territorial marketing expert' },
          { name: 'Nikolay Pryanishnikov', role: 'MSSES' },
        ],
      },
      {
        project: 'temernik-river-park',
        people: [
          { name: 'Mihail Veklenko', role: 'Co-founder of the ANO; urban planner and economist — river strategy and economics, international partnerships, forums' },
          { name: 'Yuri Pogrebshchikov', role: 'Director, ANO Park Temernik' },
          { name: 'Nikolay Britvin', role: 'Chairman of the Board, ANO Park Temernik; initiative group' },
          { name: 'Sergey Shneider', role: 'Chamber of Commerce and Industry of the Rostov Region — moderator of the Small Rivers forum, 2018' },
          { name: 'Sotnikova', role: '“Eco-river Temernik” concept, 2017' },
          { name: 'Alexey Strelchenko', role: 'Cadastral survey of the riverbank' },
          { name: 'Bespalov', role: 'Don State Technical University — river rehabilitation algorithm' },
          { name: 'Prof. Circe Monteiro', role: 'INCITI / UFPE, Recife' },
          { name: 'Don State Technical University', role: 'Academic partner' },
        ],
      },
      {
        project: 'urban-festival-rostov',
        people: [
          { name: 'Mihail Veklenko', role: 'Co-founder and organiser' },
          { name: 'Diana Karnaukhova', role: 'Co-founder and organiser' },
          { name: 'Alexey Karachinsky', role: 'Co-founder and organiser' },
          { name: 'Mariya Iskrennikova', role: '“Botaniki” — festival in the Botanical Garden, 2013' },
          { name: 'Sviatoslav Murunov', role: 'Centre for Applied Urbanism — lecturer, 2014' },
          { name: 'Marina Khrustaleva', role: 'Arkhnadzor — lecturer, 2014' },
          { name: 'Daria Zueva', role: 'Lecturer, 2014' },
        ],
      },
      {
        project: 'great-rostov',
        people: [
          { name: 'Mihail Veklenko', role: 'Initiator and project lead; urban and transport planner' },
          { name: 'Milton Botler', role: 'Recife — co-author of the high-speed rail proposal' },
          { name: 'Pedro Guedes', role: 'Recife — co-author of the high-speed rail proposal' },
          { name: 'Nikolay Protsenko', role: 'Journalist' },
        ],
      },
      {
        project: 'urban-thinkers-campus-recife',
        people: [
          { name: 'Mihail Veklenko', role: 'Organiser and moderator of the session' },
          { name: 'Prof. Circe Monteiro', role: 'INCITI' },
          { name: 'Bárbara Maranhão', role: 'Interpreter' },
          { name: 'Clemente Coelho Junior', role: 'Speaker' },
          { name: 'Renato Lins', role: 'Speaker' },
          { name: 'Renato Raposo', role: 'Speaker' },
          { name: 'Denise Moura', role: 'Speaker' },
        ],
      },
      {
        project: 'rostov-300',
        people: [
          { name: 'Mihail Veklenko', role: 'Co-curator and author of the concept' },
          { name: 'Alexandra Chernova', role: 'Co-curator, Don State Public Library' },
          { name: 'Daria Rud', role: 'Sociologist' },
          { name: 'Nikolay Protsenko', role: 'Journalist' },
          { name: 'Grisha Krasnov', role: 'Videographer' },
          { name: 'Daria Solovyova', role: 'PR' },
          { name: 'Alexey Solovyov', role: 'SMM' },
        ],
      },
      {
        project: 'tun-foundation',
        people: [
          { name: 'Mihail Veklenko', role: 'Initiator and founder; urban planner of the housing programme' },
        ],
      },
      {
        project: 'urban-islands',
        people: [
          { name: 'Mihail Veklenko', role: 'Project manager; government relations — work with the municipality' },
        ],
      },
      {
        project: 'gagarin-bridge',
        people: [
          { name: 'Mihail Veklenko', role: 'Author of the concept idea' },
          { name: 'E. Kotlyarova', role: 'Architect — illustrations of the concept' },
        ],
      },
    ],
  },
  contact: {
    title: 'Contact',
    lead: 'Tell us about your project, site or city. The first consultation is free; email is the fastest way to reach us.',
  },
};

const copy: Record<Lang, PageCopy> = { en, hr: hr ?? en, ru: ru ?? en };

export function getCopy(lang: Lang): PageCopy {
  return copy[lang];
}
