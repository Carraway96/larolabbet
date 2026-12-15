const scenarios = [
  {
    title: "Räntechock på Södra Djurgården",
    intro: "Familjen Wallenberg på Södra Djurgården har fått brev från banken. Räntan på bolånet höjs, men familjens inkomster är oförändrade.",
    steps: [
      {
        question: "Vad händer när familjen betalar nästa månads ränta?",
        choices: ["Banken betalar mer till familjen", "Familjen betalar mer till banken", "Familjen betalar mer i skatt"],
        answer: 1, flow: "saving", direction: 1, effect: "Ränteutgifterna ökar",
        hint: "På ett bolån är det familjen som lånar pengar. Vem tar betalt för lånet?",
        result: "Familjen betalar 800 kr mer i ränta varje månad. Nu har de mindre kvar att leva på.",
      },
      {
        question: "En ny cykel står på önskelistan. Hur kan familjen få pengarna att räcka utan att låna mer?",
        choices: ["Vänta med cykelköpet", "Köpa en dyrare cykel", "Sluta betala ränta"],
        answer: 0, flow: "sales", direction: -1, effect: "Konsumtionen minskar",
        hint: "Vilken utgift kan familjen själv välja att skjuta upp?",
        result: "Flera familjer väntar med sina köp. Cykelbutiken säljer färre cyklar.",
      },
      {
        question: "Butiken drar in två helgpass. Vad händer med lönerna som butiken betalar ut om timlönen är samma?",
        choices: ["De ökar", "De är lika stora", "De minskar"],
        answer: 2, flow: "wages", direction: -1, effect: "Lönerna minskar totalt",
        hint: "Tänk på hur många timmar personalen får betalt för.",
        result: "Färre betalda timmar ger mindre lön totalt. Bankens beslut har nu påverkat även butikens personal.",
      },
    ],
  },
  {
    title: "Sista skiftet på fabriken",
    intro: "Efter 40 år stänger stadens möbelfabrik. På måndag står 60 personer utan jobb.",
    steps: [
      {
        question: "Vilket flöde från fabriken till hushållen försvinner efter sista löneutbetalningen?",
        choices: ["Barnbidragen", "Sparräntorna", "Lönerna"],
        answer: 2, flow: "wages", direction: -1, effect: "Lönerna minskar totalt",
        hint: "Vad fick de anställda i utbyte mot sitt arbete?",
        result: "Fabriken slutar betala löner. Många får ersättning, men familjernas inkomster sjunker ändå.",
      },
      {
        question: "Vad händer med lunchkaféets försäljning när de flesta börjar äta hemma?",
        choices: ["Den minskar", "Den ökar", "Den är oförändrad"],
        answer: 0, flow: "sales", direction: -1, effect: "Konsumtionen minskar",
        hint: "Kaféet har samma priser, men säljer färre luncher.",
        result: "Lunchgästerna blir färre. Kaféets vinst sjunker, men det går fortfarande med vinst.",
      },
      {
        question: "Kaféets bolag betalar samma procent i skatt på vinsten. Hur mycket vinstskatt betalar det nu?",
        choices: ["Mer", "Mindre", "Lika mycket"],
        answer: 1, flow: "companyTax", direction: -1, effect: "Bolagsskatten minskar",
        hint: "Jämför samma andel av en stor och en liten vinst.",
        result: "En mindre vinst ger mindre skatt till staten när skattesatsen är densamma.",
      },
    ],
  },
  {
    title: "Mer i barnbidrag",
    intro: "I Björkvik får barnfamiljerna 200 kr extra per barn den här månaden. Maja behöver nya fotbollsskor.",
    steps: [
      {
        question: "Vilken väg tar de extra 200 kronorna först?",
        choices: ["Från staten till hushållet", "Från banken till staten", "Från hushållet till staten"],
        answer: 0, flow: "benefits", direction: 1, effect: "Bidragen ökar",
        hint: "Barnbidrag betalas ut av den offentliga sektorn.",
        result: "Familjen får mer pengar från staten och använder hela höjningen i sportbutiken.",
      },
      {
        question: "Hur påverkas sportbutikens försäljning av att flera familjer gör likadant?",
        choices: ["Den minskar", "Den är oförändrad", "Den ökar"],
        answer: 2, flow: "sales", direction: 1, effect: "Konsumtionen ökar",
        hint: "Pengarna som familjerna handlar för hamnar i butikens kassa.",
        result: "Kön växer vid kassan. Butiken tar in en extra person på lördagar.",
      },
      {
        question: "Ingen annan får färre timmar. Vad händer med butikens totala löneutbetalningar?",
        choices: ["De minskar", "De ökar", "De är oförändrade"],
        answer: 1, flow: "wages", direction: 1, effect: "Lönerna ökar totalt",
        hint: "Den nya personen får också betalt.",
        result: "De extra arbetspassen ger mer lön till hushållen. Pengarna har gått från staten via familjerna och butiken till en anställd.",
      },
    ],
  },
  {
    title: "En buffert för regniga dagar",
    intro: "Sam vill ha 500 kr i reserv varje månad och väljer ett sparkonto. Inkomsten är densamma.",
    steps: [
      {
        question: "Vilken pil följer de 500 kronorna?",
        choices: ["Från banken till Sam", "Från Sam till en butik", "Från Sam till banken"],
        answer: 2, flow: "saving", direction: 1, effect: "Sparandet ökar",
        hint: "Vem sätter in pengarna och vem tar emot insättningen?",
        result: "Sam sätter in 500 kr extra. Hyran och alla andra fasta utgifter är oförändrade.",
      },
      {
        question: "Sam vill slippa låna. Hur påverkas utrymmet för bio och fika?",
        choices: ["Det ökar med 500 kr", "Det minskar med 500 kr", "Det är lika stort"],
        answer: 1, flow: "sales", direction: -1, effect: "Konsumtionen minskar",
        hint: "Samma lön ska nu också räcka till ett större sparande.",
        result: "Sam och många andra fikar mer sällan. Kaféet skjuter upp köpet av en ny ugn som skulle finansieras med banklån.",
      },
      {
        question: "Vad händer med nya lån från banken till kaféet den här månaden?",
        choices: ["Kaféet lånar mindre än planerat", "Kaféet lånar mer än planerat", "Kaféet lånar som planerat"],
        answer: 0, flow: "companyLoans", direction: -1, effect: "Nya företagslån minskar",
        hint: "Kaféet behöver lånet först när det köper ugnen.",
        result: "Kaféet väntar med lånet. Hushållens sparande har påverkat både försäljningen och företagets investering.",
      },
    ],
  },
  {
    title: "Exportrekord i hamnen",
    intro: "En norsk butik beställer 2 000 lampor från Björkvik. Lampfabriken anställer tio personer till.",
    steps: [
      {
        question: "Alla tidigare anställda jobbar kvar som vanligt. Vilken betalning ökar när de nya får sin första lön?",
        choices: ["Företagets lån till banken", "Företagets löner till hushållen", "Hushållens bidrag till staten"],
        answer: 1, flow: "wages", direction: 1, effect: "Lönerna ökar totalt",
        hint: "De anställda hör till hushållen. Vem betalar dem för arbetet?",
        result: "Tio nya löner betalas ut. En del av varje lön går till skatt.",
      },
      {
        question: "Vad händer med kommunens intäkter från skatt på löner när fler arbetar och skattesatsen är densamma?",
        choices: ["De minskar", "De är oförändrade", "De ökar"],
        answer: 2, flow: "tax", direction: 1, effect: "Skatteintäkterna ökar",
        hint: "Samma procent av en större lönesumma ger fler kronor.",
        result: "Kommunen får in mer skatt och beslutar att höja bidraget till det lokala bussföretaget.",
      },
      {
        question: "Vilken väg går det extra bidraget?",
        choices: ["Från kommunen till bussföretaget", "Från bussföretaget till kommunen", "Från eleverna till banken"],
        answer: 0, flow: "services", direction: 1, effect: "Bidragen till företag ökar",
        hint: "Kommunen hör till den offentliga sektorn. Vem får stödet?",
        result: "Bussföretaget får ett större bidrag. I det här fallet har kommunens beslut gjort att en del av skattepengarna går tillbaka till företagen.",
      },
    ],
  },
  {
    title: "600 kronor kvar",
    intro: "Skatten på löner sänks. Alex får behålla 600 kr mer varje månad trots att lönen före skatt är densamma.",
    steps: [
      {
        question: "Vilket flöde minskar med 600 kr?",
        choices: ["Skatten från Alex till det offentliga", "Lönen från arbetsgivaren", "Räntan från banken"],
        answer: 0, flow: "tax", direction: -1, effect: "Inkomstskatten minskar",
        hint: "Lönen före skatt har inte ändrats. Vad dras från lönen?",
        result: "Alex betalar 600 kr mindre i skatt och handlar mat för hälften av de extra pengarna.",
      },
      {
        question: "Hur mycket mer får mataffären i kassan från Alex?",
        choices: ["600 kr", "300 kr", "150 kr"],
        answer: 1, flow: "sales", direction: 1, effect: "Konsumtionen ökar",
        hint: "Dela 600 kr i två lika stora delar.",
        result: "Mataffären får 300 kr extra. Alex vill ha kvar resten till sommaren och gör en insättning på sparkontot.",
      },
      {
        question: "Vad händer med Alex sparande den här månaden?",
        choices: ["Det ökar med 600 kr", "Det minskar med 300 kr", "Det ökar med 300 kr"],
        answer: 2, flow: "saving", direction: 1, effect: "Sparandet ökar",
        hint: "Dra bort pengarna som gick till mataffären från skattesänkningen.",
        result: "300 kr går till banken. Skattesänkningen har alltså lett till både ökad konsumtion och ökat sparande.",
      },
    ],
  },
];

