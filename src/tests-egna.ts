// DINA tester. Skriv ett test för varje bugg du hittar, INNAN du rättar den. Testet ska vara rött först och grönt efter rättningen.
// Mall:
//
import { test, testAsync, assertEqual, assertTrue } from "./testlib";
import { laggTill, totalPris } from "./korg";
import { filtrera } from "./filter";
import type { KorgRad, Ratt } from "./typer";
import { visaKorg, visaMeny } from "./ui";
import { laddaKorg } from "./lagring";
/* test("laggTill: id som sträng ökar samma rad", () => {
    assertEqual(laggTill([{ id: 1, antal: 1 }], "1"), [{ id: 1, antal: 2 }]);
}); */
//
// För tester som rör DOM: skapa element med document.createElement i testet.
// För localStorage: localStorage.setItem("kafe-korg", "{trasig") och kontrollera att laddaKorg() inte kraschar.
const meny: Ratt[] = [
    { id: 1, namn: "Bulle", pris: 35, kategori: "bakverk", vegetarisk: true, bild: "./images/bulle.svg" },
    { id: 2, namn: "Kaffe", pris: 32.5, kategori: "dryck", vegetarisk: true, bild: "./images/kaffe.svg" },
    { id: 3, namn: "Macka", pris: 59, kategori: "lunch", vegetarisk: false, bild: "./images/smorgas.svg" },
];

test("filtrera: bara vegetariskt visar endast vegetariska rätter", () => {
    const vegetariskaRatter = filtrera(meny, "alla", true);
    assertEqual(vegetariskaRatter.length === 2, true);
    assertEqual(vegetariskaRatter.every((ratt) => ratt.vegetarisk), true);
});

test("visaKorg: kundens kommentar visas som vanlig text", () => {
    const container = document.createElement("div");
    const kommentar = "<img src=x onerror=alert(1)>";

    visaKorg(container, [], meny, kommentar);

    // Kolla att ingen bild har lagts till via innerHTML och att hela kommentaren finns som text
    assertEqual(container.querySelector("img") === null, true);
    assertEqual(container.textContent?.includes(kommentar), true);
});

test("totalPris: beräknar priset för rätter", () => {
    const korg: KorgRad[] = [{ id: 1, antal: 3 }];

    assertEqual(totalPris(korg, meny), 105);
});

test("visaKorg: visar totalsumman för korgen", () => {
    const container = document.createElement("div");
    const korg: KorgRad[] = [{ id: 1, antal: 2 }, { id: 2, antal: 1 }];

    visaKorg(container, korg, meny, "");

    const summa = container.querySelector(".summa");

    assertEqual(summa !== null, true);
    assertEqual(summa?.textContent?.includes("102,50"), true);
});

test("laggTill: hantera ID som en sträng", () => {
    const korg = [{ id: 1, antal: 2 }];

    const resultat = laggTill(korg, "1");

    assertEqual(resultat[0].antal, korg[0].antal + 1);
});

test("visaMeny: bilder som visas i menyn har en alt-text", () => {
    const container = document.createElement("div");

    visaMeny(container, meny);

    const bilder = container.querySelectorAll("img");
    bilder.forEach((bild) => {
        assertEqual(bild.hasAttribute("alt"), true);
    });
});

test("laddaKorg: hanterar trasig JSON-data", () => {
    try {
        localStorage.setItem("kafe-korg", "{trasig");
        const resultat = laddaKorg();

        assertEqual(resultat.length, 0);
    } finally {
        // Glöm inte rensa localStorage... hehe
        localStorage.removeItem("kafe-korg");
    }
});

test("visaKorg: ska visa rätter även om id i laggTill skickas som string", () => {
    const container = document.createElement("div");
    const korg: KorgRad[] = [];
    const nyKorg = laggTill(korg, "1");

    visaKorg(container, nyKorg, meny, "");

    assertEqual(container.innerHTML.includes("1 × Bulle"), true);
    assertEqual(container.innerHTML.includes("Summa: 35"), true);
});

/* test("visaKorg: visar rätt antal och namn med knappen ta-bort", () => {
    const container = document.createElement("div");
    const korg: KorgRad[] = [{ id: 1, antal: 2}];
    
    visaKorg(container, korg, meny, "");

    const lista = container.querySelector("ul");
    const knapp = container.querySelector(".ta-bort");
    const summa = container.querySelector(".summa");

    assertEqual(lista !== null, true);
    assertEqual(lista?.textContent?.includes("2 × Bulle"), true);
    assertEqual(knapp !== null, true);
    assertEqual(knapp?.getAttribute("data-id"), "1");
}); */