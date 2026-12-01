import type { KorgRad } from "./typer";
// Sparar och läser korgen i webbläsarens localStorage, så att den finns kvar efter omladdning.
const NYCKEL = "kafe-korg";

export function sparaKorg(korg: KorgRad[]): void {
  localStorage.setItem(NYCKEL, JSON.stringify(korg));
}

export function laddaKorg(): KorgRad[] {
  try {
    const text = localStorage.getItem(NYCKEL);
    if (!text) {
      return [];
    }
    const korg: unknown = JSON.parse(text);
    if (!Array.isArray(korg)) {
      return [];
    }
    return korg.filter(arGiltigKorgRad);
  } catch {
    return [];
  }
}

function arGiltigKorgRad(rad: unknown): rad is KorgRad {
  if (typeof rad !== "object" || rad === null) {
    return false;
  }

  const r = rad as Record<string, unknown>;

  return (
    typeof r.id === "number" && typeof r.antal === "number"
  );
}