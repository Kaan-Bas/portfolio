import {
  commuteWatchImages,
  folioImages,
  idcpImages,
  loods5Images,
  siemensImages,
  type ProjectImage,
} from './projectImages'

// Pas hier je persoonlijke gegevens en contactlinks aan. Lege links tonen een gelabelde placeholder.
export const profile = {
  name: 'Kaan Bas',
  availability: 'Open voor een startersfunctie',
  introduction:
    'Wat mij aanspreekt aan software engineering en AI is de mogelijkheid om met technologie een verschil te maken. Ik los graag complexe problemen op en ben van nature nieuwsgierig naar wat er nog meer mogelijk is.',
  email: 'kaan.bas762@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kaan-bas-62225a420',
  github: 'https://github.com/Kaan-Bas',
  siteUrl: 'https://kaan-bas.nl',
}

export const navigation = [
  { label: 'Projecten', id: 'work' },
  { label: 'Expertise', id: 'skills' },
  { label: 'Over mij', id: 'about' },
  { label: 'Ervaring', id: 'experience' },
  { label: 'Contact', id: 'contact' },
] as const

export type FocusArea = 'ai' | 'software'
export type FocusFilter = 'all' | FocusArea

export function focusUrl(focus: FocusFilter, section: (typeof navigation)[number]['id'] = 'work') {
  return `/${focus === 'all' ? '' : `?focus=${focus}`}#${section}`
}

export function projectUrl(slug: string, focus: FocusFilter) {
  return `/${slug}${focus === 'all' ? '' : `?focus=${focus}`}`
}

// De vakgebiedkeuze bepaalt welke projecten zichtbaar zijn.
export const focusAreas = [
  {
    id: 'software',
    title: 'Software Engineering',
    introduction:
      'Wat ik leuk vind aan software engineering is dat ik een idee zelf kan uitwerken tot iets dat werkt. Daarbij combineer ik graag mijn ervaring met softwareontwikkeling en AI.',
  },
  {
    id: 'ai',
    title: 'AI Engineering',
    introduction:
      'Met mijn achtergrond in software engineering ben ik vooral benieuwd naar wat AI mogelijk maakt. Dat ontdek ik het liefst door zelf te bouwen en te experimenteren.',
  },
] as const

interface ProjectDetailItem {
  title: string
  description: string
}

interface ProjectDetailSection {
  id: string
  label: string
  title: string
  introduction: string
  items?: (ProjectDetailItem & { details?: string[] })[]
  formula?: { expression: string; explanation: string }
  source?: { name: string; url: string; license: string; licenseUrl: string }
  note?: string
}

interface ProjectCardLink {
  section: string
  title: string
  detail: string
}

export interface ProjectSummary {
  slug: string
  organization: string
  cardLabel?: string
  cardTitle?: string
  cardLinks: ProjectCardLink[]
  title: string
  description: string
}

export interface Project extends ProjectSummary {
  context: string
  projectType: 'Minorproject' | 'Stageproject' | 'Eigen project'
  images?: readonly ProjectImage[]
  tags: string[]
  previewTags: string[]
  focusAreas: FocusArea[]
  topics: string[]
  visual?: 'recommendation' | 'water'
  overviewTitle: string
  overview: string
  contributions: ProjectDetailItem[]
  detailSections?: ProjectDetailSection[]
  architecture?: {
    source: ProjectDetailItem
    branches: { title: string; steps: ProjectDetailItem[] }[]
    caption: string
  }
  features?: string[]
  workflow?: { steps: ProjectDetailItem[]; caption: string }
  agents?: ProjectDetailItem[]
  agentWorkflow?: { steps: ProjectDetailItem[]; caption: string }
  techStack?: { title: string; technologies: string[] }[]
  testing?: { summary: string; note: string }
  considerations?: ProjectDetailItem[]
  takeaway: string
}

const timeReduction = '68,8%'
export const featuredProject = {
  slug: 'siemens',
  organization: 'Siemens Buildings',
  cardLabel: 'Afstudeerstage · AI-automatisering',
  cardLinks: [
    {
      section: 'architecture',
      title: 'Documentverwerking',
      detail: 'Van klantaanvraag naar gestructureerde data',
    },
    {
      section: 'engineering',
      title: 'Validatie met Python',
      detail: 'Controle aan de hand van productdata',
    },
    {
      section: 'results',
      title: `${timeReduction} minder verwerkingstijd`,
      detail: 'Bij de geëvalueerde testcases',
    },
  ],
  title: 'Offertes automatiseren met AI',
  context: 'Afstudeerstage — AI Engineer',
  description:
    'Mijn prototype haalt met een taalmodel gegevens uit klantaanvragen. Python vergelijkt de uitkomst met productdata en legt twijfelgevallen voor aan een medewerker.',
  tags: [
    'Python',
    'LLMs',
    'Prompt Engineering',
    'Gestructureerde JSON',
    'Validatie',
    'Human-in-the-Loop',
    'Procesautomatisering',
  ],
  previewTags: ['Python', 'LLMs', 'Validatie', 'Human-in-the-Loop'],
  focusAreas: ['ai'] as const,
  topics: ['LLM-extractie', 'Procesautomatisering', 'Validatie'],
  metric: timeReduction,
  images: siemensImages,
}

