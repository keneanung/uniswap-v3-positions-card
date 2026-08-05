import { afterEach, describe, expect, it } from "vitest";

import { AaveV3PositionCard } from "../src/aave-card";
import type { AaveCardConfig, HassEntity } from "../src/types";
import { entity, hass } from "./fixtures";

const config: AaveCardConfig = { type: "custom:aave-v3-position-card" };

function aaveSummary(
  metric: string,
  state: string,
  attributes: Record<string, unknown> = {},
): HassEntity {
  return entity(`sensor.aave_${metric}`, metric, state, undefined, {
    protocol: "aave_v3",
    resource_type: "protocol_summary",
    resource_id: "wallet",
    ...attributes,
  });
}

function aaveReserve(
  metric: string,
  state: string,
  attributes: Record<string, unknown> = {},
): HassEntity {
  return entity(`sensor.aave_usdc_${metric}`, metric, state, undefined, {
    protocol: "aave_v3",
    resource_type: "aave_reserve",
    resource_id: "0xusdc",
    token_symbol: "USDC",
    collateral_enabled: true,
    ...attributes,
  });
}

function states(health = "1.82"): Record<string, HassEntity> {
  const items = [
    aaveSummary("health_factor", health, {
      health_factor_warning: 1.5,
      health_factor_target: 2,
    }),
    aaveSummary("total_collateral_value", "200", { unit_of_measurement: "USD" }),
    aaveSummary("total_debt_value", "50", { unit_of_measurement: "USD" }),
    aaveSummary("net_position_value", "150", { unit_of_measurement: "USD" }),
    aaveSummary("current_ltv", "25", { unit_of_measurement: "%" }),
    aaveSummary("liquidation_threshold", "80", { unit_of_measurement: "%" }),
    aaveSummary("supply_apy", "3.12", { unit_of_measurement: "%" }),
    aaveSummary("borrow_apy", "5.4", { unit_of_measurement: "%" }),
    aaveSummary("net_apy", "1.77", { unit_of_measurement: "%" }),
    aaveReserve("supplied_amount", "200", { unit_of_measurement: "USDC" }),
    aaveReserve("borrowed_amount", "50", { unit_of_measurement: "USDC" }),
    aaveReserve("supply_apy", "3.12", { unit_of_measurement: "%" }),
    aaveReserve("borrow_apy", "5.4", { unit_of_measurement: "%" }),
  ];
  return Object.fromEntries(items.map((item) => [item.entity_id, item]));
}

async function render(
  values: Record<string, HassEntity> = states(),
  override: Partial<AaveCardConfig> = {},
) {
  if (!customElements.get("aave-v3-position-card-test")) {
    customElements.define("aave-v3-position-card-test", AaveV3PositionCard);
  }
  const card = document.createElement(
    "aave-v3-position-card-test",
  ) as AaveV3PositionCard;
  card.setConfig({ ...config, ...override });
  card.hass = hass(values);
  document.body.append(card);
  await card.updateComplete;
  return card;
}

afterEach(() => document.body.replaceChildren());

describe("Aave v3 position card", () => {
  it("renders focused account and reserve metrics", async () => {
    const card = await render();
    const text = card.shadowRoot?.textContent ?? "";
    expect(text).toContain("Health factor");
    expect(text).toContain("Below target");
    expect(text).toContain("200 USD");
    expect(text).toContain("50 USD");
    expect(text).toContain("150 USD");
    expect(text).toContain("Current LTV");
    expect(text).toContain("Liquidation threshold");
    expect(text).toContain("Net APY");
    expect(text).toContain("USDC");
    expect(text).toContain("Collateral");
  });

  it("uses understandable liquidation risk coloring", async () => {
    const danger = await render(states("0.98"));
    expect(danger.shadowRoot?.querySelector(".health")?.classList).toContain("danger");
    expect(danger.shadowRoot?.textContent).toContain("Liquidation risk");
  });

  it("shows infinite no-debt health explicitly", async () => {
    const values = states("unavailable");
    const health = values["sensor.aave_health_factor"];
    if (!health) throw new Error("missing health fixture");
    health.attributes.health_factor_infinite = true;
    const card = await render(values);
    expect(card.shadowRoot?.textContent).toContain("∞");
    expect(card.shadowRoot?.textContent).toContain("No debt");
  });

  it("shows partial errors and unavailable metrics without guessing", async () => {
    const values = states();
    const health = values["sensor.aave_health_factor"];
    const net = values["sensor.aave_net_apy"];
    if (!health || !net) throw new Error("missing fixture");
    health.attributes.partial = true;
    health.attributes.errors = ["reserve_read_failed"];
    net.state = "unavailable";
    const card = await render(values);
    expect(card.shadowRoot?.textContent).toContain("Partial data");
    expect(card.shadowRoot?.textContent).toContain("reserve_read_failed");
    expect(card.shadowRoot?.textContent).toContain("Unavailable");
  });

  it("opens native more-info for entity-backed metrics", async () => {
    const card = await render();
    const event = new Promise<CustomEvent>((resolve) =>
      card.addEventListener(
        "hass-more-info",
        (value) => resolve(value as CustomEvent),
        {
          once: true,
        },
      ),
    );
    (card.shadowRoot?.querySelector(".health") as HTMLButtonElement).click();
    expect((await event).detail).toEqual({ entityId: "sensor.aave_health_factor" });
  });
});
