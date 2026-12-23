/**
 * Byråanalys — todo el texto del caso, separado del diseño.
 *
 * Fuente: Figma, marco "02B — Byråanalys_1" (copiado literalmente, 21 dic 2026).
 * Fase 1: solo sueco. Fase 2: añadir `en` y `es` con la misma estructura.
 *
 * Reglas de este archivo:
 *  - Si cambias un texto en Figma, cámbialo aquí también (o al revés).
 *  - Textos alternativos (alt), WCAG 1.1.1:
 *    · Describen la información que la imagen aporta al caso, no la imagen en sí
 *      (nunca "Bild av…": el lector ya anuncia que es una imagen).
 *    · No repiten el pie de foto ni el texto de al lado.
 *    · Imágenes decorativas → alt="" (el fondo del hero).
 *    · Si se oculta información (nombres), se dice: quien no ve la imagen también debe saberlo.
 *  - `\n` = salto de línea forzado en titulares grandes (como en Figma).
 */

export const sv = {
  meta: {
    title: "Byråanalys — Nelson Peña",
    description:
      "Examensarbete på Fortnox: hur sex djupintervjuer, en assumption map och en expertgranskning ledde till en lönsamhetsvy för redovisningsbyråer.",
  },

  hero: {
    eyebrow: "Byråanalys · Fortnox · Examensarbete 2025–2026",
    title: "Byråledare\narbetade i\nmörkret.",
    lead: "Byråer hade kunder. Byråer hade siffror.\nMen ingen visste vad som faktiskt var lönsamt.",
    scroll: "Scroll",
    // Imagen decorativa de fondo → alt vacío a propósito
    bgImage: "byraanalys-bakgrund-excel",
  },

  problem: {
    label: "Problemet",
    title: "Sluta slösa tid\npå manuell\nsammanslagning\ni Excel.",
    body: [
      "När Tid, Fakturering och Lön saknar direktkoppling tvingas användaren att exportera data manuellt till Excel.",
      "Det tar tid från det som faktiskt driver byrån framåt.",
    ],
    image: {
      src: "byraanalys-problem-excel",
      alt: "Excel-ark för månadsbokslut med många kolumner, färgmarkerade celler och manuella anteckningar. Kund- och personnamn är suddade.",
    },
  },

  scale: {
    label: "Skalan på problemet",
    stats: [
      { value: "6", text: "Intervjuer med 7 byråägare & byråledare" },
      { value: "6", text: "Återkommande smärtmönster" },
      { value: "Alla", text: "Byråer sammanställde lönsamhet manuellt i Excel" },
    ],
  },

  quote: {
    label: "Vad byråledarna sa",
    text: "Vi har ingenting som riktigt täcker allt —\nvi jobbar lite all over the place.",
    cite: "— VD, redovisningsbyrå",
  },

  processIntro: {
    label: "Från problem till lösning",
    title: "Så hittade vi vägen.",
    lead: "Fem steg där varje steg besvarade en fråga och lämnade ett beslut.",
    navLabel: "Processen",
    barLabel: "Byråanalys · Processen",
  },

  // Tarjetas + barra fija (ProcessNav). `title` = nombre corto, `question` = la pregunta del paso.
  steps: [
    { id: "steg-1", num: "01", title: "Möjlighet", question: "Vilken gren först?" },
    { id: "steg-2", num: "02", title: "Risk", question: "Kan datan kopplas? Referensfältet" },
    { id: "steg-3", num: "03", title: "Princip", question: "Vad ska svaret vara?" },
    { id: "steg-4", num: "04", title: "Lo-fi", question: "Allt på en gång" },
    { id: "steg-5", num: "05", title: "Granskning", question: "5 designers på Fortnox" },
  ],

  // ── Paso 01 ──
  opportunity: {
    eyebrow: "01 · Möjlighet · Opportunity Solution Tree",
    title: "Vi valde roten, inte symptomen.",
    lead: "Tre möjligheter kom ur intervjuerna. Utan datakoppling mellan Tid, Fakturering och Lön går ingen av de andra att lösa, så den grenen valdes först.",
    outcome: {
      label: "Product outcome · Mål",
      text: "Öka projektens genomsnittliga nettomarginal med 15 % inom sex månader.",
    },
    branches: [
      {
        label: "Synlighet",
        quote: "”Jag har ingen realtidsöverblick över nettomarginalen per kund.”",
        solutionLabel: "Lösningsidé · Senare",
        solution: "Kontrollpanel med marginal per kund + incheckningsverktyg",
      },
      {
        label: "Lönsamhetsblindhet",
        quote: "”Jag kan inte skilja på arbete som tjänar pengar och arbete som förlorar pengar.”",
        solutionLabel: "Konvergerar",
        solution: "Leder till samma lösning →",
      },
      {
        label: "Nödavdelning · Vald gren",
        chosen: true,
        quote: "”Bristen på koppling mellan Tid, Fakturering och Lön tvingar mig att arbeta i mörkret i Excel.”",
        solutionLabel: "Vald lösning",
        solution: "Integrerad motor som automatiskt kombinerar tid-, kostnads- och fakturadata",
      },
    ],
  },

  // ── Paso 02 ──
  risk: {
    eyebrow: "02 · Risk · Assumption map",
    title: "Största risken: kan systemen ens prata med varandra?",
    lead: "Alla antaganden kartlades efter hur mycket vi visste och hur illa det vore om vi hade fel. Det farligaste testades först, med Fortnox utvecklingsteam, innan något designades i hi-fi.",
    axes: {
      high: "↑ Hög påverkan om vi har fel",
      low: "↓ Låg påverkan",
      known: "Vi vet redan",
      unknown: "Vi vet inte →",
    },
    // Cuadrantes en orden de lectura: arriba-izq, arriba-dcha, abajo-izq, abajo-dcha
    quadrants: [
      {
        label: "Grunden",
        items: [
          { text: "Manuell Excel är en kritisk risk: allt hänger på en person.", status: "Stöds av intervjuerna" },
          { text: "Byråchefer vill se lönsamheten i realtid, inte efter månadsskiftet.", status: "Stöds av intervjuerna" },
        ],
      },
      {
        label: "Testa först",
        highlight: true,
        items: [
          { text: "Samma ID kopplar kunden i Tid och Fakturering. Annars fungerar inte motorn.", status: "Falsifierad → ny lösning · Projekt-ID opålitligt → Referensfältet", key: true },
          { text: "Lönekostnad per konsult kan hämtas från Fortnox Lön.", status: "Delvis · Kräver att byrån använder Fortnox Lön" },
          { text: "Fortnox API tillåter datahämtning i nära realtid.", status: "Validerad" },
          { text: "Lönedata kan användas utan att bryta mot GDPR.", status: "Olöst · Förslag: aggregerad kostnad per roll" },
          { text: "Byråerna är beredda att lämna Excel.", status: "Delvis · En ”ja, helt”, andra har rigida rutiner" },
        ],
      },
      {
        label: "Mindre kritiskt",
        items: [
          { text: "Mindre manuell beräkning frigör tid för debiterbart arbete.", status: "Stöds av intervjuerna" },
        ],
      },
      {
        label: "Senare",
        items: [
          { text: "Konsulterna accepterar AI-förslag på tidrapporter.", status: "Ej testad" },
          { text: "Automatisk varning när marginalen faller under ett tröskelvärde.", status: "Ej testad" },
        ],
      },
    ],
    conclusion:
      "Den största risken var inte designen, utan datan. Projekt-ID visade sig opålitligt. Referensfältet på fakturan blev nyckeln som gör hela lösningen möjlig.",
  },

  // ── Paso 03 ──
  principle: {
    eyebrow: "03 · Princip · Från behov till princip",
    title: "Tre varv, ett löfte.",
    lead: "Mellan mars och maj gick jag från öppna frågor om byråledaren till en Value Proposition Canvas. Varje varv gjorde löftet smalare och mer konkret.",
    rounds: [
      {
        label: "Mars · Varv 1",
        title: "Fem frågor om byråledaren",
        sublabel: "Vad skulle ge lättnad direkt?",
        quote: "”Att någon säger tydligt: den här veckan tjänade eller förlorade du, utan att hen behöver räkna eller öppna en fil.”",
      },
      {
        label: "Mars · Varv 2",
        title: "Varje smärta fick en funktion",
        pairs: [
          { pain: "Systemen pratar inte med varandra", feature: "Koppla Tid, Fakturering och Lön" },
          { pain: "Ingen marginal per kund i realtid", feature: "Marginal per kund, direkt" },
          { pain: "Systemet visar bara det som redan förlorats", feature: "Varning innan förlusten uppstår" },
        ],
      },
      {
        label: "Maj · Varv 3",
        title: "Value Proposition Canvas",
        before: { label: "Innan", text: "Byråchefen öppnar Excel varje måndag, uppdaterar manuellt och ser förlusten först när det är för sent." },
        after: { label: "Efter", text: "Öppnar Fortnox klockan åtta och ser på tio sekunder vilket uppdrag som går med förlust. Ingen Excel." },
      },
    ],
    image: {
      src: "byraanalys-vpc-maj",
      alt: "Value Proposition Canvas. Till höger byråledarens önskemål, rädslor och behov; till vänster Byråanalys fördelar, smärtstillande funktioner och upplevelsen före och efter. Namn i källhänvisningarna är dolda.",
      caption: "Value Proposition Canvas · Maj 2026 · ”Efter”-siffrorna är en vision, inte ett resultat · Namn dolda",
    },
    statement: {
      label: "Principen",
      text: "”Den här veckan tjänade\neller förlorade du.”",
      body: "Det byråledaren behövde var ett tydligt svar utan egna beräkningar. Allt som inte hjälpte till att svara på den frågan fick vänta.",
    },
  },

  // ── Paso 04 ──
  lofi: {
    eyebrow: "04 · Lo-fi · Första försöket",
    title: "Allt på en gång.",
    lead: "Principen fanns redan i mars, men första försöket följde den inte: medarbetare, lönsamhet per kund och beläggningsprognos på samma yta. Det var granskningen som tvingade fram fokus. Konceptet hette då AHR-Motor. Namnet byttes senare till Byråanalys, eftersom ”AHR” inte sa något till en byråledare.",
    images: [
      {
        label: "Iteration 1 · Struktur",
        src: "byraanalys-lofi-iteration-1",
        alt: "Lo-fi wireframe av översikten med rubriken AHR-Motor, en hälsning till byråledaren, filterknappar och tre tomma innehållsytor.",
      },
      {
        label: "Iteration 2 · Allt på en gång",
        src: "byraanalys-lofi-iteration-2",
        alt: "Lo-fi wireframe där medarbetaröversikt, lönsamhet per kund och beläggningsprognos trängs på samma sida.",
      },
    ],
    caption: "Lo-fi · April 2026 · Exempeldata",
  },

  // ── Paso 05 ──
  review: {
    eyebrow: "05 · Granskning · Expertgranskning",
    title: "5 designers granskade. Designen ändrades.",
    lead: "Fem Product Designers på Fortnox granskade hi-fi-prototypen. Det var en expertgranskning, inte ett användartest: den fångar hierarki och kognitiv belastning, men inte om en byråledare förstår sin lönsamhet på tio sekunder.",
    quotes: [
      { text: "”Enkelhet är nyckeln. Den här vyn innehåller för mycket information.”", cite: "— Product Designer, Fortnox" },
      { text: "”Har du provat andra konfigurationer, till exempel en listvy istället för kortvy?”", cite: "— Product Designer, Fortnox" },
      { text: "”…vid klick på en rad, istället för att öppna en dialogruta, visar informationen till höger.”", cite: "— Product Designer, Fortnox" },
    ],
    decision: {
      label: "Beslut efter granskningen",
      title: "Feedbacken tog inte bort kortvyn. Den gav ett val.",
      body: "Med ”Visa som lista” känner både den visuella och den Excel-vana byråledaren igen sig, utan att datan ändras.",
    },
    views: [
      {
        label: "Kortvy · Överblick",
        text: "Varje kund som ett kort, sorterat efter status.",
        src: "byraanalys-kortvy",
        alt: "Lönsamhet per kund i kortvy: tolv kundkort sorterade efter status, förlust, risk och lönsam, var och ett med marginal, tid mot budget och genomsnittligt timarvode.",
      },
      {
        label: "Listvy · Som i Excel",
        text: "Samma data som tabell, för byråledare som tänker i Excel.",
        src: "byraanalys-listvy",
        alt: "Lönsamhet per kund i listvy: kunderna är grupperade som förlust, risk och lönsam med antal per grupp. Gruppen Risk är utfälld och visar marginal, tid mot budget och genomsnittligt timarvode för fyra kunder.",
      },
    ],
    fix: {
      label: "Vad jag skulle rätta",
      text: "Gul statustext för ”Risk” når inte 4,5:1 mot vit bakgrund (WCAG 1.4.3), och de gula ikonerna når inte 3:1 (1.4.11). Nästa iteration: en mörkare ton, med ikon och text kvar så att status aldrig hänger på färg.",
    },
  },

  // ── Lösningen ──
  solution: {
    id: "losningen",
    label: "Lösningen",
    title: "Full överblick\növer byrån –\npå 10 sekunder.",
    lead: "Tre lager: vad byråledaren ser, hur hen agerar och vad systemet hanterar i bakgrunden.",
    overview: {
      label: "A · Överblicken · Designmål, ej uppmätt ännu",
      src: "byraanalys-oversikt",
      alt: "Byråanalys översikt i Fortnox: en banner om fyra kunder med negativ marginal, veckans lönsamhet och beläggning, antal kunder per marginalstatus och två diagram över marginal och arbetsbelastning de senaste sex veckorna.",
      caption: "Hi-fi · Byråanalys översikt · Exempeldata",
    },
    flow: {
      label: "B · Flödet · Från förlust till åtgärd",
      title: "Byråledaren ser förlusten, öppnar uppdraget och fördelar det som återstår innan det blir en förlust.",
      src: "byraanalys-flode-sidopanel",
      alt: "Listvyn med en sidopanel öppen för uppdraget Deklaration: bevakningar, en kommentar, status för fakturering och knapparna Stäng och Godkänn. Personnamn är dolda.",
      caption: "Hi-fi · Exempeldata · Namn dolda",
      // Posición de los marcadores en % de la imagen (MarkerImage)
      markers: [
        { n: 1, x: 16.4, y: 70.5, title: "Ser förlusten", text: "Uppdrag med negativ marginal grupperas först, med ikon, text och procent." },
        { n: 2, x: 49.0, y: 38.3, title: "Öppnar uppdraget", text: "Sidopanelen visar bevakningar, rutiner och historik, utan att tappa listan." },
        { n: 3, x: 76.3, y: 96.4, title: "Agerar i tid", text: "Fördelar kvarstående uppgifter eller godkänner dem, innan timmar och kostnad hinner äta upp marginalen." },
      ],
    },
    system: {
      label: "C · Systemet · Bakom gränssnittet",
      title: "Varje skärm fick också sina felvägar.",
      lead: "Innan hi-fi kartlade jag hela systemet i FigJam: aktivering, datahämtning från tre moduler, lönsamhet per kund och vad som händer när något går fel.",
      stats: [
        { value: "25", text: "noder dokumenterade" },
        { value: "4", text: "kategorier per nod: innehåll, systemlogik, åtgärder, tillstånd" },
        { value: "6", text: "tillstånd för laddningsskärmen" },
        { value: "3", text: "felvägar: tomt läge, partiell data, API-fel" },
      ],
      src: "byraanalys-happy-flow",
      alt: "Översikt av systemflödet i FigJam: grupper för aktivering, dashboard, lönsamhet per kund, tomt läge och partiell data, kopplade med pilar och anteckningar.",
      caption: "Happy flow i FigJam · Översikt av omfattningen, inte avsedd att läsas i detalj",
    },
  },

  // ── Resultatet ──
  result: {
    label: "Resultatet",
    title: "3 av 4 mål uppnådda.",
    goals: [
      { label: "Problem · Uppnått", title: "Rotorsaken", text: "Ingen datakoppling mellan Tid, Fakturering och Lön — en grundsmärta som samtliga byråer delade.", done: true },
      { label: "Feasibility · Uppnått", title: "Nyckeln", text: "Referensfältet på fakturan kan koppla ihop all data. Validerat med två interna utvecklingsteam.", done: true },
      { label: "Riktning · Uppnått", title: "Fokus", text: "Från tre vyer till en: lönsamhet per kund. Efter feedback från 5 Product Designers på Fortnox.", done: true },
      { label: "Användbarhet · Ej testad ännu", title: "Testet", text: "Användbarhetstest med byråledare är nästa steg. Fyra deltagare är redan identifierade.", done: false },
    ],
    note: [
      "Varför det inte testades: konceptet krävde riktig data från alla tre moduler, och kopplingen var ännu inte byggd.",
      "Tidig signal: på frågan om hon skulle ersätta Excel svarade en byråledare ”Ja, helt”.",
    ],
  },

  // ── Reflektion ──
  reflection: {
    label: "Reflektion",
    title: "Vad jag tar med mig.",
    lead: "Researchen höll. Sex djupintervjuer gav tydliga, samstämmiga mönster, och jag står fortfarande bakom frågorna jag ställde och insikterna de gav. Det jag skulle ha gjort annorlunda handlar om designprocessen.",
    listLabel: "Det jag skulle ha gjort annorlunda",
    items: [
      { num: "01", title: "Feasibility hör hemma i discovery", text: "Referensfältet hittades bara för att jag pratade med utvecklarna tidigt. Hade det kommit sent hade lösningen byggts på fel grund." },
      { num: "02", title: "En princip måste följas, inte bara skrivas", text: "Principen fanns redan i mars, men det krävdes en granskning för att designen skulle följa den. Nästa gång prövar jag varje skiss mot principen direkt." },
      { num: "03", title: "Bygga på designsystemet, även när det rör sig", text: "Fortnox designsystem byggdes om under hela projektet, och jag improviserade egna komponenter. Med mer tid hade jag följt det nya systemet fullt ut och testat med riktig data. Det hade ökat chansen att Byråanalys gått vidare mot implementation." },
    ],
    closing: "Projektet lärde mig mer än jag hann omsätta i praktiken. Det är den erfarenheten jag vill bygga vidare på, tillsammans med ett mer erfaret team.",
  },

  // ── Nästa ──
  next: {
    label: "Fler projekt",
    title: "Nästa",
    items: [
      { tag: "UX/UI Design", title: "OAK", sub: "Gymplanerare Hi-Fi Prototyp", href: "projekter/oak-case", cta: "Läs mer →" },
      // EasyPractice (UX + WCAG) vuelve cuando exista el bloque de accesibilidad y haya permiso de la empresa.
      { tag: "Frontend · React", title: "Solenia", sub: "E-handelsprojekt", href: "https://solenia.netlify.app/", cta: "Besök sajten ↗" },
    ],
  },
};

export const byraanalys = { sv };
