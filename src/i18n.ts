export type MessageKey =
  | "active"
  | "closed"
  | "transferred"
  | "burned"
  | "unknown"
  | "in_range"
  | "below_range"
  | "above_range"
  | "archived"
  | "show_archived"
  | "hide_archived"
  | "unavailable"
  | "stale"
  | "last_updated"
  | "lower_limit"
  | "upper_limit"
  | "current_price"
  | "fee_tier"
  | "unclaimed_fees"
  | "position_value"
  | "amount"
  | "return_vs_holding"
  | "below_current_price"
  | "above_current_price"
  | "no_positions"
  | "positions"
  | "attention"
  | "configuration_error";

const EN: Record<MessageKey, string> = {
  active: "Active",
  closed: "Closed",
  transferred: "Transferred",
  burned: "Burned",
  unknown: "Unknown",
  in_range: "In range",
  below_range: "Below range",
  above_range: "Above range",
  archived: "Archived",
  show_archived: "Show archived positions",
  hide_archived: "Hide archived positions",
  unavailable: "Unavailable",
  stale: "Stale",
  last_updated: "Last updated",
  lower_limit: "Lower limit",
  upper_limit: "Upper limit",
  current_price: "Current price",
  fee_tier: "Fee tier",
  unclaimed_fees: "Unclaimed fees",
  position_value: "Position value",
  amount: "amount",
  return_vs_holding: "Return versus holding",
  below_current_price: "below current price",
  above_current_price: "above current price",
  no_positions: "No positions discovered",
  positions: "Positions",
  attention: "Need attention",
  configuration_error: "Configuration error",
};

const DE: Record<MessageKey, string> = {
  active: "Aktiv",
  closed: "Geschlossen",
  transferred: "Übertragen",
  burned: "Verbrannt",
  unknown: "Unbekannt",
  in_range: "Im Bereich",
  below_range: "Unterhalb des Bereichs",
  above_range: "Oberhalb des Bereichs",
  archived: "Archiviert",
  show_archived: "Archivierte Positionen anzeigen",
  hide_archived: "Archivierte Positionen ausblenden",
  unavailable: "Nicht verfügbar",
  stale: "Veraltet",
  last_updated: "Zuletzt aktualisiert",
  lower_limit: "Untere Grenze",
  upper_limit: "Obere Grenze",
  current_price: "Aktueller Preis",
  fee_tier: "Gebührenstufe",
  unclaimed_fees: "Nicht abgeholte Gebühren",
  position_value: "Positionswert",
  amount: "Menge",
  return_vs_holding: "Rendite gegenüber Halten",
  below_current_price: "unter dem aktuellen Preis",
  above_current_price: "über dem aktuellen Preis",
  no_positions: "Keine Positionen gefunden",
  positions: "Positionen",
  attention: "Benötigen Aufmerksamkeit",
  configuration_error: "Konfigurationsfehler",
};

export function localize(language: string | undefined, key: MessageKey): string {
  return (language?.toLowerCase().startsWith("de") ? DE : EN)[key];
}
