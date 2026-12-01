# Kvalitetslista

Gå igenom listan för appen när buggarna är rättade, och igen före redovisningen. Bocka av `[x]` och skriv något kort när du kollat. Ett `[ ]` du inte kan bocka av är en brist att åtgärda eller förklara.

## 1. Funktion
- [X] Alla tester är gröna (`tests.html`).
- [X] Varje bugg du rättat har ett eget test som var rött före rättningen.
- [X] Appen fungerar när localStorage är tom, och när den innehåller skräp.
- [X] Appen fungerar med Network på *Offline* (felmeddelande, inte vit sida).
- [X] Appen fungerar med *Slow 3G* (laddar-läge syns).
- [X] Inget i Console: inga röda fel, inga gula varningar du inte kan förklara.

## 2. Tillgänglighet
- [X] Hela appen går att använda med bara tangentbordet (Tab, Enter, Space). Fokus syns hela tiden.
- [X] Alla bilder har `alt` (eller `alt=""` om de bara är dekoration).
- [X] Alla formulärfält har en synlig `label` kopplad med `for` och `id`.
- [/] Ändringar som användaren inte ser direkt (status, fel, laddar) ligger i en region med `aria-live` eller `role="status"` / `role="alert"`.
**Kommentar**: Jag har lagt till role="status" och aria-live="polite" för att meddela användaren när en rätt läggs till i korgen. Däremot verkar det inte fungera när jag tar bort en produkt. 
- [X] Knappar har en begriplig text eller `aria-label`.
- [X] Färgkontrasten är minst 4.5:1 för vanlig text (kontrollera i DevTools eller Lighthouse).
- [X] Sidan fungerar vid 200 % zoom utan att innehåll försvinner eller kräver sidscroll.

## 3. Säkerhet
- [X] Ingen `innerHTML` med data som kommer från användare eller nätet.
- [X] Inga hemliga nycklar eller lösenord i koden eller historiken (`git log -p` sök på "key", "token").
- [X] `.gitignore` finns och innehåller `.env`, `node_modules/` och `*.log`.
- [X] Data från `localStorage` och `fetch` valideras innan den används.

## 4. Kodkvalitet
- [X] Inga `var`, inga `==` (förutom medvetet `== null`).
- [X] Inga magiska tal eller texter som upprepas på flera ställen.
- [X] Ingen funktion är längre än omkring 25 rader eller gör mer än en sak.
- [X] Inga bortkommenterade kodblock, inga `console.log` kvar för felsökning.
**Kommentar**: Finns ett kodblock i tests-egna.ts som mall, så jag valde att behålla den.
- [X] Namnen säger vad sakerna är. Inga `x`, `tmp`, `data2`.
- [X] Rena funktioner är skilda från DOM och nätkod.

## 5. Prestanda och mätning (Lighthouse)
Kör Lighthouse (F12, fliken Lighthouse, läge *Navigation*, *Mobile*) och fyll i:

| Kategori | Poäng före | Poäng efter | Mål |
|---|---|---|---|
| Performance |92|87| 90+ |
| Accessibility |91|100| 95+ |
| Best Practices |96|100| 95+ |
| SEO |75|92| 90+ |

Vad var det viktigaste Lighthouse hittade, och vad gjorde du åt det?
Jag tror att det var just att bilderna saknade alt-text. Jag löste det genom att lägga till en tom sträng (eftersom bilderna är dekorativa) som alt-text för varje bild.

## 6. Dokumentation
- [X] README förklarar vad appen gör och hur man startar den.
- [X] Det står hur man kör testerna.
- [X] Planerade val och avvägningar är nedskrivna (`docs/`). (Jag har lagt kommentarer i KVALITETSLISTA.md och buggjakt.md)
