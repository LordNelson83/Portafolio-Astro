# BYRÅANALYS · FORTNOX · EXAMENSARBETE 2025–2026

## Byråledare arbetade i mörkret.

Byråer hade kunder. Byråer hade siffror. Men ingen visste vad som faktiskt var lönsamt.

---

## PROBLEMET

### Sluta slösa tid på manuell sammanslagning i Excel.

När Tid, Fakturering och Lön saknar direktkoppling tvingas användaren att exportera data manuellt till Excel. Det tar tid från det som faktiskt driver byrån framåt.

### SKALAN PÅ PROBLEMET

* **6** – Intervjuer med 7 byråägare & byråledare
* **6** – Återkommande smärtmönster
* **Alla** – Byråer sammanställde lönsamhet manuellt i Excel

### VAD BYRÅLEDARNA SA

> "Vi har ingenting som riktigt täcker allt — vi jobbar lite all over the place."\
> — *VD, redovisningsbyrå*

---

## FRÅN PROBLEM TILL LÖSNING

### Så hittade vi vägen.

Fem steg där varje steg besvarade en fråga och lämnade ett beslut.

**PROCESSEN**

1. **01 Möjlighet** – Vilken gren först?
2. **02 Risk** – Kan datan kopplas? Referensfältet
3. **03 Princip** – Vad ska svaret vara?
4. **04 Lo-fi** – Allt på en gång
5. **05 Granskning** – 5 designers på Fortnox

---

## 01 · MÖJLIGHET · OPPORTUNITY SOLUTION TREE

### Vi valde roten, inte symptomen.

Tre möjligheter kom ur intervjuerna. Utan datakoppling mellan Tid, Fakturering och Lön går ingen av de andra att lösa, så den grenen valdes först.

* **PRODUCT OUTCOME · MÅL:** Öka projektens genomsnittliga nettomarginal med 15 % inom sex månader.

| SYNLIGHET | LÖNSAMHETSBLINDHET | NÖDAVDELNING · VALD GREN |
| :--- | :--- | :--- |
| "Jag har ingen realtidsöverblick över nettomarginalen per kund." | "Jag kan inte skilja på arbete som tjänar pengar och arbete som förlorar pengar." | "Bristen på koppling mellan Tid, Fakturering och Lön tvingar mig att arbeta i mörkret i Excel." |
| **LÖSNINGSIDÉ · SENARE:** Kontrollpanel med marginal per kund + incheckningsverktyg | **KONVERGERAR:** Leder till samma lösning -> | **VALD LÖSNING:** Integrerad motor som automatiskt kombinerar tid-, kostnads- och fakturadata |

---

## 02 · RISK · ASSUMPTION MAP

### Största risken: kan systemen ens prata med varandra?

Alla antaganden kartlades efter hur mycket vi visste och hur illa det vore om vi hade fel. Det farligaste testades först, med Fortnox utvecklingsteam, innan något designades i hi-fi.

### HÖG PÅVERKAN OM VI HAR FEL

**VI VET REDAN (GRUNDEN)**

* Manuell Excel är en kritisk risk: allt hänger på en person. *(Stöds av intervjuerna)*
* Byråchefer vill se lönsamheten i realtid, inte efter månadsskiftet. *(Stöds av intervjuerna)*

**VI VET INTE (TESTA FÖRST)**

* **Samma ID kopplar kunden i Tid och Fakturering.** Annars fungerar inte motorn.\
  *FALSIFIERAD — NY LÖSNING · PROJEKT-ID OPÅLITLIGT · REFERENSFÄLTET*
* **Lönekostnad per konsult kan hämtas från Fortnox Lön.**\
  *DELVIS · KRÄVER ATT BYRÅN ANVÄNDER FORTNOX LÖN*
* **Fortnox API tillåter datahämtning i nära realtid.**\
  *VALIDERAD*
* **Lönedata kan användas utan att bryta mot GDPR.**\
  *OLÖST · FÖRSLAG: AGGREGERAD KOSTNAD PER ROLL*
* **Byråerna är beredda att lämna Excel.**\
  *DELVIS · EN "JA, HELT", ANDRA HAR RIGIDA RUTINER*

### LÅG PÅVERKAN

**MINDRE KRITISKT**

* Mindre manuell beräkning frigör tid för debiterbart arbete. *(Stöds av intervjuerna)*