export const endeavourProject: Project = {
  slug: 'loods5',
  organization: 'Endeavour',
  cardLabel: 'Endeavour · Full-stack development',
  cardLinks: [
    { section: 'overview', title: 'De webshop', detail: 'Mijn rol in het team van Endeavour' },
    { section: 'role', title: 'Frontend en backend', detail: 'API’s, database en CMS koppelen' },
    { section: 'stack', title: 'Technologie', detail: 'React, TypeScript, Laravel en Strapi' },
  ],
  title: 'Loods 5-webshop',
  projectType: 'Stageproject',
  context: 'Software Developer · Stage · 2024–2025',
  description:
    'Als onderdeel van het team bij Endeavour werkte ik aan de frontend en backend van de webshop. Ik ontwikkelde API-endpoints en koppelde de frontend aan de database en het CMS.',
  images: loods5Images,
  tags: ['React', 'TypeScript', 'SCSS', 'PHP', 'Laravel', 'REST APIs', 'Strapi CMS', 'MySQL'],
  previewTags: ['Frontend', 'Backend', 'REST APIs', 'Database / CMS'],
  focusAreas: ['software'],
  topics: ['Frontend', 'Backend', 'API-endpoints'],
  overviewTitle: 'Bijdragen aan de Loods 5-webshop in een team.',
  overview:
    'Tijdens mijn stage bij Endeavour werkte ik als Software Developer mee aan de Loods 5-webshop. Ik maakte deel uit van het team en werkte aan frontend- en backendontwikkeling, API-endpoints en de koppeling van database- en CMS-data aan de frontend.',
  contributions: [
    {
      title: 'Frontend- en backendontwikkeling',
      description:
        'Bijgedragen aan de webshopontwikkeling aan zowel de frontend- als de backendkant.',
    },
    {
      title: 'API-endpoints',
      description: 'API-endpoints ontwikkeld tijdens mijn stage bij Endeavour.',
    },
    {
      title: 'Database- en CMS-koppelingen',
      description: 'Database- en CMS-data gekoppeld aan de frontend.',
    },
  ],
  techStack: [
    { title: 'Frontend', technologies: ['React', 'TypeScript', 'SCSS'] },
    { title: 'Backend & API', technologies: ['PHP', 'Laravel', 'REST APIs'] },
    { title: 'CMS & database', technologies: ['Strapi CMS', 'MySQL'] },
  ],
  takeaway:
    'Dit project laat zien hoe ik als onderdeel van een team werkte aan frontend, backend, API-endpoints en koppelingen tussen database- en CMS-data en de frontend.',
}

