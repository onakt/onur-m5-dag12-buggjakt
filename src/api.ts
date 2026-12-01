import type { Ratt } from "./typer";
// Hämtar menyn från data/meny.json.
export async function hamtaMeny(fetchFn: typeof fetch = fetch): Promise<Ratt[]> {
  const svar = await fetchFn("data/meny.json");

  if (!svar.ok) {
    throw new Error("Kunde inte hämta menyn.");
  }

  const data: unknown = await svar.json();

  if (!Array.isArray(data) || !data.every(arGiltigRatt)) {
    throw new Error("Ogiltigt menyformat.");
  }
  return (await svar.json()) as Ratt[];
}

// Validera egenskaper och datatyper för en rätt
function arGiltigRatt(ratt: unknown ): ratt is Ratt {
  if (typeof ratt !== "object" || ratt === null) {
    return false;
  }

  const r = ratt as Record<string, unknown>;

  return (
    typeof r.id === "number" &&
    typeof r.namn === "string" &&
    typeof r.pris === "number" &&
    typeof r.kategori === "string" &&
    typeof r.vegetarisk === "boolean" &&
    typeof r.bild === "string" &&
    (r.beskrivning === undefined || typeof r.beskrivning === "string")
  );
}