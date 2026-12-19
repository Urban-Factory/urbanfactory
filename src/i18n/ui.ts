/**
 * Все строки интерфейса — здесь. Компоненты берут текст только через t().
 * Языки, которых ещё нет в `published`, не генерируются (HR/RU — этап 4).
 */
// Порядок ключей = порядок в переключателе языков: HR · EN · RU (хорватский — основной язык сайта)
export const languages = {
  hr: { label: 'HR', name: 'Hrvatski', htmlLang: 'hr', ogLocale: 'hr_HR' },
  en: { label: 'EN', name: 'English', htmlLang: 'en', ogLocale: 'en_GB' },
  ru: { label: 'RU', name: 'Русский', htmlLang: 'ru', ogLocale: 'ru_RU' },
} as const;

export type Lang = keyof typeof languages;
// Основной язык: корень сайта ведёт сюда, hreflang x-default указывает сюда
export const defaultLang: Lang = 'hr';
export const published: Lang[] = ['hr', 'en', 'ru'];

const en = {
  'site.name': 'Urban Factory',
  'site.byline': 'Urban Factory by MAVEK design',
  'site.description':
    'Urban Factory is a consultancy for spatial planning and investment, based in Zagreb, Croatia: planning and mobility, development and investment, engagement and design.',
  'a11y.skip': 'Skip to content',
  'a11y.menu': 'Menu',
  'a11y.close': 'Close menu',
  'a11y.language': 'Language',
  'a11y.home': 'Urban Factory — home',
  'a11y.mainNav': 'Main navigation',
  'a11y.footerNav': 'Footer navigation',
  'a11y.soon': 'coming soon',

  'notFound.title': 'Page not found',
  'notFound.text': 'This page doesn\'t exist or has moved. Try the home page or the projects.',
  'notFound.home': 'Home page',
  'nav.services': 'Services',
  'nav.agency': 'Agency',
  'nav.projects': 'Projects',
  'nav.media': 'Media',
  'nav.contact': 'Contact',

  'cat.planning': 'Planning & Mobility',
  'cat.investment': 'Development & Investment',
  'cat.engagement': 'Engagement & Design',
  'cat.planning.short': 'Planning & Mobility',
  'cat.investment.short': 'Investment',
  'cat.engagement.short': 'Engagement & Design',
  'cat.planning.for': 'For cities, municipalities and regions',
  'cat.investment.for': 'For investors, owners and developers',
  'cat.engagement.for': 'For cities, communities and organisers',

  'home.meta.title': 'Urban Factory — consultancy for spatial planning and investment',
  'home.meta.description':
    'Urban Factory — consultancy for spatial planning, transport and investment, founded in Rostov-on-Don in 2013, based in Zagreb since 2020. Site and territory analysis, investment support, sustainable urban mobility plans (SUMP), transport and parking studies, traffic modelling and microsimulation, cost-benefit analysis, public participation, EU projects.',
  'home.hero.eyebrow': 'Spatial planning, mobility & investment · Zagreb',
  'home.hero.title': 'The city is the people',
  'home.hero.lead':
    'Urban Factory helps cities change together with the people who live in them — from research and strategy to public spaces, transport, site planning and investment.',
  'home.hero.imageAlt': 'Mihail Veklenko speaking on stage at TEDxBolshayaSadovayaStreet, with red TEDx letters beside him',
  'home.hero.caption': 'Mihail Veklenko · TEDxBolshayaSadovayaStreet, Rostov-on-Don, 2018',
  'home.hero.cta': 'See projects',

  'home.directions.eyebrow': 'Directions',
  'home.directions.title': 'Three directions, one process',
  'home.dir.planning.text':
    'City and territorial strategies, public transport and cycling networks, housing programmes — built to fit real budgets and real operators.',
  'home.dir.investment.text':
    'Sites and territories read the way a city planner reads them — plans, access, surroundings — and turned into numbers you can decide on.',
  'home.dir.engagement.text':
    'Festivals, forums and participatory processes; streets, parks and public spaces designed together with the people who will use them.',
  'home.dir.more': 'More about this direction',

  'home.public.eyebrow': 'Public sector',
  'home.public.title': 'For cities and municipalities',
  'home.public.lead':
    'Urban Factory prepares strategic and analytical groundwork for cities, municipalities and regions — from work with residents and stakeholders to a project brief and an application for EU funds.',
  'home.public.item1': 'Sustainable urban mobility plans (SUMP): analysis, participation, vision and package of measures',
  'home.public.item2': 'Transport and parking studies',
  'home.public.item3': 'Feasibility studies and cost-benefit analysis (CBA)',
  'home.public.item4': 'Public participation and stakeholder engagement',
  'home.public.item5': 'Preparation of projects for EU funding',
  'home.public.item6': 'Traffic modelling and microsimulation of intersections and networks',
  'home.public.link': 'Public sector experience',

  'home.featured.eyebrow': 'Selected work',
  'home.featured.title': 'Projects',
  'home.featured.all': 'All projects',

  'home.approach.eyebrow': 'Approach',
  'home.approach.title': 'From research to built result',
  'home.approach.text':
    'Urban Factory takes a project from research to a tender-ready brief and remains available as an adviser during implementation. The tram and cycling concepts for Rostov-on-Don went from first sketches to tender documents, and both projects went on to construction: cycle lanes have been built, and new tram track has been partly built.',
  'home.founder.cv': 'CV (PDF)',

  'home.numbers.eyebrow': 'In numbers',
  'home.num.founded': 'founded in Rostov-on-Don',
  'home.num.projects': 'published projects',
  'home.num.area': 'hectares of public space',
  'home.num.tram': 'km city tram programme informed by the network concept',

  'home.geo.eyebrow': 'Geography',
  'home.geo.title': 'Local roots, international exchange',
  'home.geo.text':
    'Founded in Rostov-on-Don in 2013, headquartered in Zagreb since 2020, with projects and partners from Recife to Yerevan.',

  'city.yerevan': 'Yerevan',
  'city.zagreb': 'Zagreb',
  'city.rostov': 'Rostov-on-Don',
  'city.zverevo': 'Zverevo',
  'city.moscow': 'Moscow',
  'city.recife': 'Recife',
  'country.armenia': 'Armenia',
  'country.croatia': 'Croatia',
  'country.russia': 'Russia',
  'country.brazil': 'Brazil',

  'home.cta.title': 'Want to check your project?',
  'home.cta.text': 'Tell us about it — we\'ll show how we can help. The first consultation is free.',
  'cta.write': 'Get in touch',
  'cta.other': 'All contacts',

  'footer.company': 'MAVEK DIZAJN d.o.o.',
  'footer.oib': 'OIB',
  'footer.follow': 'Follow',
  'footer.write': 'Get in touch',
  'footer.rights': 'All rights reserved.',

  'projects.meta.description':
    'Projects by Urban Factory: tram and cycling concepts, city strategies, parks, boulevards, festivals and international exchange.',
  'projects.lead': '{n} projects since 2013 — from first festivals to city-wide programmes.',
  'projects.filter.label': 'Filter by direction',
  'projects.filter.all': 'All',
  'projects.filter.sector': 'Filter by sector',
  'projects.filter.public': 'Public sector',
  'projects.empty': 'No projects in this direction yet.',
  'projects.docs.title': 'For tenders',
  'projects.docs.text':
    'Reference list and key expert CV for tender documentation.',
  'projects.docs.references': 'Reference list (PDF)',
  'projects.docs.cv': 'CV (PDF)',

  'project.years': 'Years',
  'project.present': 'present',
  'project.place': 'Place',
  'project.client': 'Client',
  'project.role': 'Scope',
  'project.directions': 'Directions',
  'project.results': 'Results',
  'project.gallery': 'Gallery',
  'project.all': 'All projects',
  'project.next': 'Next project',
  'project.prev': 'Previous project',

  'services.meta.description':
    'Site analysis, Planning & Mobility, Development & Investment, Engagement & Design — what Urban Factory does: SUMP, transport studies, traffic modelling, site and investment analysis, public spaces and urban furniture.',
  'services.formats': 'What we do',
  'services.projects': 'Projects',
  'services.note':
    'We prepare documentation that requires a licensed engineer\'s signature (such as traffic management plans) together with a licensed partner.',

  'agency.history': 'History',
  'agency.principles': 'Principles',

  'team.photo': 'Portrait of',
  'team.expertise': 'Expertise',
  'project.people': 'Project team',
  'project.media': 'Interviews',
  'project.mediaInput': 'became an input to this project',
  'project.mediaPrefix': 'Interview with',
  'project.videoRu': 'Video (Russian)',
  'project.videoEn': 'Video (English)',
  'project.video': 'Video',
  'project.videoSeries': 'Video interviews',
  'video.play': 'Play video',
  'video.in.ru': 'Video in Russian',
  'video.in.en': 'Video in English',
  'video.in.hr': 'Video in Croatian',
  'video.recorded': 'Recorded',
  'video.published': 'Published',
  'media.watch': 'Watch the video',

  'media.title': 'Media',
  'media.lead': 'Interviews, articles, talks and press coverage — Mihail Veklenko and Urban Factory in the media.',
  'media.meta.description': 'Mihail Veklenko and Urban Factory in the media: interviews with Enrique Peñalosa and Jaime Lerner, articles, talks and press.',
  'media.read': 'Read the interview',
  'media.firstPublished': 'First published',
  'media.related': 'Related projects',
  'media.all': 'Media',
  'media.section.interviews': 'Interviews by Mihail',
  'media.section.articles': 'Articles by Mihail',
  'media.section.talks': 'Talks',
  'media.section.press': 'Press',
  'media.original': 'Original',
  'media.archive': 'Archived copy',
  'media.pinned': 'Highlights',
  'media.newWindow': 'opens in a new window',
  'media.lang.ru': 'RU',
  'media.lang.en': 'EN',
  'media.lang.hr': 'HR',
  'media.lang.pt': 'PT',

  'contact.meta.description': 'Contact Urban Factory in Zagreb: email, Telegram, Instagram.',
  'contact.email': 'Email',
  'contact.phone': 'Phone',
  'contact.messengers': 'Messengers and social media',
  'contact.address': 'Office',
  'contact.showNumber': 'Show number',
  'contact.phoneOnRequest': 'Phone on request',
};