export const projects: Project[] = [
  {
    slug: 'commutewatch',
    organization: 'Persoonlijk project',
    title: 'CommuteWatch',
    cardTitle: 'Je vaste treinreis volgen',
    cardLabel: 'Persoonlijk project · Full-stack development',
    cardLinks: [
      {
        section: 'planner',
        title: 'Reisplanner en weekschema',
        detail: 'Verbindingen vergelijken en reizen opslaan',
      },
      {
        section: 'monitoring',
        title: 'Persoonlijke meldingen',
        detail: 'Vertraging, uitval, werkzaamheden en weer',
      },
      {
        section: 'analytics',
        title: 'Betrouwbaarheid per traject',
        detail: 'Vertragingen en uitval per reisrichting',
      },
    ],
    projectType: 'Eigen project',
    context: 'Zelfstandig ontwikkeld · Full-stack webapplicatie',
    description:
      'CommuteWatch volgt je vaste treinreizen en waarschuwt je als er iets verandert. Je kunt actuele NS-reisadviezen vergelijken en per traject zien hoe vaak treinen te laat kwamen of uitvielen.',
    images: commuteWatchImages,
    tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Docker'],
    previewTags: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL'],
    focusAreas: ['software'],
    topics: ['Reisplanning', 'Automatische meldingen', 'Data-analyse'],
    overviewTitle: 'Je volgende treinreis in één oogopslag.',
    overview:
      'Wie op vaste dagen met de trein reist, zoekt vaak dezelfde verbinding op. Met CommuteWatch leg je de heen- en terugreis elk met een eigen weekschema vast. Op het dashboard staat de eerstvolgende reis bovenaan, met de laatste controle, actieve storingen en recente berichten. Je kunt er ook terugkijken op de afgelopen dertig dagen.',
    contributions: [
      {
        title: 'Van reisadvies naar een vaste reis',
        description:
          'Ik bouwde de reisplanner en het dashboard in React en TypeScript. Als je een traject vanuit de planner opslaat, neemt het formulier de stations en het tijdstip over. Je kunt vervolgens je reisdagen en voorkeuren instellen.',
      },
      {
        title: 'Automatische controles op de achtergrond',
        description:
          'Ik ontwikkelde in Spring Boot een service die bepaalt welke reizen aan de beurt zijn. De service haalt reisadviezen en storingen op bij NS en weersverwachtingen bij Open-Meteo. Voor reizigers die in dezelfde ronde dezelfde informatie nodig hebben, hergebruikt de service het antwoord.',
      },
      {
        title: 'Van miljoenen treinstops naar routecijfers',
        description:
          'Ik verwerk de maandbestanden in groepen van duizend stops. Met SQL koppel ik de vertrek- en aankomststop van dezelfde trein op dezelfde dag. Door de volgorde van de stops te controleren kan ik de prestaties voor beide reisrichtingen apart berekenen.',
      },
    ],
    detailSections: [
      {
        id: 'planner',
        label: 'Reisplanner',
        title: 'Van een losse rit naar een weekschema.',
        introduction:
          'Je zoekt twee stations, kiest een datum en vertrektijd en vergelijkt de verbindingen op reistijd, overstappen en vertraging. Klap je een reis open, dan zie je per deel van de reis het treintype en de geplande en actuele tijden en sporen.',
        items: [
          {
            title: 'Plannen op vertrek of aankomst',
            description:
              'Voor een vaste reis kies je een vertrek- of aankomsttijd. Bij vertrek volgt de app de eerste passende verbinding vanaf dat tijdstip. Moet je ergens op tijd zijn, dan zoekt de app de laatste verbinding die volgens de dienstregeling op tijd aankomt. Verbindingen met een onhaalbare overstap vallen af.',
          },
          {
            title: 'Zelf bepalen wanneer de app controleert',
            description:
              'Per traject kies je de reisdagen en stel je in hoeveel minuten voor je gekozen tijd de controles beginnen en hoelang ze daarna doorgaan. Je kunt een traject tijdelijk pauzeren en later weer activeren met dezelfde instellingen.',
          },
          {
            title: 'Eerder of later vertrekken',
            description:
              'Met een handmatige controle op het dashboard zie je maximaal drie komende verbindingen voor je opgeslagen traject. Je kunt dus ook buiten je weekschema een trein kiezen. Zo’n controle verstuurt geen meldingen en telt niet mee in je statistieken.',
          },
        ],
      },
      {
        id: 'monitoring',
        label: 'Reiscontrole en meldingen',
        title: 'Welke veranderingen raken jouw reis?',
        introduction:
          'Per traject kies je waarover je een melding wilt en of je die in de app, per e-mail of via beide kanalen ontvangt. Vanuit je inbox open je direct de bijbehorende reis. Daar zie je wanneer de app voor het laatst heeft gecontroleerd en welke waarschuwingen nog gelden.',
        items: [
          {
            title: 'Vertraging en uitval',
            description:
              'Je stelt zelf in hoeveel minuten vertraging je accepteert. De app vergelijkt de vertraging bij vertrek en aankomst en waarschuwt zodra de grootste van de twee boven je grens uitkomt. Valt de trein geheel of gedeeltelijk uit, dan toont de app waar mogelijk de vertrektijd van een alternatief.',
          },
          {
            title: 'Storingen en werkzaamheden',
            description:
              'CommuteWatch vergelijkt het getroffen spoortraject en de duur van de hinder met je reis. In het storingsoverzicht kun je zoeken op station en filteren op actieve storingen of werkzaamheden. Als NS die informatie levert, zie je ook de verwachte eindtijd, extra reistijd en opstapplaatsen voor vervangend vervoer.',
          },
          {
            title: 'Weer op beide stations',
            description:
              'De reisdetails tonen de temperatuur, neerslagkans, wind en windstoten rond je reistijd. De app bekijkt vertrek en bestemming afzonderlijk. Zo kun je al voor vertrek zien of je bij aankomst rekening moet houden met zware regen of harde wind.',
          },
          {
            title: 'Van eerste waarschuwing tot herstel',
            description:
              'Bij een ongewijzigde storing blijft de bestaande waarschuwing open. Je krijgt een update als de situatie verandert of de storing voorbij is. In de inbox kun je berichten afzonderlijk of in één keer als gelezen markeren.',
          },
        ],
      },
      {
        id: 'analytics',
        label: 'Reisstatistieken',
        title: 'Hoe betrouwbaar is je traject?',
        introduction:
          'In de planner zie je bij de gekozen stations direct de gemiddelde vertraging, het aandeel stipte aankomsten en het percentage uitgevallen treinen. In het analyseoverzicht kun je verder inzoomen op een periode of reisrichting.',
        items: [
          {
            title: 'Je eigen reisschema',
            description:
              'Filter op één vaste reis of bekijk alle opgeslagen reizen samen. Per gepland vertrek telt alleen de laatste automatische controle mee. De grafieken tonen de verwachte vertraging per dag en weekdag. Bij voldoende metingen kun je ook ritten met een droge en een natte weersverwachting vergelijken.',
          },
          {
            title: 'Alle rechtstreekse ritten tussen twee stations',
            description:
              'Het treinarchief laat zien hoe treinen daadwerkelijk reden, ook op dagen waarop je zelf niet reisde. Wissel de stations om en je ziet de cijfers voor de terugweg. De grafieken onderscheiden stipte aankomsten, vertragingen tot en met vijf minuten en langere vertragingen.',
          },
          {
            title: 'Amsterdam Centraal naar Utrecht Centraal',
            description:
              'Van september tot en met november 2026 telde het archief op dit traject 12.038 rechtstreekse ritten. Daarvan vielen er 1.443 uit. Bij de overige 10.595 aankomsten was de gemiddelde vertraging 1,7 minuut. Van alle geplande ritten kwam 80,8% met hooguit vijf minuten vertraging aan.',
          },
        ],
        note: 'De persoonlijke statistieken gebruiken verwachtingen uit reisadviezen. Voor de historische cijfers heb ik de geregistreerde treinstops per rit gegroepeerd. Reizen met een overstap vallen buiten die analyse.',
        source: {
          name: 'Treinarchief van Rijden de Treinen',
          url: 'https://www.rijdendetreinen.nl/open-data/treinarchief',
          license: 'CC BY 4.0',
          licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
        },
      },
    ],
    techStack: [
      { title: 'Frontend', technologies: ['React', 'TypeScript', 'TanStack Query', 'Recharts'] },
      { title: 'Backend', technologies: ['Java 21', 'Spring Boot', 'Spring Security', 'REST'] },
      { title: 'Database', technologies: ['PostgreSQL', 'Flyway', 'JPA', 'JDBC'] },
      {
        title: 'Tests en deployment',
        technologies: [
          'JUnit',
          'Testcontainers',
          'Vitest',
          'Playwright',
          'Docker Compose',
          'GitHub Actions',
        ],
      },
    ],
    testing: {
      summary:
        'Met Playwright test ik op desktop en mobiel hoe een gebruiker een traject opslaat, de meldingsvoorkeuren wijzigt en de reis tijdelijk uitschakelt. Met Testcontainers controleer ik in PostgreSQL onder meer of een herhaalde import dubbele stops oplevert.',
      note: 'Bij een lokale meting duurde het importeren van 5.724.648 treinstops uit drie maandbestanden ongeveer 216 seconden. Bij een tweede import van het novemberbestand kwamen er geen dubbele stops bij.',
    },
    takeaway:
      'Bij het bouwen van CommuteWatch moest ik onderscheid maken tussen een opgeloste storing en een ontbrekend antwoord van NS. Daarom houdt de app per controle bij welke bronnen bruikbare informatie gaven. Als de storingsdienst tijdelijk uitvalt, blijft de waarschuwing open en kan de reiziger intussen wel een nieuw reisadvies bekijken.',
  },
  {
    slug: 'idcp',
    organization: 'IDCP B.V.',
    cardLabel: 'Minorproject · Full-stack development · Generative AI',
    cardTitle: 'CRM-analyse en aanbevelingen',
    cardLinks: [
      {
        section: 'analytics',
        title: 'Interactief dashboard',
        detail: 'Klantgroepen en marktsegmenten',
      },
      {
        section: 'recommendations',
        title: 'Aanbevelingssystemen',
        detail: 'Drie prototypes in Python',
      },
      {
        section: 'sales-assistant',
        title: 'AI Sales Assistant',
        detail: 'Vragen stellen over klantgegevens',
      },
    ],
    images: idcpImages,
    title: 'AI-Powered CRM Analytics & Recommendation System',
    projectType: 'Minorproject',
    context: 'Minor Data Driven Business – AI Engineering',
    description:
      'Met een dashboard en een AI-assistent kan het salesteam klantgegevens verkennen. Ik onderzocht daarnaast drie manieren om op basis van CRM-data relevante bedrijven aan te bevelen.',
    tags: [
      'Python',
      'pandas',
      'scikit-learn',
      'Machine Learning',
      'Recommendation Systems',
      'Data-analyse',
      'React',
      'TypeScript',
      'Java',
      'Spring Boot',
      'MySQL',
      'OpenAI API',
      'Function Calling',
    ],
    focusAreas: ['ai', 'software'],
    topics: ['Recommendation Systems', 'Data-analyse', 'Full-stack development', 'Generatieve AI'],
    previewTags: ['Python', 'Machine Learning', 'Recommendation Systems', 'pandas', 'Spring Boot'],
    overviewTitle: 'Van historische CRM-data naar bruikbare klantinzichten.',
    overview:
      'IDCP B.V. distribueert innovatieve digitale producten en had ongeveer twintig jaar aan CRM-data opgebouwd. Informatie over bedrijven, contactpersonen, sectoren, bedrijfscategorieën en interesses was beschikbaar, maar werd nog onvoldoende benut voor klantselectie en commerciële inzichten. Binnen de minor Data Driven Business – AI Engineering werkte ik in een Agile/Scrum-team aan een datagedreven platform. Het doel: bestaande klantgroepen en marktsegmenten begrijpen, overeenkomsten ontdekken en sales en marketing helpen relevante bedrijven en contactpersonen te vinden.',
    features: [
      'Drie afzonderlijke recommendation-systemprototypes: content-based, collaborative en hybrid filtering.',
      'Een interactief dashboard voor klantgroepen, geografische spreiding, bedrijfstypen en marktsegmenten.',
      'Een AI Sales Assistant die via natuurlijke taal CRM-informatie ophaalt uit de backend.',
    ],
    contributions: [
      {
        title: 'CRM-data voorbereiden voor analyse',
        description:
          'Gegevens over contactpersonen, interesses, bedrijfscategorieën en bedrijven verwerkt in Python. De relationele verbanden vormden de basis voor profielkenmerken, gewichten en aanbevelingen.',
      },
      {
        title: 'Aanbevelingsmethoden ontwikkelen',
        description:
          'Gewerkt aan de Python-aanbevelingssystemen, waaronder een hybride methode die profielovereenkomsten en CRM-relatiepatronen combineert. Rankings, scoretabellen en heatmaps maken de uitkomsten onderzoekbaar.',
      },
      {
        title: 'AI-ondersteuning binnen een teamapplicatie',
        description:
          'Binnen het Agile/Scrum-team gewerkt aan de LLM-chatbot voor toegang tot CRM-informatie. De Sales Assistant en het dashboard horen bij de full-stack applicatie; de Python-aanbevelingsprototypes zijn aparte analytische onderdelen.',
      },
    ],
    detailSections: [
      {
        id: 'data',
        label: 'Data & voorbereiding',
        title: 'Relationele data geschikt maken voor analyse.',
        introduction:
          'De CRM-informatie stond verspreid over MySQL-tabellen voor bedrijven, contactpersonen, interesses en bedrijfscategorieën, met koppeltabellen voor de many-to-many-relaties. De belangrijkste stap was deze relaties om te zetten in vergelijkbare profielen en gewogen interacties.',
        items: [
          {
            title: 'Extractie, transformatie en aggregatie',
            description:
              'SQL en MySQL Connector halen de gegevens op. Met pandas worden DataFrames samengevoegd, relaties geanalyseerd en interesses en bedrijfscategorieën per contactpersoon of bedrijf geaggregeerd.',
          },
          {
            title: 'Van relatieketen naar kenmerken',
            description:
              'Contactpersoon → Interesse → Bedrijfscategorie → Bedrijf. Uit deze keten ontstaan gewogen interesseprofielen en een User–Company-matrix. Gewichten houden rekening met het aantal gekoppelde interesses, categorieën en bedrijven, zodat brede categorieën niet vanzelf het resultaat domineren.',
          },
          {
            title: 'Representaties voor de algoritmen',
            description:
              'Tekstuele categorieën worden gevectoriseerd met TF-IDF. SciPy sparse matrices representeren de CRM-relaties efficiënt. Deze feature engineering maakt cosine similarity, scoreberekening en ranking mogelijk.',
          },
        ],
      },
      {
        id: 'recommendations',
        label: 'Machine Learning',
        title: 'Drie manieren om relevante bedrijven te vinden.',
        introduction:
          'Voor een geselecteerde contactpersoon berekenen drie afzonderlijke Python-implementaties een gerangschikte lijst van bedrijven met relevantiematen. De methoden onderzoeken twee invalshoeken: inhoudelijke profielovereenkomsten en patronen in bestaande CRM-relaties.',
        items: [
          {
            title: '01 / Content-Based Filtering',
            description:
              'Deze methode vergelijkt het interesseprofiel van een contactpersoon met de categorieën van bedrijven. TF-IDF zet tekstuele bedrijfscategorieën om in vectoren; gekoppelde interesses en categorieën vormen een gewogen gebruikersprofiel. Cosine similarity bepaalt vervolgens welke bedrijfsprofielen het beste aansluiten.',
            details: [
              'Feature engineering en TF-IDF-vectorisatie van bedrijfscategorieën.',
              'Gewogen gebruikersprofielen op basis van interesses en relaties.',
              'Similarity-based ranking met een score per aanbevolen bedrijf.',
            ],
          },
          {
            title: '02 / Collaborative Filtering',
            description:
              'Item-based collaborative filtering vergelijkt bedrijven op hun relatiepatronen in de gewogen User–Company-matrix. Met SciPy en cosine similarity worden bedrijfsovereenkomsten berekend. Weighted interaction scores leveren daarna een Top-N-ranking voor de contactpersoon op.',
            details: [
              'De matrix is afgeleid van CRM-relaties, zonder aankoopgeschiedenis of gebruikersratings.',
              'Normaliserende relatiegewichten beperken de invloed van algemene categorieën.',
              'Vergelijkbare relatiepatronen kunnen bedrijven opleveren die niet exact op dezelfde profielkenmerken matchen.',
            ],
          },
          {
            title: '03 / Hybrid Recommendation System',
            description:
              'De hybride methode combineert de twee rankings. Eerst brengt Min-Max Normalization beide scoreverdelingen naar een schaal van 0 tot 1. Daarna bepaalt de parameter α hoeveel gewicht elke methode krijgt. De implementatie gebruikt onder andere 70% content-based en 30% collaborative filtering om te onderzoeken hoe beide signalen elkaar aanvullen.',
            details: [
              'Afzonderlijke scores berekenen en normaliseren vóór de combinatie.',
              'Een instelbare weging tussen profielinhoud en relatiepatronen.',
              'Bedrijven opnieuw rangschikken op de gecombineerde hybrid score.',
            ],
          },
        ],
        formula: {
          expression:
            'Hybrid Score = α × Content-Based Score + (1 − α) × Collaborative Filtering Score',
          explanation:
            'Bij α = 0,7 telt de content-based score voor 70% mee en de collaborative score voor 30%. Dit is een algoritmeweging, geen gemeten kwaliteitsresultaat.',
        },
        note: 'De aanbevelingssystemen zijn analytische prototypes. Ze zijn niet rechtstreeks geïntegreerd in het dashboard of de Sales Assistant. Er is geen bewezen verbetering in aanbevelingskwaliteit of commerciële conversie vastgesteld.',
      },
      {
        id: 'analytics',
        label: 'Data-analyse',
        title: 'CRM-patronen zichtbaar maken in een dashboard.',
        introduction:
          'Het React-dashboard haalt CRM-gegevens op via een Java Spring Boot REST API. Chart.js vertaalt deze gegevens naar interactieve statistieken en visualisaties, zodat medewerkers verdelingen kunnen onderzoeken zonder zelf SQL-query’s te schrijven.',
        items: [
          {
            title: 'Klantgroepen en marktsegmenten',
            description:
              'Overzichten van aantallen bedrijven en contactpersonen, beschikbare interesses en categorieën, bedrijfstypen en marktsegmenten helpen de samenstelling van de CRM-database te begrijpen.',
          },
          {
            title: 'Spreiding en relaties',
            description:
              'Visualisaties tonen de geografische spreiding van bedrijven per land, de verdeling van contactpersonen over bedrijfstypen en welke bedrijven de meeste geregistreerde contactpersonen hebben.',
          },
        ],
      },
      {
        id: 'sales-assistant',
        label: 'Generatieve AI',
        title: 'CRM-informatie opvragen in natuurlijke taal.',
        introduction:
          'De AI Sales Assistant gebruikt de OpenAI API met function calling. Een medewerker stelt bijvoorbeeld de vraag: “Welke contactpersonen kunnen interessant zijn voor een nieuw technologisch product?” De assistent gebruikt vooraf gedefinieerde functies om relevante CRM-informatie op te halen.',
        items: [
          {
            title: 'Van vraag naar API-verzoek',
            description:
              'De vraag komt binnen via React. Het LLM interpreteert de vraag en kiest een vooraf gedefinieerde functie. Die functie haalt de benodigde gegevens over bedrijven, contactpersonen of interesses op via de Spring Boot REST API.',
          },
          {
            title: 'Van gestructureerde data naar antwoord',
            description:
              'De opgehaalde CRM-gegevens gaan terug naar het taalmodel, dat ze verwerkt tot een begrijpelijk antwoord. Conversatiecontext ondersteunt vervolgvragen. De assistent biedt zo een natuurlijke-taalinterface bovenop de gestructureerde backend.',
          },
        ],
        note: 'Function calling / tool calling verzorgt de toegang tot CRM-data. De assistent voert de afzonderlijke Python-aanbevelingsalgoritmen niet uit.',
      },
    ],
    architecture: {
      source: {
        title: 'MySQL / CRM-data',
        description:
          'Bedrijven, contactpersonen, interesses en bedrijfscategorieën met koppeltabellen.',
      },
      branches: [
        {
          title: 'Interactieve webapplicatie',
          steps: [
            {
              title: 'Spring Boot REST API',
              description:
                'Controller → Service → Repository → Database, met Spring Data JPA en Hibernate.',
            },
            {
              title: 'React & Chart.js',
              description: 'Dashboard voor CRM-statistieken, klantgroepen en verdelingen.',
            },
            {
              title: 'AI Sales Assistant',
              description:
                'Vragen via React → OpenAI function calling → REST API → CRM-data → LLM-antwoord.',
            },
          ],
        },
        {
          title: 'Afzonderlijke Python-analyse',
          steps: [
            {
              title: 'SQL & pandas',
              description:
                'Data ophalen, combineren, transformeren en omzetten naar gewogen kenmerken.',
            },
            {
              title: 'Drie aanbevelingsmethoden',
              description:
                'Content-based, collaborative en hybrid filtering op profielen en relatiepatronen.',
            },
            {
              title: 'Rankings & visualisaties',
              description:
                'Aanbevolen bedrijven met scores, pandas-tabellen en Matplotlib-heatmaps.',
            },
          ],
        },
      ],
      caption:
        'Beide onderdelen gebruiken dezelfde CRM-database. De Python-prototypes vormen een aparte analyseroute; er is geen directe integratie met het dashboard of de Sales Assistant.',
    },
    techStack: [
      {
        title: 'Machine Learning & analyse',
        technologies: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'SciPy', 'Matplotlib'],
      },
      {
        title: 'Dataverwerking',
        technologies: ['MySQL', 'SQL', 'MySQL Connector', 'Relationele datamodellering'],
      },
      {
        title: 'Frontend',
        technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Chart.js'],
      },
      {
        title: 'Backend',
        technologies: [
          'Java 21',
          'Spring Boot',
          'Spring Data JPA',
          'Hibernate',
          'Maven',
          'REST APIs',
        ],
      },
      {
        title: 'Generatieve AI',
        technologies: [
          'OpenAI API',
          'LLM',
          'Function Calling / Tool Calling',
          'Conversatiecontext',
        ],
      },
    ],
    takeaway:
      'Het project leverde een full-stack applicatiestructuur voor CRM-analytics, een dashboard, een AI Sales Assistant en drie afzonderlijke aanbevelingsprototypes op. Met pandas-tabellen en Matplotlib-heatmaps kunnen de rankings en similarityscores van de methoden worden onderzocht. De belangrijkste technische leerervaring was relationele bedrijfsdata omzetten in bruikbare analytische representaties: van koppeltabellen en gewichten naar vectoren, sparse matrices en gerangschikte bedrijfsmatches. Er zijn geen gemeten modelprestaties of bedrijfsresultaten vastgesteld.',
  },
  endeavourProject,
  {
    slug: 'folio',
    images: folioImages,
    organization: 'Persoonlijk project',
    cardLabel: 'Persoonlijk project · Agentic AI · Full-stack development',
    title: 'Folio',
    cardTitle: 'Documenten doorzoeken met AI',
    cardLinks: [
      { section: 'workflow', title: 'RAG', detail: 'Antwoorden met bron en paginanummer' },
      {
        section: 'agents',
        title: 'AI-agents',
        detail: 'Tool calling voor vier gespecialiseerde taken',
      },
      {
        section: 'evaluation',
        title: 'Tests en betrouwbaarheid',
        detail: 'Controles in de backend en frontend',
      },
    ],
    projectType: 'Eigen project',
    context: 'Persoonlijk full-stack AI-project',
    description:
      'Met Folio kun je vragen stellen over een pdf en de bron direct terugvinden. Vier AI-agents vergelijken documenten en helpen bij retouren, facturen en klantvragen met fictieve bedrijfsgegevens.',
    tags: [
      'Python',
      'RAG',
      'LLM',
      'AI-agents',
      'Tool calling',
      'React',
      'TypeScript',
      'Lokale embeddings',
      'FAISS',
      'BM25',
      'Google Gemini',
    ],
    previewTags: ['Python', 'RAG', 'LLM', 'AI-agents', 'Tool calling', 'React'],
    focusAreas: ['ai', 'software'],
    topics: ['RAG', 'AI-agents & tool calling', 'Full-stack development'],
    overviewTitle: 'Documenten doorzoeken, vergelijken en beoordelen.',
    overview:
      'Folio is een zelfstandig ontwikkeld Agentic AI & Document Intelligence Platform. Gebruikers kunnen vragen stellen over documenten, voorwaarden vergelijken en fictieve retourverzoeken, facturen en klantvragen onderzoeken. Ik ontwikkelde de React/TypeScript-interface en de Python-backend, met gedeelde diensten voor documentverwerking, retrieval en bronvalidatie. Document Chat gebruikt een vaste RAG-route; de vier gespecialiseerde agents laten het taalmodel kiezen welke toegestane tools nodig zijn. Bronnen, toolresultaten en menselijke review maken de uitkomsten controleerbaar.',
    features: [
      'Document Chat: vragen stellen over een PDF, met tekstcitaten en paginalinks. Bij onvoldoende context volgt een melding.',
      'Agentbibliotheek: documentvergelijking, retourbeoordeling, factuurverwerking en klantenservice, gegroepeerd per toepassingsgebied.',
      'Inzicht in de uitvoering: conclusies bovenaan, met uitklapbare bronnen, toolstatussen en factuurcontroles.',
      'Menselijke review: conceptantwoorden bewerken, resultaten lokaal als beoordeeld markeren en factuurresultaten exporteren naar JSON.',
      'Documentbeheer: uploads valideren en resultaten aan de juiste documentversie koppelen. Late responses van vervangen documenten worden genegeerd.',
    ],
    workflow: {
      steps: [
        {
          title: 'PDF-upload',
          description: 'Een PDF kiezen of slepen, met validatie vóór de verwerking start.',
        },
        {
          title: 'Tekst per pagina',
          description:
            'PyMuPDF extraheert tekst per pagina, met behoud van de oorspronkelijke paginanummers.',
        },
        {
          title: 'Chunking',
          description:
            'De tekst wordt verdeeld in chunks van standaard 1.200 tekens met 200 tekens overlap, binnen de paginagrenzen.',
        },
        {
          title: 'Lokale embeddings',
          description:
            'Het E5-model draait lokaal op de CPU, met passage: voor documenttekst en query: voor zoekvragen.',
        },
        {
          title: 'FAISS vector search',
          description:
            'FAISS IndexFlatIP zoekt met genormaliseerde vectoren de fragmenten die bij de vraag passen.',
        },
        {
          title: 'Hybride contextselectie',
          description:
            'Document Chat combineert FAISS en BM25 via Reciprocal Rank Fusion, met naburige chunks en een begrensd contextbudget.',
        },
        {
          title: 'LLM-antwoord',
          description:
            'De vraag en geselecteerde context gaan naar de LLM. De Gemini-adapter vraagt gestructureerde output volgens een Pydantic-schema.',
        },
        {
          title: 'Antwoord met bronnen',
          description:
            'Alleen opgehaalde chunk-ID’s worden geaccepteerd en gekoppeld aan de oorspronkelijke tekst en PDF-pagina’s.',
        },
      ],
      caption:
        'De RAG-pipeline is expliciet in Python geïmplementeerd, zonder LangChain of LlamaIndex. Embeddings en vector search draaien lokaal; geselecteerde context wordt voor antwoordgeneratie naar de LLM-API verstuurd. De hybride contextselectie hoort bij Document Chat; agentsearch gebruikt de gedeelde vectorzoekfunctie.',
    },
    agents: [
      {
        title: 'Documentvergelijking',
        description:
          'Vergelijkt twee PDF-versies op gewijzigde, toegevoegde, verwijderde en ongewijzigde voorwaarden. Bevindingen verwijzen naar beide documenten; ontbrekend bewijs leidt tot onzekerheid, niet automatisch tot een wijzigingslabel.',
      },
      {
        title: 'Retourbeoordeling',
        description:
          'Combineert beleidsbronnen, fictieve bestelgegevens en datumberekeningen voor een conceptadvies over een retourverzoek. De agent kiest welke tools nodig zijn en neemt geen terugbetalingsbesluit.',
      },
      {
        title: 'Factuurverwerking',
        description:
          'Extraheert fictieve testfacturen met onderbouwende tekstcitaten. Python controleert bedragen met Decimal en vergelijkt fictieve inkooporders. Resultaten ondersteunen lokale review en JSON-export, zonder financiële goedkeuring of betaling.',
      },
      {
        title: 'Klantenservice',
        description:
          'Onderzoekt een fictieve klantvraag met beleidsbronnen, order- en productgegevens en supportrichtlijnen. Geeft voorstellen voor categorie, prioriteit en escalatie, plus een bewerkbaar conceptantwoord dat pas na menselijke review kan worden gekopieerd.',
      },
    ],
    agentWorkflow: {
      steps: [
        {
          title: 'Opdracht & tools',
          description:
            'Elke agent krijgt een gerichte opdracht en een eigen afgebakende set tools.',
        },
        {
          title: 'Model kiest de stap',
          description:
            'De LLM vraagt een tool aan of levert een eindantwoord; niet iedere opdracht gebruikt dezelfde tools.',
        },
        {
          title: 'Python controleert',
          description:
            'De backend controleert de allowlist, argumenten, documentrevisie, het toolbudget en de deadline.',
        },
        {
          title: 'Toolresultaat terug naar het model',
          description:
            'Python voert de tool uit, registreert de status en geeft het resultaat als onbetrouwbare data terug voor de volgende modelstap.',
        },
        {
          title: 'Concept met bronnen',
          description:
            'De backend valideert output en bronverwijzingen. De gebruiker bekijkt onzekerheden en beoordeelt het concept.',
        },
      ],
      caption:
        'De model-, controle- en toolstappen herhalen zich tot een eindantwoord of uitvoeringslimiet. De agents draaien afzonderlijk; er is geen multi-agentorkestratie. Tools wijzigen geen bestellingen, versturen geen berichten en voeren geen betalingen uit.',
    },
    contributions: [
      {
        title: 'Full-stack platform en gedeelde diensten',
        description:
          'Ik ontwikkelde de React/TypeScript-interface en FastAPI-backend met Pydantic-contracten. Documentverwerking, embeddings, retrieval en LLM-integratie zijn aparte modules die de werkinterfaces delen. Model- en embeddingadapters zijn via interfaces gekoppeld aan de services.',
      },
      {
        title: 'RAG met herleidbare bronnen',
        description:
          'De documentpipeline combineert PDF-extractie, paginagebonden chunking, lokale E5-embeddings en FAISS-retrieval. Voor Document Chat implementeerde ik hybride contextselectie met BM25 en Reciprocal Rank Fusion. De backend accepteert alleen opgehaalde bron-ID’s en koppelt die aan de oorspronkelijke tekst en paginanummers.',
      },
      {
        title: 'Modelgestuurde tools met uitvoeringsgrenzen',
        description:
          'Ik bouwde een gedeelde Python-loop voor de vier gespecialiseerde agents. De LLM selecteert tools; Python valideert de argumenten en voert toegestane aanroepen uit. Elke agent heeft een eigen allowlist, documentafbakening, toolbudget en deadline. Toolresultaten komen met een uitvoeringsstatus terug bij het model.',
      },
      {
        title: 'Python-controles en menselijke review',
        description:
          'Factuurvelden worden onderbouwd met letterlijke tekstcitaten; onvoldoende onderbouwde waarden blijven null. Python Decimal controleert bedragen en vergelijkt fictieve inkooporders, zonder herschreven modelbedragen te accepteren. In de interface blijven bronnen en afwijkingen zichtbaar en kunnen gebruikers concepten bewerken en lokaal beoordelen.',
      },
    ],
    techStack: [
      { title: 'Frontend', technologies: ['React', 'TypeScript', 'Vite', 'Eigen CSS'] },
      { title: 'Backend', technologies: ['Python', 'FastAPI', 'Pydantic', 'pydantic-settings'] },
      { title: 'PDF-verwerking', technologies: ['PyMuPDF', 'Eigen chunkingfunctie'] },
      {
        title: 'Embeddings & retrieval',
        technologies: [
          'sentence-transformers',
          'intfloat/multilingual-e5-small',
          'FAISS IndexFlatIP',
          'BM25',
          'Reciprocal Rank Fusion',
        ],
      },
      {
        title: 'LLM & agents',
        technologies: [
          'Google Gemini',
          'google-genai Python-SDK',
          'Function calling',
          'Gestructureerde output',
        ],
      },
      { title: 'Deterministische tools', technologies: ['Decimal', 'datetime'] },
      {
        title: 'Tests',
        technologies: ['pytest', 'HTTP-mocks', 'Vitest', 'React Testing Library', 'jsdom'],
      },
    ],
    testing: {
      summary:
        'Bij de projectcontrole van 28 oktober 2026 zijn 284 backendtests en 83 frontendtests geslaagd, samen met de frontend-productiebuild. De tests dekken onder meer documentverwerking, hybride retrieval, bronvalidatie, toolkeuzes, uitvoeringslimieten, factuurcontroles en reviewinteracties.',
      note: 'Externe LLM-aanroepen en modelinferentie worden gemockt; een deel van de tests gebruikt echte FAISS-indexen en de echte SDK met gemockt HTTP-verkeer. Bij deze controle zijn geen live LLM-requests uitgevoerd. Deze resultaten tonen geen gemeten antwoordkwaliteit of volledige bescherming tegen promptinjectie aan.',
    },
    considerations: [
      {
        title: 'Retrieval en agentresultaten evalueren',
        description:
          'Ik wil een vaste evaluatieset opbouwen voor retrieval, antwoorden en agentresultaten. Bronvalidatie controleert herkomst, maar garandeert geen inhoudelijke juistheid of volledige documentvergelijking. Voor kwaliteit, latentie en kosten staan hier geen gemeten resultaten.',
      },
      {
        title: 'Meer PDF-inhoud verwerken',
        description:
          'Folio verwerkt PDF’s met een tekstlaag, zonder OCR. Complexe opmaak en tabellen kunnen structuur verliezen. OCR, chunking op zinnen of tokens en reranking zijn mogelijke vervolgstappen.',
      },
      {
        title: 'Documentisolatie en duurzame opslag',
        description:
          'Document Chat en de bedrijfsagents delen één actieve PDF per backendproces; vergelijking gebruikt een onafhankelijk documentpaar. Er zijn geen accounts, gebruikersisolatie of permanente opslag. Documenten per gebruiker scheiden en menselijke correcties duurzaam bewaren zijn vervolgstappen.',
      },
    ],
    takeaway:
      'Folio combineert full-stack development, documentretrieval en agentic AI in één zelfstandig project. De engineering zit in de samenhang tussen de gebruikersinterface, API-contracten, modelgestuurde toolkeuze en deterministische controles. Bronverwijzingen, uitvoeringsgrenzen en menselijke review zijn onderdeel van het ontwerp. De bedrijfsprocessen gebruiken fictieve gegevens en hebben geen koppeling met echte bestellingen, betalingen of tickets.',
  },
]

