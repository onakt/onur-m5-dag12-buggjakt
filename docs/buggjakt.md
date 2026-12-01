# Buggjakt: logg

Appen har **elva buggar**. Några syns som röda tester, andra syns bara om du läser koden, provar appen eller använder DevTools. Skriv en rad per bugg du hittar. Gör två omgångar: först prova och felsöka, sedan läsa koden.

## Omgång 1: prova och felsök (20 minuter)
Tid start: 13:21  Tid slut: 13:40

| # | Symptom (vad såg du?) | Fil och rad | Hur hittade du den? (test, DevTools, läsning) | Rättad? |
|---|---|---|---|---|
| 1 |När man kryssar i "bara vegetarisk" så får man rätter med kött i!!| |Prova appen|Nej|
| 2 |Jag kunde skapa en paragraf med <p> i "meddelande till köket"... antagligen används innerHTML()| |Prova appen|Nix|
| 3 |När jag lägger till en rätt i korgen så ökar antalet, men summan ändras inte| |Prova appen|Nej|
| 4 |Jag kan inte ta bort något från korgen| |Prova appen|Nej|
| 5 |När priset är 0 kr, så visas 0,00 kr| |Prova appen|Nej|
| 6 |formateraPris() visar decimaler även för heltal|pris.ts rad 3|console.log(formateraPris(35.00));|Nej|
| 7 |Ingen alt-text på bilderna|ui.ts rad 9|lighthouse och tittat i kod|Nej|

Antal buggar jag hittade i omgång 1: 7

## Omgång 2: läs koden (20 minuter)
Tid start: 13:55  Tid slut: 14:20

| # | Symptom eller misstanke | Fil och rad | Bekräftat med test eller DevTools? | Rättad? |
|---|---|---|---|---|
| 1 |Bara vegetariska rätter visar motsatsen|filter.ts rad 5|Läsa|Nej|
| 2 |taBort() använder splice() som ändrar originallistan|korg.ts rad 15|Läsa och tester|Nej|
| 3 |totalPris() tar inte hänsyn till antal|korg.ts rad 24|Läsa och tester|Nej|
| 4 |Glömt fel för JSON.parse|lagring.ts rad 14|Läsa|Nej|
| 5 |Rätter som läggs till i korgen syns inte.|main.ts rad 40|Läsa och testa|Nej|



Antal nya buggar jag hittade i omgång 2: 5

## Så hittade jag dem (strategi)
Vilka metoder fungerade bäst? (Rödgröna tester? Console? Network? Läsa koden?)


## Ett test per bugg
Pekar på vilket test i src/tests-egna.ts som visar varje bugg (rött före, grönt efter):

Vissa buggar som jag har listat i tabellerna testas redan i test.ts. Jag har valt att inte skriva egna tester för dessa, men rättar dem och beskriver det i commits.

| Omgång | Bugg# | Test |
|---|---|---|
|1 & 2| 1 |filtrera: bara vegetariskt visar endast vegetariska rätter|
|1| 2 |visaKorg: kundens kommentar visas som vanlig text|
|2| 3 |totalPris: beräknar priset för rätter|
|2| 3 |visaKorg: visar totalsumman för korgen|
|1| 3 |laggTill: hantera ID som en sträng|
|1| 7 |visaMeny: bilder som visas i menyn har en alt-text|
|2| 4 |laddaKorg: hanterar trasig JSON-data|
|2| 5 |visaKorg: ska visa rätter även om id i laggTill skickas som string|

## Reflektion
Vilken bugg var svårast att hitta, och varför? Vilken hade du aldrig hittat utan verktyg?

Den svåraste buggen att hitta var hanteringen av ID som skickades som sträng istället för nummer. Det var lite lurigt eftersom koden fungerade i de flesta fall, men kunde ge oväntade resultat när datatyperna inte stämde överens.

Buggen med osäker hantering av användarens kommentar hade jag förmodligen inte upptäckt utan tester och verktyg för att kontrollera hur innehållet renderades i DOM:en. Det blev tydligt hur viktigt det är att testa även sådant som verkar fungera vid första anblicken.
