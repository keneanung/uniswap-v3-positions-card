import { describe, expect, it } from "vitest";

import { discoverEntities } from "../src/discovery";
import { sortPositions } from "../src/sort";
import type { CardConfig } from "../src/types";
import { hass, positionStates } from "./fixtures";

const config: CardConfig = { type: "custom:uniswap-v3-positions-card" };

describe("attention sorting", () => {
  it("prioritizes unavailable, below, above, then healthy", () => {
    const states = {
      ...positionStates("1", "active", "in_range"),
      ...positionStates("2", "active", "below_range"),
      ...positionStates("3", "active", "above_range"),
      ...positionStates("4", "active", "in_range"),
    };
    for (const state of Object.values(states)) {
      if (
        state.attributes.position_id === "4" &&
        state.attributes.metric_id === "data_age"
      ) {
        state.state = "unavailable";
      }
    }
    const groups = discoverEntities(hass(states), config).positions;
    expect(
      sortPositions(groups, "attention").map((position) => position.positionId),
    ).toEqual(["4", "2", "3", "1"]);
  });
});