export const experience = [
  {
    company: 'Siemens',
    project: 'siemens',
    role: 'AI Engineer',
    type: 'Afstudeerstage',
    date: '2026',
    description:
      'Ik bracht het offerteproces in kaart, vergeleek taalmodellen en testte mijn prototype met representatieve klantaanvragen.',
  },
  {
    company: 'Endeavour',
    project: 'loods5',
    role: 'Software Developer',
    type: 'Stage',
    date: '2024–2025',
    description:
      'In het team achter de Loods 5-webshop werkte ik aan de React-frontend, de API en de koppeling met het CMS.',
  },
]

export const education = {
  institution: 'Hogeschool van Amsterdam',
  degree: 'HBO-ICT: Software Engineering',
  period: '2020–2026',
  minor: 'Data Driven Business – AI Engineering',
  minorPeriod: '2025–2026',
}

export const skillGroups = [
  {
    area: 'software',
    title: 'Software Engineering',
    description:
      'Ik haal plezier uit het vertalen van complexe vraagstukken naar praktische softwareoplossingen. Daarbij besteed ik aandacht aan een doordachte architectuur, onderhoudbare code en gebruiksvriendelijkheid.',
    skills: [
      'Software ontwerpen en bouwen op basis van gebruikersbehoeften',
      'Gebruiksvriendelijke interfaces bouwen voor mobiel en desktop',
      'Databases ontwerpen en verbanden tussen gegevens vastleggen',
      'Het testen en uitrollen van software automatiseren',
    ],
    tools: [
      { name: 'Java', icon: 'java' },
      { name: 'Spring Boot', icon: 'springboot' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'React', icon: 'react' },
      { name: 'HTML', icon: 'html5' },
      { name: 'CSS', icon: 'css3' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
    ],
  },
  {
    area: 'ai',
    title: 'AI Engineering',
    description:
      'Ik ontwikkel graag AI toepassingen die processen automatiseren en complexe problemen helpen oplossen. Daarbij ben ik geïnteresseerd in zowel de mogelijkheden als de grenzen van AI.',
    skills: [
      'LLM’s en prompt engineering inzetten om taken sneller uit te voeren',
      'AI-agents bouwen om bedrijfsprocessen te automatiseren',
      'AI integreren in bestaande applicaties en systemen',
      'De kwaliteit en betrouwbaarheid van AI-uitkomsten beoordelen',
    ],
    tools: [
      { name: 'Python', icon: 'python' },
      { name: 'OpenAI', icon: 'openai' },
      { name: 'Gemini', icon: 'gemini-color' },
      { name: 'Claude', icon: 'claude-color' },
      { name: 'Copilot Studio', icon: 'copilot-studio' },
      { name: 'LangChain', icon: 'langchain-color' },
      { name: 'pandas', icon: 'pandas' },
      { name: 'scikit-learn', icon: 'scikitlearn' },
    ],
  },
] as const

export const about = [
  'Ik ben Kaan, afgestudeerd in HBO-ICT aan de Hogeschool van Amsterdam. Ik begon met softwareontwikkeling omdat ik het leuk vond om problemen op te lossen door zelf applicaties te bouwen. Tijdens mijn minor Data Driven Business maakte ik kennis met AI Engineering. Daar ontdekte ik hoe je AI-modellen kunt integreren in software en hoe interessant ik die combinatie vind.',
  'Als iets me nieuwsgierig maakt, wil ik graag begrijpen hoe het werkt. Ik leer het liefst door zelf aan de slag te gaan en verschillende ideeën uit te proberen. Het meeste plezier haal ik uit het moment waarop een idee dat ik eerst alleen in mijn hoofd had, echt begint te werken.',
  'Nu ik ben afgestudeerd, wil ik me verder ontwikkelen in software engineering en AI. Ik zoek een team waarin ik van ervaren collega’s kan leren en steeds meer verantwoordelijkheid kan nemen voor de software die we samen bouwen.',
]
