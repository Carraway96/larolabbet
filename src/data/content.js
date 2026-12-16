import earthForcesManifest from "./earthForcesSlides.json";

const earthForcesPath = "content/jordens-inre-och-yttre-krafter/slides/";
const earthForcesSlides = earthForcesManifest.map((slide) => `${earthForcesPath}${slide.image}`);
const earthForcesAnimations = Object.fromEntries(earthForcesManifest.flatMap((slide, index) => slide.animation ? [[index, {
  ...slide.animation,
  src: `${earthForcesPath}${slide.animation.src}`,
  background: `${earthForcesPath}${slide.background}`,
  foreground: `${earthForcesPath}${slide.foreground}`,
}]] : []));

export const subjects = [
  {
    id: "samhallskunskap",
    title: "Samhällskunskap",
    shortTitle: "Samhälle",
    icon: "landmark",
    tone: "coral",
    description: "Demokrati, lagar, ekonomi och hur samhället fungerar.",
    topics: [
      {
        id: "lag-och-ratt",
        title: "Lag & rätt",
        description: "Rättsstaten, brott, straff och vägen genom en rättegång.",
        meta: "Film · 25 bilder · checklista",
        status: "published",
        icon: "scale",
      },
      {
        id: "demokrati-diktatur-medier",
        title: "Demokrati, diktatur & medier",
        description: "Demokratiska principer, diktaturer, fria medier, censur och mänskliga rättigheter.",
        meta: "Film · 29 bilder · checklista",
        status: "published",
        icon: "vote",
      },
      {
        id: "sa-styrs-sverige",
        title: "Så styrs Sverige",
        description: "Riksdag, regering, kommuner, regioner och politiska ideologier.",
        meta: "2 filmer · 25 bilder · checklista",
        status: "published",
        icon: "landmark",
      },
      {
        id: "samhallsekonomi",
        title: "Samhällsekonomi",
        description: "Utbud och efterfrågan, konjunkturer och det ekonomiska kretsloppet.",
        meta: "5 filmer · 27 bilder · checklista",
        status: "published",
        icon: "wallet",
      },
    ],
  },
  {
    id: "geografi",
    title: "Geografi",
    shortTitle: "Geografi",
    icon: "globe",
    tone: "sage",
    description: "Platser, landskap, resurser och människans livsmiljöer.",
    topics: [
      {
        id: "jordens-inre-och-yttre-krafter",
        title: "Jordens inre och yttre krafter",
        description: "Jordens uppbyggnad, plattornas rörelser och krafterna som formar landskapet.",
        meta: "2 filmer · 23 bilder · checklista",
        status: "published",
        icon: "earth",
      },
      { id: "kartan-och-varlden", title: "Kartan & världen", description: "Kartor, koordinater och geografiska mönster.", status: "planned", icon: "map" },
      { id: "klimat-och-vegetation", title: "Klimat & vegetation", description: "Klimatzoner, väder och jordens ekosystem.", status: "planned", icon: "cloud-sun" },
      { id: "resurser-och-hallbarhet", title: "Resurser & hållbarhet", description: "Naturresurser, konsumtion och hållbar utveckling.", status: "planned", icon: "leaf" },
      { id: "befolkning-och-migration", title: "Befolkning & migration", description: "Var människor bor, flyttar och formar samhällen.", status: "planned", icon: "users" },
    ],
  },
  {
    id: "historia",
    title: "Historia",
    shortTitle: "Historia",
    icon: "scroll",
    tone: "gold",
    description: "Människor, förändring och spår från dåtid till nutid.",
    topics: [
      {
        id: "flodkulturen-i-egypten",
        title: "Flodkulturen i Egypten",
        description: "Nilen, faraonerna, livet i forntida Egypten och hieroglyfernas betydelse.",
        meta: "Film · 16 bilder · checklista",
        status: "published",
        icon: "columns",
      },
      {
        id: "amerikanska-revolutionen",
        title: "Amerikanska revolutionen",
        description: "Från protester mot brittiska skatter till självständighet och ett nytt statsskick i USA.",
        meta: "Film · 16 bilder · checklista",
        status: "published",
        icon: "scroll",
      },
      {
        id: "forsta-varldskriget",
        title: "Första världskriget",
        description: "Orsakerna, fronterna, nya vapen och krigets följder.",
        meta: "Film · 28 bilder · checklista",
        status: "published",
        icon: "history",
      },
    ],
  },
  {
    id: "religion",
    title: "Religion",
    shortTitle: "Religion",
    icon: "lotus",
    tone: "blue",
    description: "Tro, etik, livsfrågor och religionens roll i världen.",
    topics: [
      {
        id: "hinduism-och-buddhism",
        title: "Hinduism och buddhism",
        description: "Gudar, återfödelse, Buddhas liv och vägar till befrielse.",
        meta: "2 filmer · 32 bilder · checklista",
        status: "published",
        icon: "lotus",
      },
      {
        id: "islam",
        title: "Islam",
        description: "Muhammeds liv, islams grunder, inriktningar och de abrahamitiska religionerna.",
        meta: "Film · 27 bilder · checklista",
        status: "published",
        icon: "earth",
      },
    ],
  },
];

