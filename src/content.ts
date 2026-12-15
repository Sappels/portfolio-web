// All site text lives here, Swedish first. Each language has the same shape,
// so the language toggle can swap the whole site at once.

export type Lang = 'sv' | 'en'

export type Project = {
  name: string
  year?: string
  role: string
  description: string
  stack: string[]
  link?: { label: string; href: string }
  /** Screenshot of the landing page, in public/projects/ (made by scripts/screenshots.py) */
  image?: string
}

export type SideProject = {
  name: string
  description: string
  stack: string[]
}

export type Job = {
  years: string
  org: string
  title: string
  note?: string
  points: { lead?: string; text: string }[]
}

export type Content = {
  meta: { title: string; description: string }
  nav: { home: string; projects: string; experience: string; about: string; contact: string }
  ui: {
    skip: string
    themeToLight: string
    themeToDark: string
    langLabel: string
    menu: string
    role: string
    stack: string
    visit: string
    allProjects: string
    downloadCv: string
    cvOther: string
  }
  home: {
    location: string
    status: string
    title: string
    intro: string
    primaryCta: string
    pillarsHeading: string
    pillars: { title: string; text: string }[]
    featuredHeading: string
    contactNudge: string
    contactCta: string
  }
  projects: {
    title: string
    intro: string
    main: Project[]
    privateNote: string
    sideTitle: string
    sideIntro: string
    side: SideProject[]
    sideNote: string
    gamesHeading: string
    gamesIntro: string
    games: { lead: string; text: string }[]
    jams: { lead: string; items: string[] }
    gamesLink: string
  }
  experience: {
    title: string
    intro: string
    workHeading: string
    jobs: Job[]
    educationHeading: string
    education: Job[]
    skillsHeading: string
    skills: { group: string; items: string }[]
  }
  about: {
    title: string
    paragraphs: string[]
    facts: { label: string; value: string }[]
  }
  contact: {
    title: string
    text: string
    linksHeading: string
  }
  footer: string
  /** The IT-focused version of the site (opened with ?it). Only these parts change. */
  it: {
    meta: { title: string; description: string }
    home: { title: string; intro: string; primaryCta: string; contactNudge: string }
    seeking: string
  }
  /** Quiet links between the two versions: start page and footer. */
  switcher: {
    toIt: { lead: string; link: string }
    toFrontend: { lead: string; link: string }
  }
}

const links = {
  github: 'https://github.com/sappels',
  linkedin: 'https://www.linkedin.com/in/viktor-andersson-33935b104/',
  itch: 'https://sappels.itch.io/',
  fireflies: 'https://fireflies.market/',
  baskets: 'https://baskets-web.vercel.app/explore.html',
  hardwater: 'https://hardwaterreport.com/',
}
const shots = {
  hardwater: 'projects/hardwaterreport.webp',
  fireflies: 'projects/fireflies.webp',
  baskets: 'projects/baskets.webp',
}
/** Job-hunting address. */
export const email = 'viktorandersson.jobb@gmail.com'
export const externalLinks = [
  { label: 'LinkedIn', href: links.linkedin },
  { label: 'GitHub', href: links.github },
  { label: 'itch.io', href: links.itch },
]
export const itchUrl = links.itch

const fireflyStack = ['React', 'JavaScript', 'Vite', 'Wagmi', 'Viem', 'RainbowKit', 'React Query', 'Vercel', 'Neon PostgreSQL', 'Solidity']
const basketsStack = ['HTML', 'CSS', 'JavaScript', 'Vercel']
const hardwaterStack = ['Python', 'Jinja2', 'Pillow', 'Cloudflare Pages']
const sideStacks = {
  scrapstack: ['TypeScript', 'Canvas 2D', 'Web Audio API', 'Vite', 'Vitest'],
  mineinc: ['JavaScript', 'Canvas 2D', 'Web Audio API', 'Vite', 'Playwright'],
  sparkshift: ['TypeScript', 'Phaser 3', 'Vite', 'Vitest', 'Playwright'],
  shapekeeper: ['TypeScript', 'Canvas 2D', 'Vite'],
}
const jamItemsSv = [
  'Hungover in Camp Hillberry (solo, Spooky Game Jam 2024)',
  'Clod the Pizza Eating Clown (Global Game Jam 2024)',
  'A Light Climb (IDX/GDT March Game Jam 2023)',
  'Quick & Dirty On Duty (Castle Jam 2023)',
  'Mordiska Mickes Minnespalats (VR, Tidernas Göteborg 2023)',
  'Signal 27 (International Educational Game Jam 2022)',
]

