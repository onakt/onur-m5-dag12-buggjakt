import type { Ratt } from "./typer";
import { arGiltigRatt } from "./validering";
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
  return data;
}