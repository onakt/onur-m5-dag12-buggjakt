import type { Ratt, KorgRad } from "./typer";
import { formateraPris } from "./pris";
import { totalPris } from "./korg";

export function visaMeny(container: HTMLElement, meny: Ratt[]): void {
  container.replaceChildren();
  for (const ratt of meny) {
    const kort = document.createElement("article");
    const bild = document.createElement("img");
    bild.src = ratt.bild;
    bild.alt = "";
    const rubrik = document.createElement("h3");
    rubrik.textContent = ratt.namn;
    const pris = document.createElement("p");
    pris.textContent = formateraPris(ratt.pris);
    const knapp = document.createElement("button");
    knapp.type = "button";
    knapp.className = "lagg-till";
    knapp.dataset.id = String(ratt.id);
    knapp.setAttribute("aria-label", `Lägg till ${ratt.namn}`);
    knapp.textContent = "Lägg i korgen";
    kort.append(bild, rubrik, pris, knapp);
    container.append(kort);
  }
}

export function visaKorg(container: HTMLElement, korg: KorgRad[], meny: Ratt[], kommentar: string): void {
  const ul = document.createElement("ul");
  for (const rad of korg) {
    const ratt = meny.find((r) => r.id === rad.id);

    if (ratt) {
      const li = document.createElement("li");
      li.textContent = `${rad.antal} × ${ratt.namn}`;

      const knapp = document.createElement("button");
      knapp.type = "button";
      knapp.className = "ta-bort";
      knapp.dataset.id = String(rad.id);
      knapp.setAttribute("aria-label", `Ta bort ${ratt.namn}`);
      knapp.textContent = "Ta bort";

      li.append(knapp);
      ul.append(li);
    }
  }
  const pSumma = document.createElement("p");
  pSumma.className = "summa";
  pSumma.textContent = `Summa: ${formateraPris(totalPris(korg, meny))}`;

  const element = [ul, pSumma];
  if (kommentar) {
    const pKommentar = document.createElement("p");
    pKommentar.className = "kommentar";
    pKommentar.textContent = `Till köket: ${kommentar}`;
    element.push(pKommentar);
  }
  container.replaceChildren(...element);
}

export function visaStatus(element: HTMLElement, text: string): void {
  element.textContent = text;
}