export type UIKey = keyof typeof en;

export const ui: Record<Lang, Partial<Record<UIKey, string>>> = {
  en,
  hr: {
    'site.name': 'Urban Factory',
    'site.byline': 'Urban Factory by MAVEK design',
    'site.description':
      'Urban Factory je konzultantska agencija za prostorno planiranje i investicije sa sjedištem u Zagrebu: planiranje i mobilnost, razvoj i investicije, uključivanje i dizajn.',
    'a11y.skip': 'Preskoči na sadržaj',
    'a11y.menu': 'Izbornik',
    'a11y.close': 'Zatvori izbornik',
    'a11y.language': 'Jezik',
    'a11y.home': 'Urban Factory — početna',
    'a11y.mainNav': 'Glavni izbornik',
    'a11y.footerNav': 'Izbornik u podnožju',
    'a11y.soon': 'uskoro',

    'notFound.title': 'Stranica nije pronađena',
    'notFound.text': 'Ova stranica ne postoji ili je premještena. Pokušajte s početnom stranicom ili stranicom projekata.',
    'notFound.home': 'Početna stranica',
    'nav.services': 'Usluge',
    'nav.agency': 'Agencija',
    'nav.projects': 'Projekti',
    'nav.media': 'Mediji',
    'nav.contact': 'Kontakt',

    'cat.planning': 'Planiranje i mobilnost',
    'cat.investment': 'Razvoj i investicije',
    'cat.engagement': 'Uključivanje i dizajn',
    'cat.planning.short': 'Planiranje i mobilnost',
    'cat.investment.short': 'Investicije',
    'cat.engagement.short': 'Uključivanje i dizajn',
    'cat.planning.for': 'Za gradove, općine i županije',
    'cat.investment.for': 'Za investitore, vlasnike i developere',
    'cat.engagement.for': 'Za gradove, zajednice i organizatore',

    'home.meta.title': 'Urban Factory — konzultantska agencija za prostorno planiranje i investicije',
    'home.meta.description':
      'Urban Factory — konzultantska agencija za prostorno planiranje, promet i investicije, osnovana u Rostovu na Donu 2013., sa sjedištem u Zagrebu od 2020. Analiza lokacija i područja, podrška investicijama, planovi održive urbane mobilnosti (SUMP), prometne studije, studije parkiranja, prometno modeliranje i mikrosimulacija, analiza troškova i koristi, participacija javnosti, EU projekti.',
    'home.hero.eyebrow': 'Prostorno planiranje, promet i investicije · Zagreb',
    'home.hero.title': 'Grad su ljudi',
    'home.hero.lead':
      'Urban Factory pomaže gradovima da se mijenjaju zajedno s ljudima koji u njima žive — od istraživanja i strategije do javnih prostora, prometa, planiranja lokacija i investicija.',
    'home.hero.imageAlt': 'Mihail Veklenko govori na pozornici TEDxBolshayaSadovayaStreet, pokraj crvenih slova TEDx',
    'home.hero.caption': 'Mihail Veklenko · TEDxBolshayaSadovayaStreet, Rostov na Donu, 2018.',
    'home.hero.cta': 'Pogledajte projekte',

    'home.directions.eyebrow': 'Područja rada',
    'home.directions.title': 'Tri područja rada, jedan proces',
    'home.dir.planning.text':
      'Strategije gradova i područja, mreže javnog prijevoza i biciklističke mreže, stambeni programi — prilagođeni stvarnim proračunima i stvarnim operaterima.',
    'home.dir.investment.text':
      'Lokacije i područja pročitani očima urbanista — planovi, pristup, okruženje — i pretvoreni u brojke za odluku.',
    'home.dir.engagement.text':
      'Festivali, forumi i participativni procesi; ulice, parkovi i javni prostori projektirani zajedno s ljudima koji će ih koristiti.',
    'home.dir.more': 'Više o ovom području rada',

    'home.public.eyebrow': 'Javni sektor',
    'home.public.title': 'Za gradove i općine',
    'home.public.lead':
      'Urban Factory priprema strateške i analitičke podloge za gradove, općine i županije — od rada sa stanovnicima i dionicima do projektnog zadatka i prijave za EU fondove.',
    'home.public.item1': 'Planovi održive urbane mobilnosti (SUMP): analiza, participacija, vizija i paket mjera',
    'home.public.item2': 'Prometne studije i studije parkiranja',
    'home.public.item3': 'Studije izvodljivosti i analiza troškova i koristi (CBA)',
    'home.public.item4': 'Participacija javnosti i rad s dionicima',
    'home.public.item5': 'Priprema projekata za EU fondove',
    'home.public.item6': 'Prometno modeliranje i mikrosimulacija raskrižja i mreža',
    'home.public.link': 'Iskustvo s javnim sektorom',

    'home.featured.eyebrow': 'Odabrani radovi',
    'home.featured.title': 'Projekti',
    'home.featured.all': 'Svi projekti',

    'home.approach.eyebrow': 'Pristup',
    'home.approach.title': 'Od istraživanja do izvedenog rezultata',
    'home.approach.text':
      'Urban Factory vodi projekt od istraživanja do projektnog zadatka spremnog za natječaj i ostaje na raspolaganju kao savjetnik tijekom provedbe. Koncepti tramvajske i biciklističke mreže za Rostov na Donu prošli su put od prvih skica do natječajne dokumentacije, a oba su projekta došla do gradnje: biciklističke staze su izgrađene, a nove tramvajske pruge djelomično.',
    'home.founder.cv': 'Životopis (PDF)',

    'home.numbers.eyebrow': 'U brojkama',
    'home.num.founded': 'osnovana u Rostovu na Donu',
    'home.num.projects': 'objavljenih projekata',
    'home.num.area': 'hektara javnog prostora',
    'home.num.tram': 'km gradskog tramvajskog programa za koji je koncept mreže poslužio kao podloga',

    'home.geo.eyebrow': 'Geografija',
    'home.geo.title': 'Lokalni korijeni, međunarodna razmjena',
    'home.geo.text':
      'Osnovana u Rostovu na Donu 2013. godine, sa sjedištem u Zagrebu od 2020., s projektima i partnerima od Recifea do Erevana.',

    'city.yerevan': 'Erevan',
    'city.zagreb': 'Zagreb',
    'city.rostov': 'Rostov na Donu',
    'city.zverevo': 'Zverevo',
    'city.moscow': 'Moskva',
    'city.recife': 'Recife',
    'country.armenia': 'Armenija',
    'country.croatia': 'Hrvatska',
    'country.russia': 'Rusija',
    'country.brazil': 'Brazil',

    'home.cta.title': 'Želite provjeriti svoj projekt?',
    'home.cta.text': 'Opišite nam ga — pokazat ćemo kako vam možemo pomoći. Prve su konzultacije besplatne.',
    'cta.write': 'Javite se',
    'cta.other': 'Svi kontakti',

    'footer.company': 'MAVEK DIZAJN d.o.o.',
    'footer.oib': 'OIB',
    'footer.follow': 'Društvene mreže',
    'footer.write': 'Javite se',
    'footer.rights': 'Sva prava pridržana.',

    'projects.meta.description':
      'Projekti agencije Urban Factory: koncepti tramvajske i biciklističke mreže, strategije gradova, parkovi, šetališta, festivali i međunarodna razmjena.',
    'projects.lead': '{n} projekata od 2013. — od prvih festivala do programa za cijeli grad.',
    'projects.filter.label': 'Filtriraj po području rada',
    'projects.filter.all': 'Svi',
    'projects.filter.sector': 'Filtriraj po sektoru',
    'projects.filter.public': 'Javni sektor',
    'projects.empty': 'U ovom području rada još nema projekata.',
    'projects.docs.title': 'Za natječaje',
    'projects.docs.text':
      'Popis referenci i životopis ključnog stručnjaka za natječajnu dokumentaciju.',
    'projects.docs.references': 'Popis referenci (PDF)',
    'projects.docs.cv': 'Životopis (PDF)',

    'project.years': 'Godine',
    'project.present': 'danas',
    'project.place': 'Mjesto',
    'project.client': 'Naručitelj',
    'project.role': 'Opseg rada',
    'project.directions': 'Područja rada',
    'project.results': 'Rezultati',
    'project.gallery': 'Galerija',
    'project.all': 'Svi projekti',
    'project.next': 'Sljedeći projekt',
    'project.prev': 'Prethodni projekt',

    'services.meta.description':
      'Analiza lokacije, planiranje i mobilnost, razvoj i investicije, uključivanje i dizajn — što Urban Factory radi: SUMP, prometne studije, prometno modeliranje, analiza lokacija i investicija, javni prostori i urbana oprema.',
    'services.formats': 'Što radimo',
    'services.projects': 'Projekti',
    'services.note':
      'Dokumentaciju koja zahtijeva potpis ovlaštenog inženjera (npr. prometne elaborate) izrađujemo s licenciranim partnerom.',

    'agency.history': 'Povijest',
    'agency.principles': 'Načela',

    'team.photo': 'Portret:',
    'team.expertise': 'Stručnost',
    'project.people': 'Projektni tim',
    'project.media': 'Intervjui',
    'project.mediaInput': '— postao je jedno od polazišta ovog projekta',
    'project.mediaPrefix': 'Intervju —',
    'project.videoRu': 'Video (ruski)',
    'project.videoEn': 'Video (engleski)',
    'project.video': 'Video',
    'project.videoSeries': 'Video intervjui',
    'video.play': 'Pokreni video',
    'video.in.ru': 'Video na ruskom',
    'video.in.en': 'Video na engleskom',
    'video.in.hr': 'Video na hrvatskom',
    'video.recorded': 'Snimljeno',
    'video.published': 'Objavljeno',
    'media.watch': 'Pogledajte video',

    'media.title': 'Mediji',
    'media.lead': 'Intervjui, članci, predavanja i medijske objave — Mihail Veklenko i Urban Factory u medijima.',
    'media.meta.description': 'Mihail Veklenko i Urban Factory u medijima: intervjui s Enriqueom Peñalosom i Jaimeom Lernerom, članci, predavanja i medijske objave.',
    'media.read': 'Pročitajte intervju',
    'media.firstPublished': 'Prvi put objavljeno',
    'media.related': 'Povezani projekti',
    'media.all': 'Mediji',
    'media.section.interviews': 'Mihailovi intervjui',
    'media.section.articles': 'Mihailovi članci',
    'media.section.talks': 'Predavanja',
    'media.section.press': 'U medijima',
    'media.original': 'Izvornik',
    'media.archive': 'Arhivska kopija',
    'media.pinned': 'Izdvojeno',
    'media.newWindow': 'otvara se u novom prozoru',
    'media.lang.ru': 'RU',
    'media.lang.en': 'EN',
    'media.lang.hr': 'HR',
    'media.lang.pt': 'PT',

    'contact.meta.description': 'Kontaktirajte Urban Factory u Zagrebu: e-pošta, Telegram, Instagram.',
    'contact.email': 'E-pošta',
    'contact.phone': 'Telefon',
    'contact.messengers': 'Aplikacije za poruke i društvene mreže',
    'contact.address': 'Ured',
    'contact.showNumber': 'Prikaži broj',
    'contact.phoneOnRequest': 'Telefon na upit',
  },
  ru: {
    'site.name': 'Urban Factory',
    'site.byline': 'Urban Factory by MAVEK design',
    'site.description':
      'Urban Factory — консалтинговое агентство по планированию территорий и инвестициям, Загреб (Хорватия): планирование и мобильность, развитие территорий и инвестиции, вовлечение и дизайн.',
    'a11y.skip': 'Перейти к содержанию',
    'a11y.menu': 'Меню',
    'a11y.close': 'Закрыть меню',
    'a11y.language': 'Язык',
    'a11y.home': 'Urban Factory — главная',
    'a11y.mainNav': 'Основная навигация',
    'a11y.footerNav': 'Навигация в подвале',
    'a11y.soon': 'скоро',

    'notFound.title': 'Страница не найдена',
    'notFound.text': 'Такой страницы нет или она переехала. Начните с главной или со страницы проектов.',
    'notFound.home': 'Главная',
    'nav.services': 'Услуги',
    'nav.agency': 'Агентство',
    'nav.projects': 'Проекты',
    'nav.media': 'Медиа',
    'nav.contact': 'Контакты',

    'cat.planning': 'Планирование и мобильность',
    'cat.investment': 'Развитие территорий и инвестиции',
    'cat.engagement': 'Вовлечение и дизайн',
    'cat.planning.short': 'Планирование и мобильность',
    'cat.investment.short': 'Инвестиции',
    'cat.engagement.short': 'Вовлечение и дизайн',
    'cat.planning.for': 'Для городов, муниципалитетов и регионов',
    'cat.investment.for': 'Для инвесторов, владельцев и девелоперов',
    'cat.engagement.for': 'Для городов, сообществ и организаторов',

    'home.meta.title': 'Urban Factory — консалтинговое агентство по планированию территорий и инвестициям',
    'home.meta.description':
      'Urban Factory — консалтинговое агентство по планированию территорий, транспорту и инвестициям, основано в Ростове-на-Дону в 2013 году, с 2020 года — в Загребе. Анализ участков и территорий, поддержка инвестиций, планы устойчивой городской мобильности (SUMP), транспортные исследования, исследования парковки, транспортное моделирование и микросимуляция, анализ затрат и выгод, участие жителей, проекты ЕС.',
    'home.hero.eyebrow': 'Планирование территорий, транспорт и инвестиции · Загреб',
    'home.hero.title': 'Город — это люди',
    'home.hero.lead':
      'Urban Factory помогает городам меняться вместе с людьми, которые в них живут, — от исследований и стратегии до общественных пространств, транспорта, планировки территорий и инвестиций.',
    'home.hero.imageAlt': 'Михаил Векленко выступает на сцене TEDxBolshayaSadovayaStreet, рядом красные буквы TEDx',
    'home.hero.caption': 'Михаил Векленко · TEDxBolshayaSadovayaStreet, Ростов-на-Дону, 2018',
    'home.hero.cta': 'Смотреть проекты',

    'home.directions.eyebrow': 'Направления',
    'home.directions.title': 'Три направления, один процесс',
    'home.dir.planning.text':
      'Стратегии городов и территорий, сети общественного транспорта и велодорожек, жилищные программы — с расчётом на реальные бюджеты и реальных операторов.',
    'home.dir.investment.text':
      'Участки и территории глазами урбаниста — планы, доступ, окружение — и цифры, по которым можно принять решение.',
    'home.dir.engagement.text':
      'Фестивали, форумы и соучаствующие процессы; улицы, парки и общественные пространства, спроектированные вместе с теми, кто будет ими пользоваться.',
    'home.dir.more': 'Подробнее о направлении',

    'home.public.eyebrow': 'Государственный и муниципальный сектор',
    'home.public.title': 'Для городов и муниципалитетов',
    'home.public.lead':
      'Urban Factory готовит стратегическую и аналитическую основу для городов, муниципалитетов и регионов — от работы с жителями и заинтересованными сторонами до технического задания и заявки на фонды ЕС.',
    'home.public.item1': 'Планы устойчивой городской мобильности (SUMP): анализ, участие жителей, видение и пакет мер',
    'home.public.item2': 'Транспортные исследования и исследования парковки',
    'home.public.item3': 'Технико-экономические обоснования и анализ затрат и выгод (CBA)',
    'home.public.item4': 'Участие жителей и работа с заинтересованными сторонами',
    'home.public.item5': 'Подготовка проектов для фондов ЕС',
    'home.public.item6': 'Транспортное моделирование и микросимуляция перекрёстков и сетей',
    'home.public.link': 'Опыт работы с государственным и муниципальным сектором',

    'home.featured.eyebrow': 'Избранные работы',
    'home.featured.title': 'Проекты',
    'home.featured.all': 'Все проекты',

    'home.approach.eyebrow': 'Подход',
    'home.approach.title': 'От исследования до результата',
    'home.approach.text':
      'Urban Factory ведёт проект от исследования до технического задания, готового для тендера, и остаётся консультантом на этапе реализации. Трамвайная и велосипедная концепции для Ростова-на-Дону прошли путь от первых эскизов до тендерной документации, и оба проекта дошли до строительства: велодорожки построены, новые трамвайные пути построены частично.',
    'home.founder.cv': 'CV (PDF)',

    'home.numbers.eyebrow': 'В цифрах',
    'home.num.founded': 'основано в Ростове-на-Дону',
    'home.num.projects': 'опубликованных проектов',
    'home.num.area': 'гектаров общественных пространств',
    'home.num.tram': 'км городской трамвайной программы, в которой учтена концепция сети',

    'home.geo.eyebrow': 'География',
    'home.geo.title': 'Местные корни, международный обмен',
    'home.geo.text':
      'Основано в Ростове-на-Дону в 2013 году, с 2020 года штаб-квартира в Загребе; проекты и партнёры — от Ресифи до Еревана.',

    'city.yerevan': 'Ереван',
    'city.zagreb': 'Загреб',
    'city.rostov': 'Ростов-на-Дону',
    'city.zverevo': 'Зверево',
    'city.moscow': 'Москва',
    'city.recife': 'Ресифи',
    'country.armenia': 'Армения',
    'country.croatia': 'Хорватия',
    'country.russia': 'Россия',
    'country.brazil': 'Бразилия',

    'home.cta.title': 'Хотите проверить свой проект?',
    'home.cta.text': 'Расскажите о нём — мы покажем, чем можем помочь. Первая консультация бесплатная.',
    'cta.write': 'Связаться',
    'cta.other': 'Все контакты',

    'footer.company': 'MAVEK DIZAJN d.o.o.',
    'footer.oib': 'OIB',
    'footer.follow': 'Соцсети',
    'footer.write': 'Связаться',
    'footer.rights': 'Все права защищены.',

    'projects.meta.description':
      'Проекты Urban Factory: трамвайная и велосипедная концепции, стратегии городов, парки, бульвары, фестивали и международный обмен.',
    'projects.lead': '{n} проектов с 2013 года — от первых фестивалей до общегородских программ.',
    'projects.filter.label': 'Фильтр по направлению',
    'projects.filter.all': 'Все',
    'projects.filter.sector': 'Фильтр по сектору',
    'projects.filter.public': 'Государственный и муниципальный сектор',
    'projects.empty': 'В этом направлении пока нет проектов.',
    'projects.docs.title': 'Для тендеров',
    'projects.docs.text':
      'Список референций и CV ключевого эксперта для тендерной документации.',
    'projects.docs.references': 'Список референций (PDF)',
    'projects.docs.cv': 'CV (PDF)',

    'project.years': 'Годы',
    'project.present': 'н. в.',
    'project.place': 'Место',
    'project.client': 'Заказчик',
    'project.role': 'Объём работ',
    'project.directions': 'Направления',
    'project.results': 'Результаты',
    'project.gallery': 'Галерея',
    'project.all': 'Все проекты',
    'project.next': 'Следующий проект',
    'project.prev': 'Предыдущий проект',

    'services.meta.description':
      'Анализ участка, планирование и мобильность, развитие территорий и инвестиции, вовлечение и дизайн — что делает Urban Factory: SUMP, транспортные исследования, моделирование, анализ участков и инвестиций, общественные пространства и городская мебель.',
    'services.formats': 'Что мы делаем',
    'services.projects': 'Проекты',
    'services.note':
      'Документацию, которая требует подписи лицензированного инженера (например, проекты организации дорожного движения), мы готовим вместе с лицензированным партнёром.',

    'agency.history': 'История',
    'agency.principles': 'Принципы',

    'team.photo': 'Портрет:',
    'team.expertise': 'Компетенции',
    'project.people': 'Команда проекта',
    'project.media': 'Интервью',
    'project.mediaInput': '— стало одной из основ этого проекта',
    'project.mediaPrefix': 'Интервью —',
    'project.videoRu': 'Видео (на русском)',
    'project.videoEn': 'Видео (на английском)',
    'project.video': 'Видео',
    'project.videoSeries': 'Видеоинтервью',
    'video.play': 'Смотреть видео',
    'video.in.ru': 'Видео на русском',
    'video.in.en': 'Видео на английском',
    'video.in.hr': 'Видео на хорватском',
    'video.recorded': 'Записано',
    'video.published': 'Опубликовано',
    'media.watch': 'Смотреть видео',

    'media.title': 'Медиа',
    'media.lead': 'Интервью, статьи, выступления и публикации в прессе — Михаил Векленко и Urban Factory в медиа.',
    'media.meta.description': 'Михаил Векленко и Urban Factory в медиа: интервью с Энрике Пеньялосой и Жайме Лернером, статьи, выступления и пресса.',
    'media.read': 'Читать интервью',
    'media.firstPublished': 'Впервые опубликовано',
    'media.related': 'Связанные проекты',
    'media.all': 'Медиа',
    'media.section.interviews': 'Интервью Михаила',
    'media.section.articles': 'Статьи Михаила',
    'media.section.talks': 'Выступления',
    'media.section.press': 'Пресса',
    'media.original': 'Оригинал',
    'media.archive': 'Архивная копия',
    'media.pinned': 'Главное',
    'media.newWindow': 'откроется в новом окне',
    'media.lang.ru': 'RU',
    'media.lang.en': 'EN',
    'media.lang.hr': 'HR',
    'media.lang.pt': 'PT',

    'contact.meta.description': 'Контакты Urban Factory в Загребе: электронная почта, Telegram, Instagram.',
    'contact.email': 'Эл. почта',
    'contact.phone': 'Телефон',
    'contact.messengers': 'Мессенджеры и соцсети',
    'contact.address': 'Офис',
    'contact.showNumber': 'Показать номер',
    'contact.phoneOnRequest': 'Телефон по запросу',
  },
};

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] ?? en[key];
  };
}
