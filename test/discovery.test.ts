import { describe, expect, it } from "vitest";

import { discoverEntities } from "../src/discovery";
import type { CardConfig } from "../src/types";
import { entity, hass, positionStates } from "./fixtures";

const config: CardConfig = {
  type: "custom:uniswap-v3-positions-card",
  config_entry_id: "entry-1",
};

describe("dynamic discovery", () => {
  it("handles no positions", () => {
    const result = discoverEntities(hass({}), config);
    expect(result.positions).toEqual([]);
  });

  it("groups one position by stable attributes with arbitrary token metadata", () => {
    const result = discoverEntities(hass(positionStates("42")), config);
    expect(result.positions).toHaveLength(1);
    const position = result.positions[0];
    expect(position?.positionId).toBe("42");
    expect(position?.attributes.token_0_symbol).toBe("ARBX");
    expect(position?.attributes.token_1_decimals).toBe(13);
  });

  it("groups several positions without parsing entity IDs", () => {
    const states = { ...positionStates("1"), ...positionStates("9001") };
    const result = discoverEntities(hass(states), config);
    expect(result.positions.map((item) => item.positionId).sort()).toEqual([
      "1",
      "9001",
    ]);
  });

  it("survives an entity ID rename", () => {
    const states = positionStates("42");
    const old = states["sensor.position_42_status"];
    if (!old) throw new Error("fixture status entity is missing");
    delete states["sensor.position_42_status"];
    old.entity_id = "sensor.my_favorite_nft";
    states[old.entity_id] = old;
    expect(discoverEntities(hass(states), config).positions[0]?.status).toBe("active");
  });

  it("ignores registry-disabled entities and tolerates missing optional metrics", () => {
    const state = entity("sensor.value", "total_position_value", "100", "42");
    const home = hass({ [state.entity_id]: state });
    home.entities = {
      [state.entity_id]: {
        platform: "defi_portfolio",
        config_entry_id: "entry-1",
        disabled_by: "user",
      },
    };
    expect(discoverEntities(home, config).positions).toHaveLength(0);

    const requiredOnly = entity("sensor.status", "status", "active", "42");
    expect(
      discoverEntities(hass({ [requiredOnly.entity_id]: requiredOnly }), config)
        .positions,
    ).toHaveLength(1);
  });

  it("discovers a newly added position on the next hass state object", () => {
    const first = discoverEntities(hass(positionStates("1")), config);
    const second = discoverEntities(
      hass({ ...positionStates("1"), ...positionStates("2") }),
      config,
    );
    expect(first.positions).toHaveLength(1);
    expect(second.positions).toHaveLength(2);
  });

  it("filters by device registry association", () => {
    const states = positionStates("1");
    const home = hass(states);
    home.entities = Object.fromEntries(
      Object.keys(states).map((id) => [id, { device_id: "wallet-device" }]),
    );
    expect(
      discoverEntities(home, { ...config, device_id: "wallet-device" }).positions,
    ).toHaveLength(1);
    expect(
      discoverEntities(home, { ...config, device_id: "other" }).positions,
    ).toHaveLength(0);
  });
});