**SENARE**

* Konsulterna accepterar AI-förslag på tidrapporter. *(Ej testad)*
* Automatisk varning när marginalen faller under ett tröskelvärde. *(Ej testad)*

> **Den största risken var inte designen, utan datan. Projekt-ID visade sig opålitligt. Referensfältet på fakturan blev nyckeln som gör hela lösningen möjlig.**

---

## 03 · PRINCIP · FRÅN BEHOV TILL PRINCIP

### Tre varv, ett löfte.

Mellan mars och maj gick jag från öppna frågor om byråledaren till en Value Proposition Canvas. Varje varv gjorde löftet smalare och mer konkret.

* **MARS · VARV 1 – Fem frågor om byråledaren**\
  *Vad skulle ge lättnad direkt?*\
  "Att någon säger tydligt: den här veckan tjänade eller förlorade du, utan att hen behöver räkna eller öppna en fil."
* **MARS · VARV 2 – Varje smärta fick en funktion**
  * Systemen pratar inte med varandra -> **Koppla Tid, Fakturering och Lön**
  * Ingen marginal per kund i realtid -> **Marginal per kund, direkt**
  * Systemet visar bara det som redan förlorats -> **Varning innan förlusten uppstår**
* **MAJ · VARV 3 – Value Proposition Canvas**
  * **INNAN:** Byråchefen öppnar Excel varje måndag, uppdaterar manuellt och ser förlusten först när det är för sent.
  * **EFTER:** Öppnar Fortnox klockan åtta och ser på tio sekunder vilket uppdrag som går med förlust. Ingen Excel.

*(VALUE PROPOSITION CANVAS · MAJ 2026 · "EFTER"-SIFFRORNA ÄR EN VISION, INTE ETT RESULTAT · NAMN DOLDA)*

> **"Den här veckan tjänade eller förlorade du."**\
> Det byråledaren behövde var ett tydligt svar utan egna beräkningar. Allt som inte hjälpte till att svara på den frågan fick vänta.

---

## 04 · LO-FI · FÖRSTA FÖRSÖKET

### Allt på en gång.

Principen fanns redan i mars, men första försöket följde den inte: medarbetare, lönsamhet per kund och beläggningsprognos på samma yta. Det var granskningen som tvingade fram fokus. Konceptet hette då AHR-Motor. Namnet byttes senare till Byråanalys, eftersom "AHR" inte sa något till en byråledare.

* **ITERATION 1 · STRUKTUR** – AHR-Motor / Översikt
* **ITERATION 2 · ALLT PÅ EN GÅNG** – AHR-Motor / Översikt (Medarbetaröversikt, Lönsamhet per kund, Beläggningsprognos kommande vecka)

*(LO-FI · APRIL 2026 · EXEMPELDATA)*

---

## 05 · GRANSKNING · EXPERTGRANSKNING

### 5 designers granskade. Designen ändrades.

Fem Product Designers på Fortnox granskade hi-fi-prototypen. Det var en expertgranskning, inte ett användartest: den fångar hierarki och kognitiv belastning, men inte om en byråledare förstår sin lönsamhet på tio sekunder.

> "Enkelhet är nyckeln. Den här vyn innehåller för mycket information."\
> — *PRODUCT DESIGNER, FORTNOX*

> "Har du provat andra konfigurationer, till exempel en listvy istället för kortvy?"\
> — *PRODUCT DESIGNER, FORTNOX*

> "...vid klick på en rad, istället för att öppna en dialogruta, visar informationen till höger."\
> — *PRODUCT DESIGNER, FORTNOX*

### BESLUT EFTER GRANSKNINGEN

**Feedbacken tog inte bort kortvyn. Den gav ett val.**\
Med "Visa som lista" känner både den visuella och den Excel-vana byråledaren igen sig, utan att datan ändras.

* **KORTVY · ÖVERBLICK:** Varje kund som ett kort, sorterat efter status.
* **LISTVY · SOM I EXCEL:** Samma data som tabell, för byråledare som tänker i Excel.

> **VAD JAG SKULLE RÄTTA:**\
> Gul statustext för "Risk" når inte 4.5:1 mot vit bakgrund (WCAG 1.4.3), och de gula ikonerna når inte 3:1 (1.4.11). Nästa iteration: en mörkare ton, med ikon och text kvar så att status aldrig hänger på färg.