const connections = [
  {
    title: "Räntan biter på Djurgården",
    intro: "Familjen Wallenberg på Södra Djurgården har rörligt bolån. När inflationen är hög höjer Riksbanken styrräntan. Familjens bank följer efter.",
    steps: [
      {
        question: "Varför kan familjens utgifter stiga trots att skulden är lika stor?",
        choices: ["Högre ränta gör att familjen amorterar en större andel av lånet", "Banken tar mer betalt för varje lånad krona", "Banken räknar upp skulden i takt med inflationen"],
        answer: 1, flow: "saving", direction: 1, effect: "Ränteutgifterna ökar",
        hint: "Amortering minskar skulden. Vilken betalning är priset för att låna?",
        result: "Räntan är priset på lånet. Familjens ränteutgifter stiger med 1 200 kr per månad.",
      },
      {
        question: "Familjen sparar nu 400 kr mindre i månaden. Hur ändras konsumtionen om inkomsterna och övriga utgifter är oförändrade?",
        choices: ["Den minskar med 1 600 kr", "Den minskar med 1 200 kr", "Den minskar med 800 kr"],
        answer: 2, flow: "sales", direction: -1, effect: "Konsumtionen minskar",
        hint: "En del av räntehöjningen täcks redan av det minskade sparandet.",
        result: "400 kr tas från sparandet och 800 kr från konsumtionen. Flera andra hushåll drar också ner på sina inköp och butikerna säljer färre varor.",
      },
      {
        question: "Varför kan prisökningarna bromsa när många familjer handlar mindre?",
        choices: ["Företagen får svårare att höja priserna när efterfrågan faller", "Företagens lånekostnader sjunker när styrräntan stiger", "Hushållens köpkraft stiger när färre varor säljs"],
        answer: 0, flow: "wages", direction: -1, effect: "Färre varor säljs",
        hint: "Tänk som en butik som redan har svårt att sälja sina varor.",
        result: "När färre varor säljs kan butiker behöva hålla igen på prishöjningar. Lägre inflation kan alltså betyda att priserna fortsätter upp, fast långsammare.",
      },
    ],
  },
  {
    title: "Staden tappar jobb",
    intro: "Färre beställningar från utlandet gör att en fabrik varslar personal. Efter en månad har 80 personer förlorat jobbet.",
    steps: [
      {
        question: "Vilken förändring i kretsloppet är en direkt följd när de 80 slutar få lön?",
        choices: ["Skattesatsen på arbete sjunker", "Hushållens sparande minskar med hela den förlorade lönen", "Företagets löneutbetalningar till hushållen minskar"],
        answer: 2, flow: "wages", direction: -1, effect: "Lönesumman minskar",
        hint: "Skilj på betalningen som upphör och vad familjerna sedan väljer att göra.",
        result: "Löneflödet krymper. De som förlorat jobbet får nu ersättning som täcker en del av den tidigare inkomsten.",
      },
      {
        question: "Varför kan arbetslöshetsersättning bromsa en lågkonjunktur?",
        choices: ["Hushållen kan fortsätta köpa mer än de annars hade kunnat", "Ersättningen ökar direkt efterfrågan på fabrikens exportvaror", "Företagens kostnad per arbetstimme sjunker när ersättning betalas ut"],
        answer: 0, flow: "benefits", direction: 1, effect: "Ersättningarna ökar",
        hint: "Följ pengarna till dem som får ersättningen. Vilka utgifter kan de fortsätta betala?",
        result: "Ersättningen dämpar fallet i konsumtionen. Det är ett exempel på en automatisk stabilisator.",
      },
      {
        question: "Skatteintäkterna från arbete minskar samtidigt. Hur påverkas den offentliga budgeten om allt annat är lika?",
        choices: ["Saldot förbättras eftersom skatten minskar", "Saldot försämras eftersom inkomsterna sjunker och utgifterna stiger", "Saldot är oförändrat eftersom pengarna stannar i landet"],
        answer: 1, flow: "tax", direction: -1, effect: "Skatteintäkterna minskar",
        hint: "Se på ekonomin från det offentligas perspektiv. Budgetsaldo är inkomster minus utgifter.",
        result: "Lägre skatteintäkter och högre ersättningar försämrar saldot. Ett tidigare överskott kan krympa eller övergå i underskott.",
      },
    ],
  },
  {
    title: "Vem får del av skattesänkningen?",
    intro: "En kommun sänker inkomstskatten. Lo har 500 kr mer kvar varje månad. Lönen före skatt är densamma.",
    steps: [
      {
        question: "Vilket begrepp beskriver det som ökar för Lo direkt efter skattesänkningen?",
        choices: ["Disponibel inkomst", "Bruttolön", "Arbetsgivarens lönekostnad"],
        answer: 0, flow: "tax", direction: -1, effect: "Skattebetalningen minskar",
        hint: "Vad kallas inkomsten efter skatt och bidrag?",
        result: "Den disponibla inkomsten ökar med 500 kr. Lo använder 300 kr till att handla och sätter in resten på banken.",
      },
      {
        question: "Hur stor andel av den extra inkomsten går till sparande?",
        choices: ["60 procent", "40 procent", "20 procent"],
        answer: 1, flow: "saving", direction: 1, effect: "Sparandet ökar",
        hint: "Räkna först ut vad som återstår av de 500 kronorna efter inköpen.",
        result: "200 av 500 kr är 40 procent. Resten, 300 kr, går till konsumtion.",
      },
      {
        question: "Lo köper en importerad tröja i en svensk butik. Varför ökar inte Sveriges BNP automatiskt med hela priset?",
        choices: ["Hela köpet räknas som utländsk produktion när märket är utländskt", "Bara varor som företag köper ingår i BNP", "Tröjan tillverkades utomlands, men butikens tjänst utförs i Sverige"],
        answer: 2, flow: "sales", direction: 1, effect: "Konsumtionen ökar",
        hint: "BNP handlar om var värdet skapas. Tillverkning och försäljning kan ske i olika länder.",
        result: "Butiken får betalt för hela köpet. I BNP räknas det värde som skapas i Sverige, exempelvis i handeln och transporterna här.",
      },
    ],
  },
  {
    title: "Bageriet växer",
    intro: "Brödet tar slut före lunch. Bageriet har mjöl och personal, men ugnen går redan för fullt. Banken erbjuder ett lån till en ny ugn.",
    steps: [
      {
        question: "Vilken produktionsfaktor ökar när bageriet använder lånet för att köpa ugnen?",
        choices: ["Arbetskraften", "Råvarorna", "Realkapitalet"],
        answer: 2, flow: "companyLoans", direction: 1, effect: "Företagslånen ökar",
        hint: "Skilj på pengarna som finansierar köpet och maskinen som används i produktionen.",
        result: "Lånet ger finanskapital. Ugnen är realkapital som gör att bageriet kan baka mer.",
      },
      {
        question: "Bageriet bakar och säljer nu 25 procent fler bröd på lika många arbetstimmar. Vad har ökat med 25 procent?",
        choices: ["Arbetsproduktiviteten", "Vinsten per bröd", "Personalkostnaden per bröd"],
        answer: 0, flow: "wages", direction: 1, effect: "Fler bröd säljs till hushållen",
        hint: "Jämför antalet bröd med antalet arbetstimmar. Vi vet ännu inget om vinsten.",
        result: "Varje arbetstimme ger fler bröd. Hushållen köper hela den extra produktionen till samma pris per bröd.",
      },
      {
        question: "Vad kan du säkert säga om bageriets ekonomi när alla extra bröd säljs?",
        choices: ["Vinsten stiger med 25 procent", "Försäljningsintäkterna stiger med 25 procent", "Kostnaden per bröd sjunker med 25 procent"],
        answer: 1, flow: "sales", direction: 1, effect: "Kundernas betalningar ökar",
        hint: "Intäkter är pris gånger antal. För att beräkna vinst behöver du också känna till kostnaderna.",
        result: "Intäkterna ökar lika mycket som antalet sålda bröd. Hur mycket vinsten ändras beror bland annat på ränta, el och mjöl.",
      },
    ],
  },
];

export const levels = [
  { id: "grund", title: "Grund", description: "Följ pengarna mellan aktörerna.", missions: scenarios },
  { id: "samband", title: "Samband", description: "Förklara hur ett beslut påverkar flera aktörer.", missions: connections },
];