export const content: Record<Lang, Content> = {
  sv: {
    meta: {
      title: 'Viktor Andersson – Frontendutvecklare i Göteborg',
      description: 'Frontendutvecklare med IT-bakgrund sedan 2015. Jag bygger webbtjänster från idé till lansering.',
    },
    nav: { home: 'Hem', projects: 'Projekt', experience: 'Erfarenhet', about: 'Om mig', contact: 'Kontakt' },
    ui: {
      skip: 'Hoppa till innehållet',
      themeToLight: 'Byt till ljust läge',
      themeToDark: 'Byt till mörkt läge',
      langLabel: 'Språk',
      menu: 'Meny',
      role: 'Roll',
      stack: 'Byggt med',
      visit: 'Besök',
      allProjects: 'Alla projekt',
      downloadCv: 'Ladda ner CV (PDF)',
      cvOther: 'CV in English (PDF)',
    },
    home: {
      location: 'Göteborg',
      status: 'Tillgänglig direkt',
      title: 'Frontendutvecklare\nmed IT i ryggen\nsedan 2015',
      intro:
        'Jag heter Viktor och bygger webbtjänster från idé till lansering. Innan jag började utveckla jobbade jag i många år med IT-support och drift, bland annat på Chalmers, Volvo, SKF och Göteborgs Stad. Därför vet jag hur det ser ut när ett system väl är i drift och möter riktiga användare.',
      primaryCta: 'Se mina projekt',
      pillarsHeading: 'Det här tar jag med mig',
      pillars: [
        {
          title: 'Jag bygger',
          text: 'Webbappar och gränssnitt i React, TypeScript och JavaScript. Jag jobbar med Claude och Codex varje dag, men det är jag som fattar besluten och står för koden.',
        },
        {
          title: 'Jag vet hur det funkar i verkligheten',
          text: 'Konton, behörigheter, licenser och användare som behöver hjälp nu, inte i morgon. Åren inom support och drift har lärt mig att bygga saker som håller.',
        },
        {
          title: 'Jag får teknik och människor att förstå varandra',
          text: 'Som community manager har jag varit länken mellan utvecklare, produktteam och investerare. Jag förklarar gärna tekniken så att alla hänger med.',
        },
      ],
      featuredHeading: 'Utvalda projekt',
      contactNudge: 'Söker ni en utvecklare som förstår både användarna och systemen?',
      contactCta: 'Hör av dig',
    },
    projects: {
      title: 'Projekt',
      intro: 'Webbprojekt jag byggt för kunder, med partners och på egen hand.',
      main: [
        {
          name: 'Hard Water Report',
          year: '2026',
          role: 'Byggd på egen hand – idé, datapipeline, design och frontend',
          description:
            'En datasajt som visar hur hårt vattnet är i över 500 countyn och 120 städer i USA, och vad man kan göra åt det. I dag täcker den 8 delstater, och målet är att nå alla 50 under det kommande året. Jag byggde en pipeline i Python som gör om över 110 000 offentliga brunnsprover från federala och delstatliga databaser till fler än 650 genererade sidor, var och en med egna kartor och diagram. Varje siffra går att spåra till sin källa, och där datan inte räcker säger sajten det i stället för att gissa.',
          stack: hardwaterStack,
          link: { label: 'hardwaterreport.com', href: links.hardwater },
          image: shots.hardwater,
        },
        {
          name: 'FireFlies',
          role: 'Frontend, visuell design och produktdesign',
          description:
            'En marknadsplats där man köper och säljer veNFT:er, alltså låsta governance-positioner som ger rösträtt i olika kryptoprotokoll. Jag byggde den som sidoprojekt tillsammans med en affärspartner, och den är lanserad. Jag tog hand om frontend och design och formade hur produkten skulle fungera, medan min partner byggde backend och smarta kontrakt.',
          stack: fireflyStack,
          link: { label: 'fireflies.market', href: links.fireflies },
          image: shots.fireflies,
        },
        {
          name: 'Baskets',
          role: 'Frontendutvecklare (frilans)',
          description:
            'Frontend till en investeringsplattform på blockkedjan, där användare kan utforska, filtrera och jämföra korgar av tokeniserade tillgångar och koppla in sin plånbok. En startup handplockade mig för uppdraget i utbyte mot en ägarandel, men grundaren valde att pausa projektet innan lansering. Byggd helt utan ramverk.',
          stack: basketsStack,
          link: { label: 'baskets-web.vercel.app', href: links.baskets },
          image: shots.baskets,
        },
      ],
      privateNote:
        'Mycket av det jag byggt det senaste året ligger i privata repon, för kunder och för Brila Finance. Jag visar gärna koden på en intervju.',
      sideTitle: 'Sidoprojekt 2026: webbappar byggda från grunden',
      sideIntro:
        'Även på fritiden bygger jag, oftast interaktiva webbappar i TypeScript. Jag skriver dem utan spelmotor, med egen rendering, gränssnitt som fungerar lika bra på mobilen som på datorn och automatiska tester. Att de råkar vara spel är mest en bonus – tekniken är ren frontend.',
      side: [
        {
          name: 'Scrapstack Defense',
          description: 'Ett tower defense-spel med en egen simulering som körs 60 gånger i sekunden, ljud som genereras direkt i koden och sparning i molnet.',
          stack: sideStacks.scrapstack,
        },
        {
          name: 'MineInc',
          description: 'Ett automationsspel om gruvdrift, med logistik, uppgraderingar och intäkter som tickar på även när man inte spelar. Bygger på en egen arkitektur.',
          stack: sideStacks.mineinc,
        },
        {
          name: 'Sparkshift',
          description: 'Ett pusselspel med 30 banor, dagliga utmaningar och uppgraderingar som sparas mellan omgångarna.',
          stack: sideStacks.sparkshift,
        },
        {
          name: 'Shape Keeper',
          description: 'Ett idle-spel anpassat för mobilen, med egen Canvas-renderare och uppgraderingar mellan rundorna.',
          stack: sideStacks.shapekeeper,
        },
      ],
      sideNote: 'Tre av dem är kopplade till CrazyGames SDK för händelser och molnsparning, med lokal lagring som reserv.',
      gamesHeading: 'Spelprojekt',
      gamesIntro: 'Både under och efter utbildningen på Yrgo, i team och på egen hand.',
      games: [
        { lead: 'Ratribution', text: 'Projektledare och programmerare i ett studentprojekt på sju veckor, Yrgo' },
        { lead: 'Velocimom', text: 'Programmerare i ett studentprojekt på sju veckor, Yrgo' },
        { lead: 'Bean Boi', text: 'Soloprojekt som blev mitt examensarbete. Byggde även en fullt fungerande Android-version.' },
      ],
      jams: { lead: 'Game jams', items: jamItemsSv },
      gamesLink: 'Spelen finns på itch.io',
    },
    experience: {
      title: 'Erfarenhet',
      intro: 'Från support och drift till att bygga själv – nyast först.',
      workHeading: 'Arbetslivserfarenhet',
      jobs: [
        {
          years: '2025–pågående',
          org: 'Brila Finance (tidigare TrueFi DAO)',
          title: 'Community Manager och Social Media Manager',
          note: 'Deltid, på distans',
          points: [
            { text: 'Länken mellan teamet – utvecklare, produkt och strategi – och communityn och investerarna' },
            { text: 'Marknadsföring och sociala medier' },
            { text: 'Har byggt webbplatser, verktyg och egna projekt vid sidan av' },
          ],
        },
        {
          years: '2024',
          org: 'Game Dev GBG',
          title: 'Styrelseledamot, med från starten',
          points: [
            { text: 'Var en av grundarna när den ideella föreningen bildades i januari 2024 för att stötta spelutvecklarscenen i Göteborg. Hade hjälpt till med evenemangen sedan 2022.' },
            { text: 'Arrangerade game jams och evenemang, utvecklade egna spel och fördjupade mig i AI' },
          ],
        },
        {
          years: '2023–2024',
          org: 'Infracom Managed Services',
          title: 'IT-specialist',
          points: [
            { text: 'Drift och support av IT-miljön för bolagets omkring 3 000 kunder – från stora företag till advokatbyråer och små butiker' },
            { text: 'Satte upp systemen, höll dem igång och löste problemen när något gick sönder' },
          ],
        },
        {
          years: '2022–2023',
          org: 'RISE Research Institutes of Sweden',
          title: 'Gästforskare (praktik inom FoU)',
          points: [
            { text: 'Programmerade tillsammans med min handledare en prototyp till ett verktyg som låter användare skapa berättelser i VR utan att behöva koda (Unity, OpenVR, Parse)' },
          ],
        },
        {
          years: '2020–2023',
          org: 'Nexer Infrastructure',
          title: 'IT-konsult',
          note: 'Tjänstledig för studier 2021–2023',
          points: [
            { lead: 'Soltak AB (2023)', text: 'Ansvarade för IT:n på en kommuns skolor, från lågstadiet upp till gymnasiet' },
            { lead: 'Göteborgs Stad', text: 'Andra linjens support för stadens över 40 000 medarbetare – användarkonton, Active Directory, system och licenser' },
            { lead: 'Västra Götalandsregionen', text: 'Första linjens support för regionens omkring 50 000 medarbetare, inom samma områden' },
          ],
        },
        {
          years: '2020',
          org: 'Modis',
          title: 'IT-konsult på Volvo AB',
          points: [{ text: 'Första linjens support för koncernens omkring 50 000 tjänstemän världen över – användarkonton, programvaruproblem och felsökning i Windows' }],
        },
        {
          years: '2017–2019',
          org: 'Experis',
          title: 'IT-konsult på SKF',
          points: [{ text: 'Ansvarade för IT-avdelningens lager på SKF:s huvudkontor i Göteborg, med inventering och inköp av hårdvara' }],
        },
        {
          years: '2017–2019',
          org: 'Egna projekt',
          title: 'Webbutveckling på fritiden',
          points: [{ text: 'Byggde webbplatser i WordPress vid sidan av jobbet' }],
        },
        {
          years: '2015–2017',
          org: 'Chalmers tekniska högskola',
          title: 'Systemadministratör',
          points: [
            { text: 'Började som praktikant och fortsatte sedan via sommarjobb och anställning' },
            { text: 'Installerade och underhöll hårdvara och gav support på plats till forskare och lärare, på ett universitet med omkring 3 000 anställda' },
          ],
        },
      ],
      educationHeading: 'Utbildning',
      education: [
        {
          years: '2021–2023',
          org: 'Yrgo, Göteborg',
          title: 'Game Creator Programmer, yrkeshögskoleexamen',
          note: 'Två år, varav sex månaders praktik',
          points: [
            { text: 'Studentrepresentant i programmets ledningsgrupp, där representanter från spelbranschen ser till att utbildningen motsvarar branschens behov' },
            { text: 'Lyfte i ledningsgruppen att vi studenter saknade möten med branschen, och arrangerade sedan själv GBG Game Day 2022 – runt 50 deltagare, där studenter träffade små och stora spelstudior från Göteborg' },
            { text: 'Har sedan dess arrangerat Global Game Jam 2023, Science Jam 2023 och Tidsvåg 2023 (gästarrangör)' },
          ],
        },
        {
          years: '2016',
          org: 'Thoren Innovation School, Göteborg',
          title: 'Gymnasieexamen, El- och energiprogrammet, inriktning dator- och kommunikationsteknik',
          points: [],
        },
      ],
      skillsHeading: 'Kompetenser',
      skills: [
        { group: 'Frontend', items: 'TypeScript, JavaScript, React, HTML, CSS, Vite, Canvas 2D, Phaser' },
        { group: 'Data och backend', items: 'Python, Jinja2, Pillow, datapipelines, statiska sajtgeneratorer' },
        { group: 'Test och verktyg', items: 'Vitest, Playwright, Git, GitHub, Vercel, Cloudflare Pages' },
        { group: 'Web3', items: 'Wagmi, Viem, RainbowKit, plånboksintegration' },
        { group: 'AI', items: 'Claude, ChatGPT/Codex, Copilot, Gemini – dagligen, från idé till kod' },
        { group: 'IT och drift', items: 'Active Directory, Entra ID (Azure AD), Intune, administration av Microsoft 365, ServiceNow, fjärrsupport via Remote Desktop, användar- och licenshantering, första och andra linjens support, hårdvara, systemuppsättning' },
        { group: 'Övrigt', items: 'WordPress, C#, Unity' },
        { group: 'Kommunikation', items: 'Community management, sociala medier, marknadsföring, evenemang' },
        { group: 'Språk', items: 'Svenska (modersmål), engelska (flytande)' },
      ],
    },
    about: {
      title: 'Om mig',
      paragraphs: [
        'Jag kom in i IT-branschen tidigt. Redan 2015, medan jag fortfarande gick på gymnasiet, började jag som praktikant på Chalmers. Sedan blev det flera år som IT-konsult hos bland andra Volvo, SKF, Göteborgs Stad och Västra Götalandsregionen, och senare som IT-specialist på Infracom. Redan 2017–2019 byggde jag dessutom webbplatser i WordPress på fritiden – mitt första steg mot att utveckla själv.',
        '2021 ville jag göra utveckling till mitt yrke, så jag sökte mig till Yrgo och pluggade programmering. Under utbildningen satt jag som studentrepresentant i programmets ledningsgrupp, tillsammans med folk från spelbranschen. När jag lyfte att vi studenter saknade kontakt med branschen slutade det med att jag själv arrangerade GBG Game Day, där runt 50 studenter och representanter från Göteborgs spelstudior möttes – det första av flera evenemang jag drivit sedan dess. Jag ledde också ett spelprojekt och gjorde min praktik som gästforskare på RISE. Sedan dess har jag byggt bland annat en marknadsplats för Web3, frontend till en investeringsplattform och flera webbappar från grunden i TypeScript.',
        'AI är en självklar del av hur jag jobbar, ungefär som när en snickare tar skruvdragaren i stället för handverktygen. Men det är fortfarande jag som bestämmer vad som ska byggas och jag som ansvarar för resultatet.',
        'Teknik är inte bara mitt jobb utan också det jag helst håller på med på fritiden. Jag bygger egna webbappar, testar nya AI-verktyg och har arrangerat game jams för Göteborgs spelutvecklare. Samtidigt behöver jag naturen för att ladda om. Under 2024 och 2025 bodde jag i husbil och vandrade runt i Sverige, med datorn alltid med mig, och under 2026 har jag jobbat på distans från Vietnam. Nu är jag tillbaka i Göteborg och letar efter nästa team att bli en del av.',
      ],
      facts: [
        { label: 'Bor i', value: 'Göteborg' },
        { label: 'Söker', value: 'Frontend- eller IT-roll' },
        { label: 'Tillgänglig', value: 'Direkt' },
        { label: 'Språk', value: 'Svenska, engelska' },
      ],
    },
    contact: {
      title: 'Kontakt',
      text: 'Jag söker nytt jobb i Göteborg, inom frontend eller IT. Skicka ett mejl så hör jag av mig inom ett dygn.',
      linksHeading: 'Hitta mig här',
    },
    footer: 'Designad och byggd av Viktor Andersson i Göteborg. Källkoden finns på GitHub.',
    it: {
      meta: {
        title: 'Viktor Andersson – IT-specialist i Göteborg',
        description: 'IT-specialist med erfarenhet av support och drift sedan 2015, och utbildad utvecklare.',
      },
      home: {
        title: 'IT-specialist sedan 2015\nmed utvecklarbakgrund',
        intro:
          'Jag heter Viktor och har erfarenhet av IT-support och drift sedan 2015, bland annat på Chalmers, Volvo, SKF, Göteborgs Stad och Västra Götalandsregionen. Jag har hanterat konton, behörigheter och licenser i Active Directory, Entra ID, Intune och Microsoft 365, och haft huvudansvaret för IT:n på en kommuns skolor. Dessutom är jag utbildad utvecklare, så jag förstår hur systemen hänger ihop.',
        primaryCta: 'Se min erfarenhet',
        contactNudge: 'Söker ni någon som håller IT:n igång och förstår både användarna och systemen?',
      },
      seeking: 'IT- eller frontendroll',
    },
    switcher: {
      toIt: { lead: 'Söker ni en IT-specialist?', link: 'Se min IT-profil' },
      toFrontend: { lead: 'Mer intresserade av utveckling?', link: 'Se min profil som frontendutvecklare' },
    },
  },

  en: {
    meta: {
      title: 'Viktor Andersson – Frontend developer in Gothenburg',
      description: 'Frontend developer with IT experience since 2015. I build web services from idea to launch.',
    },
    nav: { home: 'Home', projects: 'Projects', experience: 'Experience', about: 'About', contact: 'Contact' },
    ui: {
      skip: 'Skip to content',
      themeToLight: 'Switch to light mode',
      themeToDark: 'Switch to dark mode',
      langLabel: 'Language',
      menu: 'Menu',
      role: 'Role',
      stack: 'Built with',
      visit: 'Visit',
      allProjects: 'All projects',
      downloadCv: 'Download CV (PDF)',
      cvOther: 'CV på svenska (PDF)',
    },
    home: {
      location: 'Gothenburg',
      status: 'Available now',
      title: 'Frontend developer with\nIT experience\nsince 2015',
      intro:
        "I'm Viktor, and I build web services from idea to launch. Before I started developing, I spent years in IT support and operations at places like Chalmers, Volvo, SKF and the City of Gothenburg. So I know what a system looks like once it's live and meets real users.",
      primaryCta: 'See my projects',
      pillarsHeading: 'What I bring',
      pillars: [
        {
          title: 'I build',
          text: 'Web apps and interfaces in React, TypeScript and JavaScript. I work with Claude and Codex every day, but I make the decisions and I stand behind the code.',
        },
        {
          title: 'I know how things work in practice',
          text: 'Accounts, permissions, licenses and users who need help now, not tomorrow. My years in support and operations taught me to build things that last.',
        },
        {
          title: 'I help tech and people understand each other',
          text: "As a community manager I've been the link between developers, product teams and investors. I like explaining technology so everyone can follow.",
        },
      ],
      featuredHeading: 'Featured projects',
      contactNudge: 'Looking for a developer who understands both the users and the systems?',
      contactCta: 'Get in touch',
    },
    projects: {
      title: 'Projects',
      intro: "Web projects I've built for clients, with partners and on my own.",
      main: [
        {
          name: 'Hard Water Report',
          year: '2026',
          role: 'Built solo – idea, data pipeline, design and frontend',
          description:
            "A data site that shows how hard the water is in over 500 US counties and 120 cities, and what to do about it. It currently covers 8 states, with the goal of reaching all 50 over the coming year. I built a Python pipeline that turns more than 110,000 public well tests from federal and state databases into over 650 generated pages, each with its own maps and charts. Every number traces back to its source, and where the data isn't good enough, the site says so instead of guessing.",
          stack: hardwaterStack,
          link: { label: 'hardwaterreport.com', href: links.hardwater },
          image: shots.hardwater,
        },
        {
          name: 'FireFlies',
          role: 'Frontend, visual design and product design',
          description:
            'A marketplace for buying and selling veNFTs – locked governance positions that carry voting rights in crypto protocols. I built it as a side project with a business partner, and it has launched. I handled the frontend and design and shaped how the product works, while my partner built the backend and smart contracts.',
          stack: fireflyStack,
          link: { label: 'fireflies.market', href: links.fireflies },
          image: shots.fireflies,
        },
        {
          name: 'Baskets',
          role: 'Frontend developer (freelance)',
          description:
            'The frontend for an onchain investment platform where users browse, filter and compare baskets of tokenized assets and connect their wallet. A startup picked me for the job in exchange for equity, but the founder paused the project before launch. Built entirely without a framework.',
          stack: basketsStack,
          link: { label: 'baskets-web.vercel.app', href: links.baskets },
          image: shots.baskets,
        },
      ],
      privateNote:
        "Much of what I've built over the past year lives in private repositories, for clients and for Brila Finance. Happy to walk through the code in an interview.",
      sideTitle: 'Side projects 2026: web apps built from scratch',
      sideIntro:
        'I build in my free time too, usually interactive web apps in TypeScript. I write them without a game engine, with custom rendering, interfaces that work as well on a phone as on a desktop, and automated tests. That they happen to be games is mostly a bonus – the engineering is pure frontend.',
      side: [
        {
          name: 'Scrapstack Defense',
          description: 'A tower defense game with a custom simulation running 60 times a second, sound generated in code and cloud saves.',
          stack: sideStacks.scrapstack,
        },
        {
          name: 'MineInc',
          description: 'A mining automation game with logistics, upgrades and earnings that keep ticking while you are away. Built on a custom architecture.',
          stack: sideStacks.mineinc,
        },
        {
          name: 'Sparkshift',
          description: 'A puzzle game with 30 levels, daily challenges and upgrades that carry over between runs.',
          stack: sideStacks.sparkshift,
        },
        {
          name: 'Shape Keeper',
          description: 'A mobile-friendly idle game with a custom Canvas renderer and upgrades between runs.',
          stack: sideStacks.shapekeeper,
        },
      ],
      sideNote: 'Three of them integrate the CrazyGames SDK for events and cloud saves, with local storage as a fallback.',
      gamesHeading: 'Game projects',
      gamesIntro: 'Both during and after my studies at Yrgo, in teams and on my own.',
      games: [
        { lead: 'Ratribution', text: 'Project lead and programmer on a seven-week student project, Yrgo' },
        { lead: 'Velocimom', text: 'Programmer on a seven-week student project, Yrgo' },
        { lead: 'Bean Boi', text: 'Solo project that became my graduation project. Also built a fully working Android version.' },
      ],
      jams: {
        lead: 'Game jams',
        items: jamItemsSv,
      },
      gamesLink: 'The games are on itch.io',
    },
    experience: {
      title: 'Experience',
      intro: 'From support and operations to building things myself – newest first.',
      workHeading: 'Work experience',
      jobs: [
        {
          years: '2025–present',
          org: 'Brila Finance (formerly TrueFi DAO)',
          title: 'Community Manager & Social Media Manager',
          note: 'Part-time, remote',
          points: [
            { text: 'The link between the team – developers, product and strategy – and the community and investors' },
            { text: 'Marketing and social media' },
            { text: 'Built websites, tools and personal projects on the side' },
          ],
        },
        {
          years: '2024',
          org: 'Game Dev GBG',
          title: 'Founding Board Member',
          points: [
            { text: "One of the founders when the nonprofit was formed in January 2024 to support Gothenburg's game development scene. Had helped run its events since 2022." },
            { text: 'Hosted game jams and events, developed my own games and went deep into AI' },
          ],
        },
        {
          years: '2023–2024',
          org: 'Infracom Managed Services',
          title: 'IT Specialist',
          points: [
            { text: "Operations and support of IT environments for the company's roughly 3,000 clients – from large enterprises to law firms and small shops" },
            { text: 'Set the systems up, kept them running and fixed things when something broke' },
          ],
        },
        {
          years: '2022–2023',
          org: 'RISE Research Institutes of Sweden',
          title: 'Guest Researcher (R&D internship)',
          points: [{ text: 'Developed a prototype tool with my supervisor, letting users create stories in VR without having to code (Unity, OpenVR, Parse)' }],
        },
        {
          years: '2020–2023',
          org: 'Nexer Infrastructure',
          title: 'IT Consultant',
          note: 'On study leave 2021–2023',
          points: [
            { lead: 'Soltak AB (2023)', text: "Responsible for IT across a municipality's schools, from primary schools up to a high school" },
            { lead: 'City of Gothenburg', text: "Second-line support for the city's more than 40,000 employees – user accounts, Active Directory, systems and licensing" },
            { lead: 'Västra Götaland Region', text: "First-line support for the region's roughly 50,000 employees, in the same areas" },
          ],
        },
        {
          years: '2020',
          org: 'Modis',
          title: 'IT Consultant at Volvo AB',
          points: [{ text: "First-line support for the group's roughly 50,000 white-collar employees worldwide – user accounts, software issues and Windows troubleshooting" }],
        },
        {
          years: '2017–2019',
          org: 'Experis',
          title: 'IT Consultant at SKF',
          points: [{ text: "Ran the IT department's stock at SKF's headquarters in Gothenburg, with hardware inventory and procurement" }],
        },
        {
          years: '2017–2019',
          org: 'Personal projects',
          title: 'Web development in my spare time',
          points: [{ text: 'Built WordPress websites alongside my job' }],
        },
        {
          years: '2015–2017',
          org: 'Chalmers University of Technology',
          title: 'System Administrator',
          points: [
            { text: 'Started as an intern and continued through summer jobs and employment' },
            { text: 'Installed and maintained hardware and gave on-site support to researchers and faculty, at a university with around 3,000 staff' },
          ],
        },
      ],
      educationHeading: 'Education',
      education: [
        {
          years: '2021–2023',
          org: 'Yrgo, Gothenburg',
          title: 'Game Creator Programmer, Higher Vocational Education Diploma',
          note: 'Two years, including a six-month internship',
          points: [
            { text: "Student representative on the program's management board, where game industry representatives make sure the curriculum meets industry needs" },
            { text: 'Raised on the board that students lacked contact with the industry, then organized and hosted GBG Game Day 2022 myself – around 50 attendees, where students met small and large Gothenburg game studios' },
            { text: 'Have since organized Global Game Jam 2023, Science Jam 2023 and Tidsvåg 2023 (guest organizer)' },
          ],
        },
        {
          years: '2016',
          org: 'Thoren Innovation School, Gothenburg',
          title: 'High school diploma, Electricity and Energy Programme, Computer and Communication Technology',
          points: [],
        },
      ],
      skillsHeading: 'Skills',
      skills: [
        { group: 'Frontend', items: 'TypeScript, JavaScript, React, HTML, CSS, Vite, Canvas 2D, Phaser' },
        { group: 'Data and backend', items: 'Python, Jinja2, Pillow, data pipelines, static site generators' },
        { group: 'Tooling', items: 'Vitest, Playwright, Git, GitHub, Vercel, Cloudflare Pages' },
        { group: 'Web3', items: 'Wagmi, Viem, RainbowKit, wallet integration' },
        { group: 'AI', items: 'Claude, ChatGPT/Codex, Copilot, Gemini – daily, from idea to code' },
        { group: 'IT and operations', items: 'Active Directory, Entra ID (Azure AD), Intune, Microsoft 365 administration, ServiceNow, remote support via Remote Desktop, user and license management, first- and second-line support, hardware, system setup' },
        { group: 'Also', items: 'WordPress, C#, Unity' },
        { group: 'Communication', items: 'Community management, social media, marketing, events' },
        { group: 'Languages', items: 'Swedish (native), English (fluent)' },
      ],
    },
    about: {
      title: 'About me',
      paragraphs: [
        'I got into IT early. Back in 2015, while I was still in high school, I started as an intern at Chalmers. Then came several years as an IT consultant at places like Volvo, SKF, the City of Gothenburg and Västra Götaland Region, and later as an IT specialist at Infracom. From 2017 to 2019 I also built WordPress websites in my spare time – my first step towards building things myself.',
        "In 2021 I wanted to make development my profession, so I went to Yrgo to study programming. During the program I sat on its management board as student representative, alongside people from the game industry. When I raised that we students lacked contact with the industry, I ended up organizing GBG Game Day myself, bringing around 50 students and people from Gothenburg's game studios together – the first of several events I've run since. I also led a game project and did my internship as a guest researcher at RISE. Since then I've built a Web3 marketplace, the frontend for an investment platform and several web apps from scratch in TypeScript.",
        "AI is a natural part of how I work, a bit like a carpenter reaching for the power drill instead of hand tools. But I'm still the one who decides what gets built, and I'm responsible for the result.",
        "Technology isn't just my job; it's also what I'd rather be doing in my free time. I build my own web apps, try out new AI tools, and have organized game jams for Gothenburg's game developers. At the same time, I need nature to recharge. In 2024 and 2025 I lived in an RV and hiked around Sweden, always with my laptop along, and during 2026 I've been working remotely from Vietnam. Now I'm back in Gothenburg and looking for the next team to join.",
      ],
      facts: [
        { label: 'Based in', value: 'Gothenburg' },
        { label: 'Looking for', value: 'A frontend or IT role' },
        { label: 'Available', value: 'Now' },
        { label: 'Languages', value: 'Swedish, English' },
      ],
    },
    contact: {
      title: 'Contact',
      text: "I'm looking for a new job in Gothenburg, in frontend or IT. Send me an email and I'll get back to you within a day.",
      linksHeading: 'Find me here',
    },
    footer: 'Designed and built by Viktor Andersson in Gothenburg. Source code on GitHub.',
    it: {
      meta: {
        title: 'Viktor Andersson – IT specialist in Gothenburg',
        description: 'IT specialist with support and operations experience since 2015, and a trained developer.',
      },
      home: {
        title: 'IT specialist since 2015,\nwith a developer\nbackground',
        intro:
          "I'm Viktor, an IT specialist with experience in support and operations since 2015, at places like Chalmers, Volvo, SKF, the City of Gothenburg and Västra Götaland Region. I've managed accounts, permissions and licenses in Active Directory, Entra ID, Intune and Microsoft 365, and had the main responsibility for IT across a municipality's schools. I'm also a trained developer, so I understand how the systems fit together.",
        primaryCta: 'See my experience',
        contactNudge: 'Looking for someone who keeps IT running and understands both the users and the systems?',
      },
      seeking: 'An IT or frontend role',
    },
    switcher: {
      toIt: { lead: 'Looking for an IT specialist?', link: 'See my IT profile' },
      toFrontend: { lead: 'More interested in development?', link: 'See my frontend developer profile' },
    },
  },
}

