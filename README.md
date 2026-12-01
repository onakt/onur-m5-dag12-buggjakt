# Dag 12 · Buggjakt och kvalitet

*Modul 5, UI/UX & Frontendutveckling (TypeScript), Lexicon IT-Proffs*

## Vad du ska göra idag

Du lär dig **felsöka**: hitta, förstå och rätta buggar systematiskt. Du jagar buggar i en liten kafé-app, skriver ett test för varje bugg innan du rättar den, och går igenom en **kvalitetslista** (funktion, tillgänglighet, säkerhet, kodkvalitet, Lighthouse).

## Bakgrund

Att skriva kod är en mindre del av jobbet än att hitta varför den inte fungerar. Idag får du en app som *nästan* fungerar. Den har elva buggar: fyra syns som röda tester, resten kräver att du provar appen, läser koden och använder DevTools. Du kommer också märka vilka metoder som hittar flest: att prova appen, att läsa koden och att använda DevTools.

## TypeScript idag: typer hittar vissa buggar, inte alla

- **Starten ger ett typfel direkt.** Kör `npm run typecheck` innan du gör något annat. Felet i `src/korg.ts` (`Type 'string' is not assignable to type 'number'`) är bugg 5, id som sträng från `dataset`, hittad av TypeScript utan test och utan att du klickat i appen.
- **Typer hittar inte logikbuggar.** Fel summa, fel helgtid, omvänt filter och XSS har alla rätt typer. Det är därför testerna och läsningen behövs. Skriv ner vilka av de elva buggarna som typkontrollen *hade kunnat* hitta med bättre typer.
- **`JSON.parse` ger `any`.** Det är därför `laddaKorg` kan krascha: typen säger "korg" men datat kan vara vad som helst. Rättningen är att behandla det som `unknown` och validera formen.
- **`fetch` ger `any` från `.json()`.** Typen `Ratt[]` är ett löfte du själv ger, inte något TypeScript kontrollerat.
- **Vite kör koden även med typfel.** Appen startar ändå. Typkontrollen är ett separat steg (`npm run typecheck`).

## Så arbetar du (samma som alltid)

1. **Forka** dagens repo på GitHub (*Fork → Create fork*).
2. **Klona din fork:** *Code → HTTPS → kopiera adressen*. I terminalen (Ctrl+ö i VS Code): `git clone <adressen>`. Öppna den nya mappen i VS Code.
3. **Installera verktygen, en gång per repo:** `npm install` i terminalen.
4. **Starta servern:** `npm run dev`. Öppna adressen den skriver ut (oftast `http://localhost:5173/`). Tryck F12 och välj fliken *Console*. Stoppa med Ctrl+C. Testsidan öppnar du på samma server: `http://localhost:5173/tests.html` (lägg till `/tests.html` efter adressen).
5. **Gör uppgiften.** Spara och kontrollera i webbläsaren och Console efter varje steg. Gör en commit efter varje avslutat steg: `git add .` och `git commit -m "Beskriv vad du gjorde"`.
6. **Kontrollera typerna:** `npm run typecheck`. Tyst betyder att alla typer stämmer. Röda understrykningar i VS Code är TypeScript som varnar.
7. **Skicka upp** när du är klar: `git push`.
8. **Lämna in i Microsoft Forms.**

Fastnar du: skriv ner exakt var och vad du försökt (och vilket felmeddelande du fick), och ta det först i nästa handledda pass. Problem med `npm` eller Node? Läs *Elevguide: Node, Vite och TypeScript*.

> Vite tar bara bort typerna och kör koden. Den kontrollerar dem inte. Sidan kan alltså köras trots röda understrykningar.

## Uppgiften steg för steg

### Steg 1. Klona, starta och prova appen

Forka repot, kör `git clone`, öppna i VS Code, starta Vite-servern på `index.html`. Lägg saker i korgen, ta bort, filtrera, skriv en kommentar, ladda om. Skriv i `docs/buggjakt.md` allt som verkar konstigt, innan du tittar i koden. Starta sedan `tests.html` och se vilka tester som är röda.

### Steg 2. Omgång 1: prova och felsök (20 minuter)

Sätt en timer på 20 minuter. Hitta så många buggar du kan. Använd Console, Elements, Network, Application (localStorage) och att läsa koden. Skriv en rad per bugg i tabellen: symptom, fil och rad, hur du hittade den. Rätta inget än. Räkna hur många du hittat.

### Steg 3. Omgång 2: läs koden (20 minuter)

