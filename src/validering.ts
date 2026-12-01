import type { Ratt, KorgRad } from "./typer";

export function arGiltigKorgRad(rad: unknown): rad is KorgRad {
  if (typeof rad !== "object" || rad === null) return false;

  const r = rad as Record<string, unknown>;

  return (
    typeof r.id === "number" &&
    typeof r.antal === "number" &&
    Number.isInteger(r.id) &&
    Number.isInteger(r.antal) &&
    r.id > 0 &&
    r.antal > 0
  );
}

export function arGiltigRatt(ratt: unknown): ratt is Ratt {
  if (typeof ratt !== "object" || ratt === null) return false;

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