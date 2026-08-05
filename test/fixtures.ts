import type { HassEntity, HomeAssistantLike } from "../src/types";

export function entity(
  entityId: string,
  metricId: string,
  state: string,
  positionId?: string,
  attributes: Record<string, unknown> = {},
): HassEntity {
  return {
    entity_id: entityId,
    state,
    attributes: {
      integration_domain: "defi_portfolio",
      protocol: "uniswap_v3",
      metric_id: metricId,
      config_entry_id: "entry-1",
      chain_id: 42161,
      wallet_address: "0x1111111111111111111111111111111111111111",
      position_manager_address: "0xc36442b4a4522e871399cd717abdd847ab11fe88",
      resource_type:
        positionId === undefined ? "protocol_summary" : "protocol_position",
      resource_id: positionId ?? "wallet",
      ...(positionId === undefined ? {} : { position_id: positionId }),
      token_0_symbol: "ARBX",
      token_0_decimals: 7,
      token_0_address: "0x2222222222222222222222222222222222222222",
      token_1_symbol: "MOON",
      token_1_decimals: 13,
      token_1_address: "0x3333333333333333333333333333333333333333",
      ...attributes,
    },
  };
}

export function positionStates(
  id: string,
  status = "active",
  rangeState = "in_range",
): Record<string, HassEntity> {
  const prefix = `sensor.position_${id}`;
  const entries = [
    entity(`${prefix}_status`, "status", status, id, {
      status,
      range_state: rangeState,
    }),
    entity(`${prefix}_range_state`, "range_state", rangeState, id),
    entity(`${prefix}_fee_tier`, "fee_tier", "3000", id, {
      fee_tier: 3000,
    }),
    entity(`${prefix}_amount_0`, "position_amount_0", "1.2345678", id, {
      unit_of_measurement: "ARBX",
    }),
    entity(`${prefix}_amount_1`, "position_amount_1", "9.87654321", id, {
      unit_of_measurement: "MOON",
    }),
    entity(`${prefix}_value`, "total_position_value", "123.45", id, {
      unit_of_measurement: "EUR",
    }),
    entity(`${prefix}_fee_0`, "unclaimed_fee_amount_0", "0.0012", id, {
      unit_of_measurement: "ARBX",
    }),
    entity(`${prefix}_fee_1`, "unclaimed_fee_amount_1", "0.34", id, {
      unit_of_measurement: "MOON",
    }),
    entity(`${prefix}_fee_value`, "total_unclaimed_fee_value", "4.56", id, {
      unit_of_measurement: "EUR",
    }),
    entity(`${prefix}_current`, "current_pool_price", "2.5", id, {
      unit_of_measurement: "MOON/ARBX",
      reverse_value: "0.4",
    }),
    entity(`${prefix}_lower`, "lower_price_boundary", "2", id, {
      unit_of_measurement: "MOON/ARBX",
      reverse_value: "0.5",
    }),
    entity(`${prefix}_upper`, "upper_price_boundary", "4", id, {
      unit_of_measurement: "MOON/ARBX",
      reverse_value: "0.25",
    }),
    entity(`${prefix}_location`, "range_location_percentage", "25", id),
    entity(`${prefix}_lower_distance`, "distance_to_lower_boundary", "20", id, {
      unit_of_measurement: "%",
    }),
    entity(`${prefix}_upper_distance`, "distance_to_upper_boundary", "60", id, {
      unit_of_measurement: "%",
    }),
    entity(`${prefix}_age`, "data_age", "10", id),
    entity(
      `${prefix}_updated`,
      "last_successful_update",
      "2026-07-29T10:00:00+00:00",
      id,
    ),
  ];
  return Object.fromEntries(entries.map((item) => [item.entity_id, item]));
}

export function hass(states: Record<string, HassEntity>): HomeAssistantLike {
  return { states, entities: {}, language: "en" };
}