Sätt en timer på 20 minuter till. Läs koden fil för fil och skriv vad varje funktion *faktiskt* gör. Jämför med vad den borde göra. Lägg till nya buggar i tabellen och notera hur du hittade dem (prova, DevTools eller läsa).

### Steg 4. Ett test per bugg (rött först)

För varje bugg: skriv ett test i `src/tests-egna.ts` som är RÖTT med buggen kvar. Först när du sett testet misslyckas rättar du buggen och ser testet bli grönt. Rätta en bugg i taget och prova appen efter varje. Buggar skymmer varandra: bugg 5 gör att korgen ser trasig ut och döljer andra fel. Ändra aldrig `src/tests.ts`.

### Steg 5. Rätta och commit en bugg i taget

En bugg, ett test, en commit. Skriv commit-meddelanden som beskriver felet, inte bara "fixade": till exempel `Rätta taBort: okänt id tog bort sista raden`. Kör `git log --oneline` när du är klar och se om historien berättar vad som hände.

### Steg 6. Kvalitetslistan

Öppna `docs/KVALITETSLISTA.md` och gå igenom den för appen. Kör Lighthouse (F12, Lighthouse, Mobile) före och efter dina rättningar och fyll i tabellen. Åtgärda det som är billigt att åtgärda, och skriv ner vad du lämnar och varför.

| Lighthouse | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
|Före|92|91|96|75|
|Efter|87|100|100|92|

Det som jag åtgärdar och som är billigt är att lägga till meta description och att lägga till alt-text till bilderna.
Den klagar på att robots.txt inte fungerar som den ska för crawling. Det är inget som vi gått igenom och jag väljer därför att lämna det.

### Steg 7. Räkna och reflektera

Fyll i sammanställningen i `docs/buggjakt.md`: hur många hittade du i omgång 1 och hur många i omgång 2. Vilka buggar hade du aldrig hittat utan ett verktyg? Skriv reflektionen. Fyll i Lighthouse (efter) i steg 6.

### Steg 8. Fördjupning (frivillig): axe

Installera tillägget *axe DevTools* i Chrome och kör det på appen. Hittar det något Lighthouse missade? Jämför.

## Kontrollista: så vet du att du är klar

- [X] Du har hittat och loggat så många buggar du kan (och räknat dem).
- [X] Du har gjort båda omgångarna (prova och läsa koden).
- [X] Varje bugg du rättat har ett test i `src/tests-egna.ts` som var rött före rättningen.
- [X] Alla tester (`src/tests.ts` och `src/tests-egna.ts`) är gröna.
- [X] `src/tests.ts` är oförändrad (`git diff src/tests.ts` är tom).
- [X] Du har kört Lighthouse före och efter och fyllt i tabellen.
- [X] Du har bockat av eller förklarat varje punkt i `KVALITETSLISTA.md` för appen.
- [X] Du har minst en commit per rättad bugg.

## Tips om du fastnar

- Börja med de röda testerna: de pekar rakt på fyra av buggarna.
- Hitta fler buggar genom att prova det konstiga: tom korg, många av samma, ta bort mitt i listan, trasig localStorage (Application-fliken), Offline.
- Läs koden högt. Skriv vad varje rad *faktiskt* gör, inte vad du tror att den gör.
- `console.log` före och efter misstänkta rader, eller använd *Sources*-fliken och sätt en breakpoint.
- Hittar du en bugg du inte kan skriva ett automatiskt test för (till exempel `aria-live`)? Skriv ner det i loggen: det är vad kvalitetslistan är till för.
- Lita aldrig på en teori om en bugg förrän du sett den själv, med ett test eller i DevTools.
- Fastnar du: ta en paus, gå tillbaka till symptomet, minska problemet tills du kan peka på en enda rad.

## Inlämning

**Deadline: imorgon klockan 09.00.** Allt lämnas in i Microsoft Forms. Du behöver inte redovisa något muntligt.

I formuläret fyller du i:

1. Länk till din fork av det här repot.
2. Reflektion: Vilken bugg var svårast att hitta, och varför? Vilken metod (prova, DevTools, läsa koden, testerna) hittade flest buggar? Vad gör du annorlunda nästa gång? Vilken av de elva buggarna hittade TypeScript åt dig, och vilka kan typer aldrig hitta?

## Vill du mer? (frivilligt)

- Skriv fem *nya* buggar i en kopia av appen och låt en kamrat jaga dem (utan att berätta vilka).
- Lägg till en `axe`-körning (tillägget) och jämför med Lighthouse.
- Skriv en `kontroll.mjs` (Node) som söker efter `innerHTML`, `var` och `==` i dina filer och rapporterar träffar.