const lessonSlides = Array.from(
  { length: 25 },
  (_, index) => `content/lag-och-ratt/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const democracyDictatorshipMediaSlides = Array.from(
  { length: 29 },
  (_, index) => `content/demokrati-diktatur-medier/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const firstWorldWarSlides = Array.from(
  { length: 28 },
  (_, index) => `content/forsta-varldskriget/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const islamSlides = Array.from(
  { length: 27 },
  (_, index) => `content/islam/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const swedenGovernmentSlides = Array.from(
  { length: 25 },
  (_, index) => `content/sa-styrs-sverige/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const egyptRiverCivilizationSlides = Array.from(
  { length: 16 },
  (_, index) => `content/flodkulturen-i-egypten/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const hinduismBuddhismSlides = Array.from(
  { length: 32 },
  (_, index) => `content/hinduism-och-buddhism/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

const economicsSlides = Array.from(
  { length: 27 },
  (_, index) => `content/samhallsekonomi/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
);

export const workAreas = {
  samhallsekonomi: {
    id: "samhallsekonomi",
    subjectId: "samhallskunskap",
    title: "Samhällsekonomi",
    kicker: "Samhällskunskap",
    lead: "Undersök hur priser formas, varför ekonomin går upp och ner och hur hushåll, företag, banker och offentlig sektor hänger ihop.",
    duration: "Arbetsområde",
    updated: "Uppdaterat december 2026",
    goals: [
      "Förklara hur utbud och efterfrågan påverkar priset",
      "Beskriva vad som kännetecknar hög- och lågkonjunktur och förklara vad inflation innebär",
      "Förklara varför vi betalar skatt och jämföra marknadsekonomi, planekonomi och blandekonomi",
      "Beskriva det ekonomiska kretsloppet och förklara vilka resurser som behövs för produktion",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Varför förändras priset på en vara? Börja med utbud och efterfrågan. Undersök sedan vad som händer med jobb, konsumtion och priser när ekonomin går upp eller ner.",
          "Följ hur pengar rör sig mellan hushåll, företag, banker och offentlig sektor. Du får också jämföra ekonomiska system och undersöka vilka resurser företag behöver för att producera varor och tjänster.",
        ],
      },
      {
        id: "filmer",
        type: "video",
        eyebrow: "Se",
        title: "Filmer om samhällsekonomi",
        description: "Välj en film i avsnittslistan. När filmen tar slut kan spelaren fortsätta med nästa avsnitt.",
        playlistId: "PLblLctcxe98J5a3hs4T2tK5adXmQtDgxy",
        videos: [
          { id: "CZAURW-lRQE", title: "Konjunkturer och inflation" },
          { id: "CvnLRo6rp6Y", title: "Skatt" },
          { id: "DCl_u61AuC4", title: "Ekonomiska system" },
          { id: "3VlaL8FJXKY", title: "Det ekonomiska kretsloppet" },
          { id: "2TjgROGmUxs", title: "Produktionsfaktorer" },
        ],
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation om samhällsekonomi",
        description: "Bläddra med pilarna eller välj en bild i miniatyrerna. Bild 22 visar det ekonomiska kretsloppet.",
        images: economicsSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför provet i samhällsekonomi",
        description: "Använd checklistan för att repetera frågorna och öva på att förklara begreppen med egna ord.",
        images: ["content/samhallsekonomi/documents/checklista-01.webp"],
      },
    ],
  },
  "jordens-inre-och-yttre-krafter": {
    id: "jordens-inre-och-yttre-krafter",
    subjectId: "geografi",
    title: "Jordens inre och yttre krafter",
    kicker: "Geografi",
    lead: "Lär dig att läsa kartor och undersök hur jordens inre krafter bygger upp landskapet och hur vatten, vind, is och temperatur formar om det.",
    duration: "Arbetsområde",
    updated: "Uppdaterat december 2026",
    goals: [
      "Förklara vad gradnätet är och beskriva skillnader mellan kartprojektioner",
      "Beskriva jordens lager och jordskorpans plattor",
      "Förklara hur plattornas rörelser kan orsaka bergskedjor, vulkaner och jordbävningar",
      "Förklara hur vittring, erosion och avlagring förändrar landskapet",
      "Skilja mellan jordens inre och yttre krafter",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Varför uppstår berg, vulkaner och jordbävningar? Du undersöker jordens uppbyggnad och vad som händer när jordskorpans plattor möts eller glider isär. De inre krafterna kallas också endogena krafter.",
          "Du lär dig också hur de yttre, exogena krafterna förändrar jordytan. Följ hur berg bryts ned genom vittring och hur material transporteras och avlagras, till exempel från erosion till ett delta.",
        ],
        callout: "Presentationen börjar med kartkunskap. Jordens inre och yttre krafter börjar på bild 12. Följ animationerna och öva på att förklara vad som händer med egna ord.",
      },
      {
        id: "film-kartkunskap",
        type: "video",
        eyebrow: "Se",
        title: "Kartkunskap",
        youtubeId: "B3aIBPdDGQc",
      },
      {
        id: "film-inre-och-yttre-krafter",
        type: "video",
        eyebrow: "Se",
        title: "Jordens inre och yttre krafter – film",
        youtubeId: "bv5Uoc9UTds",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Inre och yttre krafter",
        description: "23 bilder med animerade illustrationer. Använd pilarna, tangentbordets höger- och vänsterpil eller miniatyrerna för att bläddra. Du kan också visa presentationen i helskärm.",
        images: earthForcesSlides,
        animations: earthForcesAnimations,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov",
        description: "Repetera kartprojektioner, gradnätet och jordens inre och yttre krafter inför provet.",
        images: ["content/jordens-inre-och-yttre-krafter/documents/checklista-01.webp"],
      },
    ],
  },
  "hinduism-och-buddhism": {
    id: "hinduism-och-buddhism",
    subjectId: "religion",
    title: "Hinduism och buddhism",
    kicker: "Religion",
    lead: "Lär dig om hinduismens och buddhismens tankar om livet, återfödelse och befrielse. Undersök traditioner och jämför likheter och skillnader mellan religionerna.",
    duration: "Arbetsområde",
    updated: "Uppdaterat oktober 2026",
    goals: [
      "Förklara centrala begrepp som karma, samsara, dharma, atman och Brahman",
      "Beskriva hinduismens gudar, heliga skrifter, traditioner och kastsystemet",
      "Berätta om Siddharta Gautama och hur buddhismen uppstod",
      "Förklara de fyra ädla sanningarna och den åttafaldiga vägen samt jämföra moksha och nirvana",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Vad innebär återfödelse, och hur kan människan nå befrielse? I den första delen möter du hinduismens tankar om Brahman, atman, karma och samsara. Du lär dig också om gudar, heliga skrifter, kastsystemet och traditioner som puja och Diwali.",
          "I den andra delen följer du berättelsen om Siddharta Gautama och hur han blev Buddha. Du undersöker buddhismens syn på lidande och begär, den gyllene medelvägen, de fyra ädla sanningarna och den åttafaldiga vägen. Jämför sedan religionernas tankar om återfödelse och befrielse.",
        ],
        callout: "Börja med filmerna, följ presentationen och repetera med checklistan. Checklistan tar även upp abrahamitiska religioner, så repetera gärna vad du har lärt dig om judendom, kristendom och islam.",
      },
      {
        id: "film-hinduism",
        type: "video",
        eyebrow: "Se",
        title: "Hinduism – genomgång",
        description: "Se genomgången och anteckna viktiga begrepp inför arbetet med presentationens första del.",
        youtubeId: "5Bis3I5Rka4",
      },
      {
        id: "film-buddhism",
        type: "video",
        eyebrow: "Se",
        title: "Buddhism – genomgång",
        description: "Se genomgången och fundera på hur buddhismens tankar om återfödelse och befrielse kan jämföras med hinduismens.",
        youtubeId: "T1fFPSFNXFk",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Hinduism och buddhism",
        description: "32 bilder om hinduism och buddhism. Buddhismdelen börjar på bild 21. Använd pilarna, tangentbordets höger- och vänsterpil eller miniatyrerna för att bläddra.",
        images: hinduismBuddhismSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov: Hinduism och buddhism",
        description: "Repetera återfödelse, hinduismens gudar och kastsystemet, buddhismens uppkomst samt synen på lidande och begär. Kontrollera också att du kan checklistans begrepp.",
        images: ["content/hinduism-och-buddhism/documents/checklista-01.webp"],
      },
    ],
  },
  "flodkulturen-i-egypten": {
    id: "flodkulturen-i-egypten",
    subjectId: "historia",
    title: "Flodkulturen i Egypten",
    kicker: "Historia",
    lead: "Undersök hur Nilen gjorde det möjligt för en flodkultur att växa fram och lär dig om makt, vardagsliv och skriftspråk i forntida Egypten.",
    duration: "Arbetsområde",
    updated: "Uppdaterat oktober 2026",
    goals: [
      "Förklara varför Nilen var viktig för jordbruket och livet i Egypten",
      "Beskriva viktiga händelser under det gamla, mellersta och nya riket",
      "Beskriva faraons roll, människors vardag och tron på livet efter döden",
      "Förklara hur hieroglyferna användes och varför Rosettastenen är viktig för vår kunskap om Egypten",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Hur kunde ett stort rike växa fram vid Nilen? Presentationen börjar med övergången från jägare och samlare till bönder. Därefter undersöker du hur Nilens översvämningar och bevattning påverkade jordbruket i Egypten.",
          "Du följer Egyptens gamla, mellersta och nya rike och lär dig om faraoner, pyramider, människors vardag och tron på livet efter döden. Du undersöker också hur hieroglyferna användes och hur Rosettastenen hjälpte oss att förstå skriften.",
        ],
        callout: "Börja med filmen, följ presentationen och använd checklistan inför provet. Öva på att förklara samband, till exempel hur Nilens vatten påverkade skördarna och människornas liv.",
      },
      {
        id: "film",
        type: "video",
        eyebrow: "Se",
        title: "Flodkulturen i forntida Egypten",
        description: "Se genomgången och fundera på varför Nilen var så viktig för egyptierna.",
        youtubeId: "DAaU0dU8rBs",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Flodkulturer",
        description: "16 bilder om jordbrukets uppkomst och forntida Egypten. Använd pilarna, tangentbordets höger- och vänsterpil eller miniatyrerna för att bläddra.",
        images: egyptRiverCivilizationSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov: Flodkulturer",
        description: "Repetera Nilens betydelse, Egyptens tre epoker, hieroglyferna och Rosettastenen. Använd begreppslistan för att kontrollera vad du kan.",
        images: ["content/flodkulturen-i-egypten/documents/checklista-01.webp"],
      },
    ],
  },
  "amerikanska-revolutionen": {
    id: "amerikanska-revolutionen",
    subjectId: "historia",
    title: "Amerikanska revolutionen",
    kicker: "Historia",
    lead: "Varför ville tretton brittiska kolonier i Nordamerika bli självständiga? Följ vägen från protesterna i Boston till bildandet av USA.",
    duration: "Arbetsområde",
    updated: "Uppdaterat december 2026",
    goals: [
      "Förklara hur upplysningens idéer och följderna av sjuårskriget bidrog till revolutionen",
      "Beskriva sambandet mellan Boston Tea Party, frihetskriget och självständighetsförklaringen",
      "Förklara varför revolutionen blev historiskt viktig och hur makten delades upp i USA",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Vem fick bestämma över skatterna?",
        paragraphs: [
          "Efter sjuårskriget ville Storbritannien att kolonierna skulle betala en del av kostnaderna. Många kolonister protesterade. Varför skulle de betala skatter som det brittiska parlamentet beslutade om när de saknade egna representanter där?",
          "År 1773 kastade demonstranter te i Bostons hamn. Tre år senare förklarade sig kolonierna självständiga. I självständighetsförklaringen skrev de att alla människor är skapade lika.",
        ],
        callout: "Fundera på vilka som fick vara med och bestämma i det nya landet. Vilka stod utanför trots orden om jämlikhet?",
      },
      {
        id: "film",
        type: "video",
        eyebrow: "Se",
        title: "Amerikanska revolutionen",
        description: "Lyssna efter vad som fick allt fler kolonister att se sig som amerikaner.",
        youtubeId: "WlJ-UdVQ4RE",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation om amerikanska revolutionen",
        description: "Följ händelserna på tidslinjen i bild 9. De två sista bilderna visar hur makten fördelas mellan presidenten, kongressen och domstolarna.",
        images: Array.from(
          { length: 16 },
          (_, index) => `content/amerikanska-revolutionen/slides/slide-${String(index + 1).padStart(2, "0")}.webp`,
        ),
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför provet om amerikanska revolutionen",
        description: "Använd begreppen i checklistan för att berätta varför revolutionen bröt ut, vad som hände och varför den blev viktig.",
        images: ["content/amerikanska-revolutionen/documents/checklista-01.webp"],
      },
    ],
  },
  "sa-styrs-sverige": {
    id: "sa-styrs-sverige",
    subjectId: "samhallskunskap",
    title: "Så styrs Sverige",
    kicker: "Samhällskunskap",
    lead: "Undersök hur Sverige styrs, hur beslut fattas och hur politiska ideologier påverkar synen på samhället.",
    duration: "Arbetsområde",
    updated: "Uppdaterat september 2026",
    goals: [
      "Beskriva riksdagens, regeringens, regionernas och kommunernas uppgifter",
      "Förklara parlamentarism, hur en lag blir till och Sveriges grundlagar",
      "Jämföra socialism, liberalism och konservatism samt känna till Sveriges riksdagspartier",
      "Beskriva EU:s uppgifter och hur beslut fattas inom EU",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Vem bestämmer i Sverige? I det här arbetsområdet lär du dig om val, riksdag och regering och undersöker vilka frågor kommuner och regioner ansvarar för. Du följer också hur en lag blir till och lär dig om Sveriges grundlagar.",
          "Du jämför socialism, liberalism och konservatism och möter den politiska vänster–höger-skalan. Presentationen tar också upp EU och FN. Använd checklistan för att repetera frågor och begrepp inför provet.",
        ],
        callout: "Börja med filmerna, följ presentationen och repetera med checklistan. Skriv gärna egna förklaringar till begrepp som budget, parlamentarism, proposition och motion.",
      },
      {
        id: "film-sa-styrs-sverige",
        type: "video",
        eyebrow: "Se",
        title: "Så styrs Sverige – genomgång",
        description: "Se genomgången och anteckna frågor att arbeta vidare med i presentationen.",
        youtubeId: "3M3f74bKOFk",
      },
      {
        id: "film-politiska-ideologier",
        type: "video",
        eyebrow: "Se",
        title: "Politiska ideologier – genomgång",
        description: "Fundera på hur socialism, liberalism och konservatism skiljer sig åt i synen på samhället.",
        youtubeId: "r-so60HGjAs",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Så styrs Sverige",
        description: "Använd pilarna eller tangentbordets höger- och vänsterpil. Du kan också hoppa direkt till en bild via miniatyrerna.",
        images: swedenGovernmentSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov: Så styrs Sverige",
        description: "Använd checklistan för att kontrollera att du kan områdets frågor och viktigaste begrepp.",
        images: ["content/sa-styrs-sverige/documents/checklista-01.webp"],
      },
    ],
  },
  "lag-och-ratt": {
    id: "lag-och-ratt",
    subjectId: "samhallskunskap",
    title: "Lag & rätt",
    kicker: "Samhällskunskap",
    lead: "Utforska varför vi har lagar, vad som händer när ett brott begås och hur rättssystemet ska skydda både individen och samhället.",
    duration: "Arbetsområde",
    updated: "Uppdaterat augusti 2026",
    goals: [
      "Förstå vad en rättsstat och rättssäkerhet innebär",
      "Beskriva vägen från brott till dom",
      "Resonera om varför samhället straffar",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Lagar påverkar oss varje dag, men hur skapas de och vem ser till att de följs? I det här arbetsområdet möter du centrala begrepp och följer ett brott genom rättssystemet.",
          "Arbeta gärna i ordning: börja med filmen, följ presentationen och använd checklistan när du repeterar.",
        ],
        callout: "Tips: skriv upp nya begrepp medan du arbetar. I checklistan längst ned finns orden du behöver kunna.",
      },
      {
        id: "film",
        type: "video",
        eyebrow: "Se",
        title: "Introduktion till lag och rätt",
        description: "En kort introduktion som ger dig en överblick innan du går vidare till presentationen.",
        youtubeId: "M7AI-0y852A",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Lag och rätt",
        description: "Använd pilarna eller tangentbordets höger- och vänsterpil. Du kan också hoppa direkt till en bild via miniatyrerna.",
        images: lessonSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov",
        description: "Använd checklistan för att kontrollera att du kan områdets frågor och viktigaste begrepp.",
        images: ["content/lag-och-ratt/documents/checklista-01.webp"],
      },
    ],
  },
  "demokrati-diktatur-medier": {
    id: "demokrati-diktatur-medier",
    subjectId: "samhallskunskap",
    title: "Demokrati, diktatur & medier",
    kicker: "Samhällskunskap",
    lead: "Undersök vad som kännetecknar demokrati och diktatur, hur olika statsskick fungerar och varför fria medier och mänskliga rättigheter är viktiga.",
    duration: "Arbetsområde",
    updated: "Uppdaterat augusti 2026",
    goals: [
      "Förklara skillnaden mellan direkt och representativ demokrati",
      "Beskriva grundlagar, statsskick och hur en diktatur fungerar",
      "Resonera om mediernas roll, censur och propaganda",
      "Beskriva mänskliga rättigheter och barnkonventionen",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Vad gör ett land demokratiskt, och vad händer när en diktator samlar all makt? I det här arbetsområdet jämför du direkt och representativ demokrati, lär dig om grundlagar och möter statsskick som monarki, republik och teokrati.",
          "Du undersöker också mediernas roll i en demokrati, hur censur och propaganda används i diktaturer samt hur mänskliga rättigheter och barnkonventionen hänger samman med hur ett land styrs.",
        ],
        callout: "Arbeta gärna i ordning: börja med filmen, följ presentationen och använd checklistan när du repeterar inför provet.",
      },
      {
        id: "film",
        type: "video",
        eyebrow: "Se",
        title: "Introduktion till demokrati, diktatur och medier",
        description: "En introduktionsfilm som ger dig en överblick innan du går vidare till presentationen.",
        youtubeId: "pZs7Qqb5AnE",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Demokrati, diktatur och medier",
        description: "Använd pilarna eller tangentbordets höger- och vänsterpil. Du kan också hoppa direkt till en bild via miniatyrerna.",
        images: democracyDictatorshipMediaSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov",
        description: "Använd checklistan för att kontrollera att du kan områdets frågor och viktigaste begrepp.",
        images: ["content/demokrati-diktatur-medier/documents/checklista-01.webp"],
      },
    ],
  },
  "forsta-varldskriget": {
    id: "forsta-varldskriget",
    subjectId: "historia",
    title: "Första världskriget",
    kicker: "Historia",
    lead: "Undersök varför första världskriget bröt ut, hur kriget förändrades av nya vapen och vilka följder konflikten fick för Europa och världen.",
    duration: "Arbetsområde",
    updated: "Uppdaterat augusti 2026",
    goals: [
      "Förklara orsakerna till första världskriget",
      "Jämföra kriget på västfronten och östfronten",
      "Beskriva hur nya vapen förändrade krigföringen",
      "Resonera om hur kriget slutade och vilka följder det fick",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Första världskriget pågick mellan 1914 och 1918. I det här arbetsområdet undersöker du orsakerna till kriget, skotten i Sarajevo och hur allianserna drog in stora delar av världen i konflikten.",
          "Du får också jämföra västfronten och östfronten, se hur nya vapen förändrade krigföringen och följa vägen fram till vapenstilleståndet och Versaillesfreden.",
        ],
        callout: "Arbeta gärna i ordning: börja med filmen, följ presentationen och använd checklistan när du repeterar inför provet.",
      },
      {
        id: "film",
        type: "video",
        eyebrow: "Se",
        title: "Introduktion till första världskriget",
        description: "En introduktionsfilm som ger dig en överblick innan du går vidare till presentationen.",
        youtubeId: "pFb3Ysi7oRU",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Första världskriget",
        description: "Använd pilarna eller tangentbordets höger- och vänsterpil. Du kan också hoppa direkt till en bild via miniatyrerna.",
        images: firstWorldWarSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov",
        description: "Använd checklistan för att kontrollera att du kan områdets frågor och viktigaste begrepp.",
        images: ["content/forsta-varldskriget/documents/checklista-01.webp"],
      },
    ],
  },
  islam: {
    id: "islam",
    subjectId: "religion",
    title: "Islam",
    kicker: "Religion",
    lead: "Lär dig om Muhammeds liv, islams heliga texter och handlingar samt hur islam hänger samman med de andra abrahamitiska religionerna.",
    duration: "Arbetsområde",
    updated: "Uppdaterat augusti 2026",
    goals: [
      "Beskriva viktiga händelser i Muhammeds liv",
      "Förklara islams fem pelare och centrala begrepp",
      "Jämföra sunni och shia",
      "Resonera om likheter och skillnader mellan de abrahamitiska religionerna",
    ],
    blocks: [
      {
        id: "oversikt",
        type: "text",
        eyebrow: "Start",
        title: "Det här ska vi undersöka",
        paragraphs: [
          "Islam är en monoteistisk och abrahamitisk religion. I det här arbetsområdet följer du viktiga händelser i Muhammeds liv och lär dig om Koranen, haditherna och islams fem pelare.",
          "Du får också möta den muslimska kalendern, ramadan och eid al-fitr, jämföra sunni och shia samt undersöka likheter och skillnader mellan islam, judendom och kristendom.",
        ],
        callout: "Arbeta gärna i ordning: börja med filmen, följ presentationen och använd checklistan när du repeterar inför provet.",
      },
      {
        id: "film",
        type: "video",
        eyebrow: "Se",
        title: "Introduktion till islam",
        description: "En introduktionsfilm som ger dig en överblick innan du går vidare till presentationen.",
        youtubeId: "QNubbSHiaWw",
      },
      {
        id: "presentation",
        type: "slideshow",
        eyebrow: "Bläddra",
        title: "Presentation: Islam",
        description: "Använd pilarna eller tangentbordets höger- och vänsterpil. Du kan också hoppa direkt till en bild via miniatyrerna.",
        images: islamSlides,
      },
      {
        id: "checklista",
        type: "document",
        eyebrow: "Repetera",
        title: "Checklista inför prov: Islam",
        description: "Använd checklistan för att kontrollera att du kan områdets frågor och viktigaste begrepp.",
        images: ["content/islam/documents/checklista-01.webp"],
      },
    ],
  },
};

export function getSubject(subjectId) {
  return subjects.find((subject) => subject.id === subjectId);
}

export function getTopic(areaId) {
  for (const subject of subjects) {
    const topic = subject.topics.find((item) => item.id === areaId);
    if (topic) return { topic, subject };
  }
  return undefined;
}
