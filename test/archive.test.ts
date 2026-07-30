import { describe, expect, it } from "vitest";

import { classifyArchive, parseDuration } from "../src/archive";
import { discoverEntities } from "../src/discovery";
import type { CardConfig } from "../src/types";
import { hass, positionStates } from "./fixtures";

const config: CardConfig = { type: "custom:uniswap-v3-positions-card" };
const now = Date.parse("2026-07-29T12:00:00Z");

function group(id: string, status: string, timestamp?: Record<string, string>) {
  const states = positionStates(id, status);
  for (const state of Object.values(states)) {
    Object.assign(state.attributes, timestamp);
  }
  const result = discoverEntities(hass(states), config).positions[0];
  if (!result) throw new Error("fixture did not produce a position");
  return result;
}

describe("presentation-only archive", () => {
  it("parses durations and rejects ambiguous input", () => {
    expect(parseDuration("30d")).toBe(30 * 86_400_000);
    expect(parseDuration("12h")).toBe(12 * 3_600_000);
    expect(() => parseDuration("30")).toThrow();
  });

  it("keeps active positions prominent", () => {
    const result = classifyArchive([group("1", "active")], parseDuration("30d"), now);
    expect(result.active).toHaveLength(1);
  });

  it("never age-hides a closed position without reliable lifecycle time", () => {
    const result = classifyArchive([group("1", "closed")], parseDuration("30d"), now);
    expect(result.recentArchive).toHaveLength(1);
    expect(result.oldArchive).toHaveLength(0);
  });

  it("separates recent and old archived positions by supplied evidence", () => {
    const result = classifyArchive(
      [
        group("1", "closed", { closed_at: "2026-07-20T00:00:00Z" }),
        group("2", "transferred", {
          transferred_at: "2026-01-01T00:00:00Z",
        }),
        group("3", "burned", { burned_at: "2025-01-01T00:00:00Z" }),
      ],
      parseDuration("30d"),
      now,
    );
    expect(result.recentArchive.map((item) => item.positionId)).toEqual(["1"]);
    expect(result.oldArchive.map((item) => item.positionId)).toEqual(["2", "3"]);
  });

  it("moves a position into archive when lifecycle state changes", () => {
    const active = classifyArchive([group("1", "active")], parseDuration("30d"), now);
    const closed = classifyArchive(
      [group("1", "closed", { closed_at: "2026-07-29T11:00:00Z" })],
      parseDuration("30d"),
      now,
    );
    expect(active.active).toHaveLength(1);
    expect(closed.active).toHaveLength(0);
    expect(closed.recentArchive).toHaveLength(1);
  });
});