---

## LÖSNINGEN

### Full överblick över byrån — på 10 sekunder.

Tre lager: vad byråledaren ser, hur hen agerar och vad systemet hanterar i bakgrunden.

### A · ÖVERBLICKEN · DESIGNMÅL, EJ UPPNÅTT ÄNNU

*(Hi-fi · Byråanalys översikt · Exempeldata)*\
Vistas: Veckoöversikt, Marginalöversikt, Marginal (senaste 6 veckorna), Arbetsbelastning.

### B · FLÖDET · FRÅN FÖRLUST TILL ÅTGÄRD

**Byråledaren ser förlusten, öppnar uppdraget och fördelar det som återstår innan det blir en förlust.**

1. **Ser förlusten:** Uppdrag med negativ marginal grupperas först, med ikon, text och procent.
2. **Öppnar uppdraget:** Sidopanelen visar bevakningar, rutiner och historik, utan att tappa listan.
3. **Agerar i tid:** Fördelar kvarstående uppgifter eller godkänner dem, innan timmar och kostnad hinner äta upp marginalen.

### C · SYSTEMET · BAKOM GRÄNSSNITTET

**Varje skärm fick också sina felvägar.** Innan hi-fi kartlade jag hela systemet i FigJam: aktivering, datahämtning från tre moduler, lönsamhet per kund och vad som händer när något går fel.

* **25** – noder dokumenterade
* **4** – kategorier per nod: innehåll, systemlogik, åtgärder, tillstånd
* **6** – tillstånd för laddningsskärmen
* **3** – felvägar: tomt läge, partiell data, API-fel

*(HAPPY FLOW I FIGJAM · ÖVERSIKT AV OMFATTNINGEN, INTE AVSEDD ATT LÄSAS I DETALJ)*

---

## RESULTATET

### 3 av 4 mål uppnådda.

* **PROBLEM · UPPNÅTT – Rotorsaken:** Ingen datakoppling mellan Tid, Fakturering och Lön — en grundsmärta som samtliga byråer delade.
* **FEASIBILITY · UPPNÅTT – Nyckeln:** Referensfältet på fakturan kan koppla ihop all data. Validerat med två interna utvecklingsteam.
* **RIKTNING · UPPNÅTT – Fokus:** Från tre vyer till en: lönsamhet per kund. Efter feedback från 5 Product Designers på Fortnox.
* **ANVÄNDBARHET · EJ TESTAD ÄNNU – Testet:** Användbarhetstest med byråledare är nästa steg. Fyra deltagare är redan identifierade.

Varför det inte testades: konceptet krävde riktig data från alla tre moduler, och kopplingen var ännu inte byggd. Tidig signal: på frågan om hon skulle ersätta Excel svarade en byråledare "Ja, helt".

---

## REFLEKTION

### Vad jag tar med mig.

Researchen höll. Sex djupintervjuer gav tydliga, samstämmiga mönster, och jag står fortfarande bakom frågorna jag ställde och insikterna de gav. Det jag skulle ha gjort annorlunda handlar om designprocessen.

**DET JAG SKULLE HA GJORT ANNORLUNDA**

1. **Feasibility hör hemma i discovery:** Referensfältet hittades bara för att jag pratade med utvecklarna tidigt. Hade det kommit sent hade lösningen byggts på fel grund.
2. **En princip måste följas, inte bara skrivas:** Principen fanns redan i mars, men det krävdes en granskning för att designen skulle följa den. Nästa gång prövar jag varje skiss mot principen direkt.
3. **Bygga på designsystemet, även när det rör sig:** Fortnox designsystem byggdes om under hela projektet, och jag improviserade egna komponenter. Med mer tid hade jag följt det nya systemet fullt ut och testat med riktig data. Det hade ökat chansen att Byråanalys gått vidare mot implementation.

> **Projektet lärde mig mer än jag hann omsätta i praktiken. Det är den erfarenheten jag vill bygga vidare på, tillsammans med ett mer erfaret team.**

---

## FLER PROJEKT · NÄSTA

* **UX/UI Design · OAK** – Gymplanerare Hi-Fi Prototyp *(Läs mer ->)*
* **UX · WCAG · EasyPractice** – Tillgänglighetsanalys *(Läs mer ->)*