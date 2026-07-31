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
