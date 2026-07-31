import { afterEach, describe, expect, it } from "vitest";

import { UniswapV3PositionsCard } from "../src/card";
import type { CardConfig } from "../src/types";
import { entity, hass, positionStates } from "./fixtures";

const config: CardConfig = {
  type: "custom:uniswap-v3-positions-card",
  show_archive: "collapsed",
};

async function renderCard(
  states = positionStates("42"),
  override: Partial<CardConfig> = {},
) {
  if (!customElements.get("uniswap-v3-positions-card-test")) {
    customElements.define("uniswap-v3-positions-card-test", UniswapV3PositionsCard);
  }
  const card = document.createElement(
    "uniswap-v3-positions-card-test",
  ) as UniswapV3PositionsCard;
  card.setConfig({ ...config, ...override });
  card.hass = hass(states);
  document.body.append(card);
  await card.updateComplete;
  return card;
}

afterEach(() => {
  document.body.replaceChildren();
});

describe("card rendering", () => {
  it("renders no-position state", async () => {
    const card = await renderCard({});
    expect(card.shadowRoot?.textContent).toContain("No positions discovered");
  });

  it("renders arbitrary pair, position ID, and generic amounts", async () => {
    const card = await renderCard();
    const text = card.shadowRoot?.textContent ?? "";
    expect(text).toContain("ARBX / MOON");
    expect(text).toContain("NFT #42");
    expect(text).toContain("ARBX amount");
    expect(text).toContain("MOON amount");
    expect(text).toContain("1.234568 ARBX");
  });

  it("prominently renders combined fiat fees with token fee amounts", async () => {
    const card = await renderCard();
    const total = card.shadowRoot?.querySelector(".fee-total");
    expect(total?.textContent).toContain("4.56 EUR");
    expect(card.shadowRoot?.textContent).toContain("0.0012 ARBX");
    expect(card.shadowRoot?.textContent).toContain("0.34 MOON");
  });

  it("renders configured wallet fiat aggregates with their currency", async () => {
    const states = {
      ...positionStates("42"),
      "sensor.wallet_value": entity(
        "sensor.wallet_value",
        "total_position_value",
        "1234.5",
        undefined,
        { unit_of_measurement: "EUR" },
      ),
      "sensor.wallet_fees": entity(
        "sensor.wallet_fees",
        "total_unclaimed_fees_value",
        "7.25",
        undefined,
        { unit_of_measurement: "EUR" },
      ),
    };
    const card = await renderCard(states);
    const text = card.shadowRoot?.textContent ?? "";
    expect(text).toContain("1,234.5 EUR");
    expect(text).toContain("7.25 EUR");
  });

  it.each([
    ["in_range", "In range"],
    ["below_range", "Below range"],
    ["above_range", "Above range"],
  ])("renders accessible %s range text", async (range, label) => {
    const card = await renderCard(positionStates("42", "active", range));
    const rangeElement = card.shadowRoot?.querySelector(".range");
    expect(rangeElement?.getAttribute("aria-label")).toBe(label);
    expect(card.shadowRoot?.textContent).toContain(label);
  });

  it("describes boundary distance relative to current price", async () => {
    const card = await renderCard();
    const text = card.shadowRoot?.querySelector(".range-secondary")?.textContent ?? "";
    expect(text).toContain("Lower limit:");
    expect(text).toContain("20% below current price");
    expect(text).toContain("Upper limit:");
    expect(text).toContain("60% above current price");
  });

  it("renders unavailable optional data without breaking", async () => {
    const card = await renderCard();
    expect(card.shadowRoot?.textContent).toContain("Unavailable");
    expect(card.shadowRoot?.querySelector("article")).not.toBeNull();
  });

  it("renders return versus holding when the integration makes it available", async () => {
    const states = {
      ...positionStates("42"),
      "sensor.position_42_return": entity(
        "sensor.position_42_return",
        "return_vs_passive_holding",
        "3.14159",
        "42",
        { unit_of_measurement: "%" },
      ),
    };
    const card = await renderCard(states);
    expect(card.shadowRoot?.textContent).toContain("3.14 %");
    const action = new Promise<CustomEvent>((resolve) => {
      card.addEventListener("hass-action", (event) => resolve(event as CustomEvent), {
        once: true,
      });
    });

    (
      card.shadowRoot?.querySelector(
        'button[data-entity-id="sensor.position_42_return"]',
      ) as HTMLButtonElement
    ).click();

    expect((await action).detail.config.entity).toBe("sensor.position_42_return");
  });

  it.each([
    ["sensor.position_42_value", "total position value"],
    ["sensor.position_42_amount_0", "token 0 amount"],
    ["sensor.position_42_amount_1", "token 1 amount"],
    ["sensor.position_42_fee_value", "combined unclaimed fees"],
    ["sensor.position_42_fee_0", "token 0 unclaimed fees"],
    ["sensor.position_42_fee_1", "token 1 unclaimed fees"],
    ["sensor.position_42_current", "current pool price"],
    ["sensor.position_42_lower", "lower price boundary"],
    ["sensor.position_42_upper", "upper price boundary"],
    ["sensor.position_42_lower_distance", "lower boundary distance"],
    ["sensor.position_42_upper_distance", "upper boundary distance"],
    ["sensor.position_42_range_state", "range state"],
    ["sensor.position_42_fee_tier", "fee tier"],
    ["sensor.position_42_status", "position status"],
    ["sensor.position_42_updated", "last update"],
  ])("opens native more-info for %s (%s)", async (entityId) => {
    const card = await renderCard();
    const action = new Promise<CustomEvent>((resolve) => {
      card.addEventListener("hass-action", (event) => resolve(event as CustomEvent), {
        once: true,
      });
    });
    const button = card.shadowRoot?.querySelector(
      `button[data-entity-id="${entityId}"]`,
    ) as HTMLButtonElement;

    expect(button).toBeInstanceOf(HTMLButtonElement);
    expect(button.type).toBe("button");
    expect(button.getAttribute("aria-label")).not.toBe("");
    button.click();

    const event = await action;
    expect(event.bubbles).toBe(true);
    expect(event.composed).toBe(true);
    expect(event.detail).toEqual({
      config: {
        entity: entityId,
        tap_action: { action: "more-info" },
      },
      action: "tap",
    });
  });

  it("uses a renamed entity ID as the native dialog target", async () => {
    const states = positionStates("42");
    const renamed = states["sensor.position_42_fee_0"]!;
    delete states["sensor.position_42_fee_0"];
    renamed.entity_id = "sensor.my_renamed_uncollected_arbx_fees";
    states[renamed.entity_id] = renamed;
    const card = await renderCard(states);
    const button = card.shadowRoot?.querySelector(
      'button[data-entity-id="sensor.my_renamed_uncollected_arbx_fees"]',
    ) as HTMLButtonElement;
    const action = new Promise<CustomEvent>((resolve) => {
      card.addEventListener("hass-action", (event) => resolve(event as CustomEvent), {
        once: true,
      });
    });

    button.click();

    expect((await action).detail.config.entity).toBe(
      "sensor.my_renamed_uncollected_arbx_fees",
    );
  });

  it("opens the exact aggregate entity dialog", async () => {
    const states = {
      ...positionStates("42"),
      "sensor.wallet_total_fees": entity(
        "sensor.wallet_total_fees",
        "total_unclaimed_fees_value",
        "7.25",
        undefined,
        { unit_of_measurement: "EUR" },
      ),
    };
    const card = await renderCard(states);
    const button = card.shadowRoot?.querySelector(
      'button[data-entity-id="sensor.wallet_total_fees"]',
    ) as HTMLButtonElement;
    const action = new Promise<CustomEvent>((resolve) => {
      card.addEventListener("hass-action", (event) => resolve(event as CustomEvent), {
        once: true,
      });
    });

    button.click();

    expect((await action).detail.config.entity).toBe("sensor.wallet_total_fees");
  });

  it("does not render a dead action when current price is missing", async () => {
    const states = positionStates("42");
    delete states["sensor.position_42_current"];
    const card = await renderCard(states);

    expect(card.shadowRoot?.querySelector("button.range-track")).toBeNull();
    expect(
      card.shadowRoot?.querySelector('div.range-track[role="img"]'),
    ).not.toBeNull();
  });

  it("keeps derived aggregate fallbacks non-interactive", async () => {
    const card = await renderCard();
    expect(
      card.shadowRoot?.querySelector(
        '.summary-metrics button[data-entity-id="active_position_count"]',
      ),
    ).toBeNull();
    expect(card.shadowRoot?.querySelectorAll(".summary-metrics button")).toHaveLength(
      0,
    );
  });

  it("reverses prices using integration-supplied decimal strings", async () => {
    const card = await renderCard(positionStates("42"), {
      price_orientation: "token_0_per_token_1",
    });
    const text = card.shadowRoot?.textContent ?? "";
    expect(text).toContain("0.4 ARBX/MOON");
    expect(text).toContain("0.25 ARBX/MOON");
    expect(text).toContain("0.5 ARBX/MOON");
  });

  it("marks stale data using text and an icon, not color alone", async () => {
    const states = positionStates("42");
    for (const state of Object.values(states)) {
      if (state.attributes.metric_id === "data_age") state.state = "999999";
    }
    const card = await renderCard(states);
    expect(card.shadowRoot?.textContent).toContain("Stale");
    expect(
      card.shadowRoot?.querySelector('ha-icon[icon="mdi:clock-alert-outline"]'),
    ).not.toBeNull();
  });

  it("expands and collapses archive from one configured card", async () => {
    const states = positionStates("42", "closed");
    const card = await renderCard(states);
    const button = card.shadowRoot?.querySelector(
      ".archive-toggle",
    ) as HTMLButtonElement;
    expect(button).not.toBeNull();
    expect(card.shadowRoot?.querySelector(".archive-items")).toBeNull();
    button.click();
    await card.updateComplete;
    expect(card.shadowRoot?.querySelector(".archive-items article")).not.toBeNull();
  });

  it("uses Home Assistant theme variables and responsive rules", () => {
    const css = String(UniswapV3PositionsCard.styles);
    expect(css).toContain("var(--primary-text-color)");
    expect(css).toContain("var(--card-background-color)");
    expect(css).toContain("@media (max-width: 600px)");
    expect(css).toContain("grid-template-columns: repeat(2, minmax(0, 1fr))");
  });

  it("formats dates and numbers using the Home Assistant language", async () => {
    const states = positionStates("42");
    const card = await renderCard(states);
    card.hass = { ...hass(states), language: "de" };
    await card.updateComplete;
    const text = card.shadowRoot?.textContent ?? "";
    expect(text).toContain("1,234568 ARBX");
    expect(text).toContain("29.07.26");
  });

  it.each([
    ["light", "#ffffff", "#111111"],
    ["dark", "#111111", "#eeeeee"],
  ])(
    "renders with %s Home Assistant theme variables",
    async (_name, cardColor, textColor) => {
      const card = await renderCard();
      card.style.setProperty("--card-background-color", cardColor);
      card.style.setProperty("--primary-text-color", textColor);
      await card.updateComplete;
      expect(card.shadowRoot?.querySelector("article")).not.toBeNull();
      expect(card.style.getPropertyValue("--card-background-color")).toBe(cardColor);
    },
  );
});
