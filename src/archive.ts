import type { PositionGroup } from "./types";

const UNIT_MS: Record<string, number> = {
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
  w: 604_800_000,
};

export interface ArchiveGroups {
  active: PositionGroup[];
  recentArchive: PositionGroup[];
  oldArchive: PositionGroup[];
}

export function parseDuration(value = "30d"): number {
  const match = /^(\d+(?:\.\d+)?)\s*([mhdw])$/i.exec(value.trim());
  if (!match) {
    throw new Error("archive_after must be a duration such as 12h, 30d, or 8w");
  }
  const amountText = match[1];
  const unitText = match[2];
  if (!amountText || !unitText) {
    throw new Error("archive_after is malformed");
  }
  const unit = UNIT_MS[unitText.toLowerCase()];
  if (!unit) throw new Error("archive_after uses an unsupported unit");
  const amount = Number(amountText);
  const duration = amount * unit;
  if (!Number.isFinite(duration) || duration < 0) {
    throw new Error("archive_after must be a non-negative duration");
  }
  return duration;
}

function lifecycleTimestamp(position: PositionGroup): number | undefined {
  const field: Record<string, string> = {
    closed: "closed_at",
    transferred: "transferred_at",
    burned: "burned_at",
  };
  const timestampField = field[position.status];
  if (!timestampField) return undefined;
  const value = position.attributes[timestampField];
  if (typeof value !== "string" || !value) return undefined;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function classifyArchive(
  positions: PositionGroup[],
  archiveAfterMs: number,
  now = Date.now(),
): ArchiveGroups {
  const result: ArchiveGroups = {
    active: [],
    recentArchive: [],
    oldArchive: [],
  };
  for (const position of positions) {
    if (position.status === "active" || position.status === "unknown") {
      result.active.push(position);
      continue;
    }
    const timestamp = lifecycleTimestamp(position);
    // Missing evidence-backed lifecycle time is never old enough to hide.
    if (timestamp === undefined || now - timestamp <= archiveAfterMs) {
      result.recentArchive.push(position);
    } else {
      result.oldArchive.push(position);
    }
  }
  return result;
}