// Text used only in the PDF CV. Work, education and skills come from `content` above.
export const cvText: Record<Lang, {
  title: string
  location: string
  phone: string
  profileHeading: string
  profile: string
  projectsHeading: string
  projects: { lead: string; text: string }[]
  gamesLine: string
  footer: string
  itTitle: string
  itProfile: string
  licence: { group: string; items: string }
  references: string
}> = {
  sv: {
    title: 'Frontendutvecklare',
    location: 'Göteborg',
    phone: '+46 73 535 71 21',
    profileHeading: 'Profil',
    profile:
      'Frontendutvecklare med IT-bakgrund sedan 2015. Jag bygger webbtjänster i React, TypeScript och JavaScript, från idé till lansering, och använder AI-verktyg som Claude och Codex dagligen. Efter många år inom IT-support och drift hos bland andra Chalmers, Volvo, SKF och Göteborgs Stad vet jag vad som händer när ett system möter riktiga användare. Som community manager har jag dessutom varit länken mellan utvecklare och investerare. Nu söker jag en roll inom frontend eller IT i Göteborg, med start direkt.',
    projectsHeading: 'Utvalda projekt',
    projects: [
      { lead: 'Hard Water Report (hardwaterreport.com)', text: 'Datasajt som gör om över 110 000 offentliga brunnsprover till fler än 650 genererade sidor med kartor och diagram, i dag 8 delstater med mål att täcka alla 50. Byggd på egen hand med Python-pipeline och egen statisk sajtgenerator.' },
      { lead: 'FireFlies (fireflies.market)', text: 'Lanserad marknadsplats för veNFT:er, byggd med en affärspartner. Frontend, design och produktdesign i React, Vite, Wagmi och Viem.' },
      { lead: 'Baskets', text: 'Frontend till en investeringsplattform på blockkedjan, byggd på uppdrag av en startup i utbyte mot ägarandel. HTML, CSS och JavaScript utan ramverk.' },
      { lead: 'Sidoprojekt 2026', text: 'Fyra webbappar byggda från grunden i TypeScript med egen Canvas-rendering och automatiska tester i Vitest och Playwright.' },
    ],
    gamesLine:
      'Spelprojekt: Ratribution (projektledare), Velocimom, Bean Boi (även för Android) och sex game jams 2022–2024.',
    footer: 'Fler projekt på github.com/sappels.',
    itTitle: 'IT-specialist',
    itProfile:
      'IT-specialist med erfarenhet av support och drift sedan 2015, hos bland andra Chalmers, Volvo, SKF, Göteborgs Stad, Västra Götalandsregionen och Infracom. Jag har jobbat i både första och andra linjen med användarkonton, behörigheter och licenser i Active Directory, Entra ID, Intune och Microsoft 365, och har haft huvudansvaret för IT:n på en kommuns skolor. Jag är dessutom utbildad utvecklare och bygger egna webbtjänster, så jag förstår hur systemen hänger ihop och kan prata med både användare och utvecklare. Nu söker jag en roll inom IT i Göteborg, med start direkt.',
    licence: { group: 'Körkort', items: 'B' },
    references: 'Referenser lämnas på begäran.',
  },
  en: {
    title: 'Frontend Developer',
    location: 'Gothenburg, Sweden',
    phone: '+46 73 535 71 21',
    profileHeading: 'Profile',
    profile:
      "Frontend developer with an IT background since 2015. I build web services in React, TypeScript and JavaScript, from idea to launch, and use AI tools like Claude and Codex in my daily work. After years in IT support and operations at Chalmers, Volvo, SKF and the City of Gothenburg, among others, I know what happens when a system meets real users. As a community manager I've also been the link between developers and investors. I'm now looking for a frontend or IT role in Gothenburg, available immediately.",
    projectsHeading: 'Selected projects',
    projects: [
      { lead: 'Hard Water Report (hardwaterreport.com)', text: 'Data site that turns more than 110,000 public well tests into over 650 generated pages with maps and charts, currently 8 states with the goal of all 50. Built solo with a Python pipeline and a custom static site generator.' },
      { lead: 'FireFlies (fireflies.market)', text: 'Launched veNFT marketplace built with a business partner. Frontend, design and product design in React, Vite, Wagmi and Viem.' },
      { lead: 'Baskets', text: 'Frontend for an onchain investment platform, built for a startup in exchange for equity. No framework.' },
      { lead: 'Side projects 2026', text: 'Four web apps built from scratch in TypeScript with custom Canvas rendering and automated tests in Vitest and Playwright.' },
    ],
    gamesLine:
      'Game projects: Ratribution (project lead), Velocimom, Bean Boi (also on Android) and six game jams 2022–2024.',
    footer: 'More projects on github.com/sappels.',
    itTitle: 'IT Specialist',
    itProfile:
      "IT specialist with experience in support and operations since 2015, at Chalmers, Volvo, SKF, the City of Gothenburg, Västra Götaland Region and Infracom, among others. I've worked in both first- and second-line support with user accounts, permissions and licenses in Active Directory, Entra ID, Intune and Microsoft 365, and I've had the main responsibility for IT across a municipality's schools. I'm also a trained developer who builds web services, so I understand how systems fit together and can talk to both users and developers. I'm now looking for an IT role in Gothenburg, available immediately.",
    licence: { group: "Driver's licence", items: 'B' },
    references: 'References available on request.',
  },
}
