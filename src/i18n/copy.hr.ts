/** Tekstovi stranica — hrvatski. Struktura kao EN u copy.ts. */
import type { PageCopy } from './copy';

export const hr: PageCopy = {
  services: {
    title: 'Usluge',
    lead: 'Najprije razumijemo prostor, a zatim predlažemo rješenje: strategiju za grad, izračun za investitora ili prostor za ljude.',
    analysis: {
      eyebrow: 'Za sva područja rada',
      title: 'Najprije razumjeti prostor',
      intro: 'Prije svake strategije ili investicije odgovaramo na tri pitanja:',
      questions: ['Što je ovdje dopušteno', 'Kako ovamo dolaze ljudi i roba', 'Što će okruživati ovo mjesto za deset godina'],
      result: 'Dobivate kratko izvješće s kartama. Analiza lokacije plaćena je usluga; prve konzultacije, na kojima dogovaramo njezin opseg, besplatne su.',
      cta: 'Zatražite analizu lokacije',
      subject: 'Analiza lokacije',
      mapAlt: 'Shematski prikaz lokacije s brojevima: prostorni uvjeti, pristup tramvajem i cestom te planirana izgradnja u okruženju',
      mapCaption: 'Shematski primjer, nije stvarna lokacija',
    },
    blocks: {
      planning: {
        intro:
          'Izrađujemo strategije prilagođene stvarnom proračunu — od razvojnih strategija za male gradove do tramvajskih, željezničkih i biciklističkih mreža za metropolitansku regiju te stambenih programa za gradove i developere. Svaki projekt provjeravamo stvarnim troškovima, stvarnim operaterima i stvarnim rokovima, pa je od prvog dana spreman za provedbu. Prometne analize izrađujemo otvorenim softverom uz pomoć umjetne inteligencije: naručitelj dobiva model koji sam može provjeriti i ponovno pokrenuti.',
        groups: [
          {
            title: 'Strategije i istraživanja',
            items: [
              'Strategije razvoja na svim razinama: kvart, grad, aglomeracija, regija',
              'Urbana istraživanja: ankete, podaci o mobilnosti, intervjui s dionicima',
              'Analitičke podloge za prostorne planove: postojeće stanje, scenariji, pokazatelji',
              'Stambeni programi',
            ],
          },
          {
            title: 'Javni prijevoz i aktivna mobilnost',
            items: [
              'Javni prijevoz: tramvaj i laka gradska željeznica, gradska i prigradska željeznica, autobus i trolejbus; presjedališta i integrirane karte',
              'Pješačke i biciklističke mreže',
              'Planovi održive urbane mobilnosti (SUMP)',
            ],
          },
          {
            title: 'Prometne analize i podaci',
            items: [
              'Prometne studije i studije parkiranja',
              'Prometno modeliranje i mikrosimulacija raskrižja i mreža',
              'Brojanje prometa s videa uz automatsko prepoznavanje vozila i pješaka',
              'Procjena prometnog utjecaja novih zahvata',
              'Analiza dostupnosti: javni prijevoz, pješačenje i bicikl (grad 15 minuta)',
            ],
          },
          {
            title: 'Financiranje i dokumentacija',
            items: [
              'Studije izvodljivosti i analiza troškova i koristi (CBA)',
              'Ekonomika projekta i modeli partnerstva',
              'Priprema i upravljanje EU projektima',
              'Projektni zadaci i dokumentacija za natječaje i javne nabave',
            ],
          },
        ],
      },
      investment: {
        headline: 'Više od 20 godina na spoju razvoja nekretnina i urbanističkog planiranja',
        paras: [
          'Svaku lokaciju procjenjujemo dvaput. Kao developeri — koliko će koštati i koliko će donijeti. Kao urbanisti — što će za deset godina dati stanovnicima, četvrti i gradu: posao, ugodne ulice, mjesta za život i odmor.',
          'Naše iskustvo obuhvaća puni ciklus za investitore: pronalazak i okrupnjavanje parcela, preseljenje stanara, projektiranje, dozvole, ishođenje uporabne dozvole i prodaju. Zatim strategije gradova, promet i prostorno planiranje. Stanovanje, uredi, logistika, tržnice, trgovački i poslovni centri.',
          'Danas svaki objekt prolazi obje provjere — investicijsku i urbanističku. S partnerima vodimo projekt od izbora lokacije do dozvola i prodaje.',
        ],
        formats: [
          'Analiza lokacije i nekretnine: prostorni planovi, lokacijska informacija, dostupnost',
          'Provjera prije kupnje (due diligence): prostorno-planski uvjeti, ograničenja i rizici',
          'Najbolja namjena lokacije: što se najviše isplati graditi i u kojem obujmu',
          'Planiranje lokacija i nekretnina: industrijske, turističke i lučke zone; unutarnji raspored',
          'Izračuni i podrška investiciji',
          'Kupoprodaja nekretnina kao registrirani posrednik u prometu nekretnina',
          'Podrška stranim investitorima: kako procesi funkcioniraju u Hrvatskoj; mreža odvjetnika, graditelja i partnerskih agencija',
        ],
      },
      engagement: {
        intro:
          'Promjena u gradu počinje razgovorom. Vodimo događanja i participativne procese te s ljudima koji će ih koristiti oblikujemo ulice, parkove i obale — od prve radionice do koncepta, natječajnog zadatka i urbane opreme izrađene po mjeri.',
        groups: [
          {
            title: 'Uključivanje javnosti',
            items: [
              'Gradski festivali i događanja u javnom prostoru',
              'Forumi, konferencije i stručni skupovi',
              'Participativne radionice i uključivanje zajednice',
              'Serije razgovora i video intervjui',
              'Suradnja s gradovima i javnim tijelima tijekom pripreme projekta',
              'Partnerstva s poslovnim sektorom, sveučilištima i udrugama',
            ],
          },
          {
            title: 'Oblikovanje prostora',
            items: [
              'Koncepti ulica, trgova i bulevara',
              'Parkovi, rijeke i obale',
              'Koncepti dizajna u prometu',
              'Participativno projektiranje',
              'Modularne i privremene instalacije',
              'Urbana oprema izrađena po mjeri',
              '3D vizualizacija i video simulacija prometa i javnih prostora',
            ],
          },
        ],
      },
    },
    assetTypesTitle: 'Vrste objekata',
    assetTypes: ['Marine i privatne luke', 'Hoteli i turistički objekti', 'Proizvodne i skladišne zone', 'Zemljište za razvoj', 'Ostali poslovni objekti', 'Trgovački centri'],
    feature: {
      title: 'Urbana oprema',
      text: 'Ulicu opremamo kao interijer: klupe, hlad, zelenilo i stajališta po mjeri ljudi i mjesta.',
      note: 'Izrađeno po mjeri — moguće naručiti zasebno.',
    },
    offer: {
      title: 'Trenutno u ponudi',
      lead: 'Nekretnine koje su trenutno dostupne preko agencije Urban Factory i naše partnerske mreže. Detalji na upit.',
      cta: 'Zatražite detalje',
      ctaAll: 'Pitajte o nekretnini',
      caption: 'Shematski prikazi, ne stvarne nekretnine.',
      subject: 'Upit',
      items: [
        { id: 'marinas', count: 3, type: 'Marine i privatne luke', region: 'Dalmacija', text: 'Marine i privatne luke na jadranskoj obali.' },
        { id: 'hotels', count: 2, type: 'Hoteli i turistički objekti', region: 'Dalmacija', text: 'Hoteli na jadranskoj obali.' },
        { id: 'land', count: 2, type: 'Zemljište za razvoj', region: 'Zagreb', text: 'Zemljište za razvoj na prodaju.' },
        { id: 'commercial', count: 2, type: 'Ostali poslovni objekti', region: 'Zagreb / zagrebačka regija', text: 'Poslovni objekti.' },
        { id: 'shopping', count: 1, type: 'Trgovački centri', region: 'Zagreb', text: 'Trgovački centar na prodaju u Zagrebu. Informacije na upit.' },
      ],
    },
  },
  agency: {
    lead: 'Urban Factory međunarodna je konzultantska agencija za prostorno planiranje i investicije, osnovana u Rostovu na Donu 2013., a od 2020. sa sjedištem u Zagrebu.',
    history: [
      {
        year: '2013',
        title: 'Rođena na festivalu',
        text: 'Urban Factory nastala je na Festivalu gradskog prostora Rostov — gradskom festivalu o javnom prostoru u Rostovu na Donu, na kojem su se prvi put pojavili ime i ideja agencije.',
      },
      {
        year: '2013–2016',
        title: 'Od događanja do koncepata',
        text: 'Festivali i projekti javnog prostora prerasli su u dugoročan rad: koncept gradske tramvajske mreže, biciklistički koncept, modularni mikropark i prijedlog mosta za bicikliste i pješake.',
      },
      {
        year: '2016–2019',
        title: 'Strategije i međunarodna razmjena',
        text: 'Razvojna strategija koju je usvojilo gradsko vijeće, participativno projektiranje šetališta, koncept aglomeracijske željeznice i oživljavanje gradske rijeke — uz stalnu razmjenu s partnerima u Recifeu u Brazilu.',
      },
      {
        year: '2020',
        title: 'Rad iz Zagreba',
        text: 'Stručna platforma Rostov 300 bila je posljednji veliki projekt agencije u Rostovu na Donu. Iste je godine agencija preselila sjedište u Zagreb.',
      },
      {
        year: 'Danas',
        title: 'Hrvatska i Europa',
        text: 'Urban Factory by MAVEK design radi u Hrvatskoj i regiji na prostornom planiranju, mobilnosti, investicijama i javnom prostoru, s partnerima diljem Europe.',
      },
    ],
    approach: [
      { title: 'Istraživanje', text: 'Svaki projekt polazi od grada kakav jest: podataka, povijesti, ljudi i stvarnih resursa.' },
      { title: 'Koncept', text: 'Jasna ideja koja se može objasniti na jednoj stranici i obraniti u svakoj prostoriji.' },
      { title: 'Javna podrška', text: 'Festivali, forumi, radionice i mediji pretvaraju koncept u cilj koji grad dijeli.' },
      { title: 'Razrada', text: 'Projekt se razrađuje u detalje — projekt, dokumentacija i projektni zadaci za natječaje i javne nabave — kako bi preživio primopredaju.' },
      { title: 'Podrška provedbi', text: 'Nakon predaje projektnog zadatka Urban Factory ostaje na raspolaganju gradu i izvođačima kao savjetnik tijekom gradnje i puštanja u rad.' },
    ],
    principles: [
      {
        title: 'Izvedivo od samog početka',
        text: 'Svaki koncept dolazi sa svojom ekonomikom: troškovi, prihodi, operateri i tko plaća. Za Rostov na Donu Urban Factory predložila je razvoj postojeće tramvajske mreže kao okosnice brzog javnog prijevoza grada.',
      },
      {
        title: 'Grad su ljudi',
        text: 'Svaki projekt počinje i završava s ljudima koji žive u tom mjestu. Njihovo znanje glavni je izvor.',
      },
      {
        title: 'Prevoditelji između svjetova',
        text: 'Urban Factory govori jezikom gradskih uprava, poduzetnika, stručnjaka i stanovnika — i pomaže im da se međusobno razumiju.',
      },
      {
        title: 'Lokalni korijeni, međunarodna razmjena',
        text: 'Međunarodno iskustvo ulazi u lokalne projekte, a lokalno u međunarodne — od Rostova na Donu do Recifea i Zagreba.',
      },
    ],
  },
  team: {
    founder: {
      name: 'Mihail Veklenko',
      role: 'Osnivač i direktor',
      bio: [
        'Mihail je osnovao Urban Factory u Rostovu na Donu 2013. godine, nakon više od deset godina rada u području nekretnina i razvoja.',
        'Pokrenuo je i vodio ključne prometne i planerske projekte agencije — koncept rostovske tramvajske mreže, biciklistički program za Rostov na Donu, koncept jedinstvenog tračničkog sustava Aglomeracija Rostov i Strategiju društveno-gospodarskog razvoja grada Zvereva do 2030. — te je suosnivač ANO „Park Temernik” i Festivala gradskog prostora Rostov, na kojem je nastala Urban Factory.',
        'Ima poslijediplomsku diplomu iz urbanih studija Sveučilišta u Manchesteru (zajednički program s Moskovskom visokom školom društvenih i ekonomskih znanosti) i polaznik je poslijediplomskog specijalističkog studija Gradski promet (u tijeku) na Fakultetu prometnih znanosti u Zagrebu.',
        'Od 2020. agenciju vodi iz Zagreba.',
      ],
      summary: '13+ godina iskustva u urbanom i prometnom planiranju; prije toga 10+ godina u razvoju nekretnina',
      expertise: [
        'Strategije gradova i područja',
        'Javni prijevoz i biciklistički promet',
        'Uključivanje javnosti i događanja',
        'Ekonomika projekata i partnerstva',
        'Međunarodna suradnja',
      ],
    },
    partners: {
      title: 'Partnerska mreža',
      text: 'Za projekte koji to zahtijevaju Urban Factory surađuje s licenciranim inženjerom prometa te s drugim stručnjacima prema potrebama projekta.',
    },
    past: [
      {
        project: 'rostov-tram',
        people: [
          { name: 'Mihail Veklenko', role: 'Inicijator i voditelj projekta; urbanist i prometni planer' },
          { name: 'Aleksandr Semjonov', role: 'MOO „Grad i promet” — partner' },
        ],
      },
      {
        project: 'cycling-rostov-on-don',
        people: [
          { name: 'Mihail Veklenko', role: 'Inicijator i voditelj projekta; urbanist i prometni planer' },
          { name: 'Dmitrij Gusev', role: 'Voditelj medijskog projekta I Bike RnD; njegova tvrtka Velovod pobijedila je na natječaju za projektiranje i izradila shemu gradske biciklističke mreže (2018.–2019.)' },
        ],
      },
      {
        project: 'zverevo-strategy-2030',
        people: [
          { name: 'Mihail Veklenko', role: 'Urbanist, voditelj projekta' },
          { name: 'Elena Iščenko', role: 'Stručnjakinja za teritorijalni marketing' },
          { name: 'Nikolaj Prjanišnikov', role: 'Moskovska visoka škola društvenih i ekonomskih znanosti' },
          { name: 'Griša Krasnov', role: 'Videograf' },
          { name: 'Prof. Circe Monteiro', role: 'Stručni okrugli stol' },
        ],
      },
      {
        project: 'kolesnikov-boulevard',
        people: [
          { name: 'Mihail Veklenko', role: 'Urbanist, voditelj projekta' },
          { name: 'Julija Litvinova', role: 'Arhitektica' },
          { name: 'Mikael Sarkisjanc', role: 'Arhitekt' },
          { name: 'Aleksej Matvejenko', role: '„Gorod-Park” — format radionice' },
          { name: 'Elena Iščenko', role: 'Stručnjakinja za teritorijalni marketing' },
          { name: 'Nikolaj Prjanišnikov', role: 'Moskovska visoka škola društvenih i ekonomskih znanosti' },
        ],
      },
      {
        project: 'temernik-river-park',
        people: [
          { name: 'Mihail Veklenko', role: 'Suosnivač ANO; urbanist i ekonomist — strategija i ekonomika rijeke, međunarodna partnerstva, forumi' },
          { name: 'Jurij Pogrebščikov', role: 'Direktor, ANO „Park Temernik”' },
          { name: 'Nikolaj Britvin', role: 'Predsjednik uprave, ANO „Park Temernik”; inicijativna skupina' },
          { name: 'Sergej Šnejder', role: 'Gospodarska i industrijska komora Rostovske oblasti — moderator foruma „Male rijeke u velikim gradovima”, 2018.' },
          { name: 'Sotnikova', role: 'Koncept „Eko-rijeka Temernik”, 2017.' },
          { name: 'Aleksej Strelčenko', role: 'Katastarska izmjera obale' },
          { name: 'Bespalov', role: 'Donsko državno tehničko sveučilište — algoritam revitalizacije rijeke' },
          { name: 'Prof. Circe Monteiro', role: 'INCITI / UFPE, Recife' },
          { name: 'Donsko državno tehničko sveučilište', role: 'Akademski partner' },
        ],
      },
      {
        project: 'urban-festival-rostov',
        people: [
          { name: 'Mihail Veklenko', role: 'Suosnivač i organizator' },
          { name: 'Diana Karnauhova', role: 'Suosnivačica i organizatorica' },
          { name: 'Aleksej Karačinski', role: 'Suosnivač i organizator' },
          { name: 'Marija Iskrennikova', role: '„Botaniki” — festival u Botaničkom vrtu, 2013.' },
          { name: 'Svjatoslav Murunov', role: 'Centar za primijenjeni urbanizam — predavač, 2014.' },
          { name: 'Marina Hrustaljova', role: 'Arhnadzor — predavačica, 2014.' },
          { name: 'Darja Zujeva', role: 'Predavačica, 2014.' },
        ],
      },
      {
        project: 'great-rostov',
        people: [
          { name: 'Mihail Veklenko', role: 'Inicijator i voditelj projekta; urbanist i prometni planer' },
          { name: 'Milton Botler', role: 'Recife — suautor prijedloga brze željeznice' },
          { name: 'Pedro Guedes', role: 'Recife — suautor prijedloga brze željeznice' },
          { name: 'Nikolaj Procenko', role: 'Novinar' },
        ],
      },
      {
        project: 'urban-thinkers-campus-recife',
        people: [
          { name: 'Mihail Veklenko', role: 'Organizator i moderator predavanja' },
          { name: 'Prof. Circe Monteiro', role: 'INCITI' },
          { name: 'Bárbara Maranhão', role: 'Prevoditeljica' },
          { name: 'Clemente Coelho Junior', role: 'Govornik' },
          { name: 'Renato Lins', role: 'Govornik' },
          { name: 'Renato Raposo', role: 'Govornik' },
          { name: 'Denise Moura', role: 'Govornica' },
        ],
      },
      {
        project: 'rostov-300',
        people: [
          { name: 'Mihail Veklenko', role: 'Sukustos i autor koncepta' },
          { name: 'Aleksandra Černova', role: 'Sukustosica, Donska državna javna knjižnica' },
          { name: 'Darja Rud', role: 'Sociologinja' },
          { name: 'Nikolaj Procenko', role: 'Novinar' },
          { name: 'Griša Krasnov', role: 'Videograf' },
          { name: 'Darja Solovjova', role: 'Odnosi s javnošću' },
          { name: 'Aleksej Solovjov', role: 'Društvene mreže (SMM)' },
        ],
      },
      {
        project: 'tun-foundation',
        people: [
          { name: 'Mihail Veklenko', role: 'Inicijator i osnivač; urbanist stambenog programa' },
        ],
      },
      {
        project: 'urban-islands',
        people: [
          { name: 'Mihail Veklenko', role: 'Voditelj projekta; odnosi s javnom upravom — suradnja s općinom' },
        ],
      },
      {
        project: 'gagarin-bridge',
        people: [
          { name: 'Mihail Veklenko', role: 'Autor idejnog koncepta' },
          { name: 'E. Kotljarova', role: 'Arhitektica — ilustracije koncepta' },
        ],
      },
    ],
  },
  contact: {
    title: 'Kontakt',
    lead: 'Opišite nam svoj projekt, lokaciju ili grad. Prve su konzultacije besplatne; najbrže nas možete dobiti e-poštom.',
  },
};
