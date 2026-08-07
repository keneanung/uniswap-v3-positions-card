import { afterEach, describe, expect, it } from "vitest";

import type { HassEntity, WalletCardConfig } from "../src/types";
import { DefiWalletCard } from "../src/wallet-card";
import { entity, hass } from "./fixtures";

const config: WalletCardConfig = { type: "custom:defi-wallet-card" };

function walletMetric(
  id: string,
  metric: "amount" | "value",
  state: string,
  unit: string,
): HassEntity {
  return entity(`sensor.wallet_${id}_${metric}`, metric, state, undefined, {
    protocol: "wallet",
    resource_type: "wallet_asset",
    resource_id: id,
    unit_of_measurement: unit,
  });
}

function states(): Record<string, HassEntity> {
  const items = [
    walletMetric("native", "amount", "0.5", "ETH"),
    walletMetric("native", "value", "1500", "EUR"),
    walletMetric("0x1111111111111111111111111111111111111111", "amount", "25", "ARB"),
    walletMetric("0x1111111111111111111111111111111111111111", "value", "10", "EUR"),
    walletMetric("0x2222222222222222222222222222222222222222", "amount", "0", "USDC"),
    walletMetric("0x2222222222222222222222222222222222222222", "value", "0", "EUR"),
  ];
  return Object.fromEntries(items.map((item) => [item.entity_id, item]));
}

async function render(
  values: Record<string, HassEntity> = states(),
  override: Partial<WalletCardConfig> = {},
) {
  if (!customElements.get("defi-wallet-card-test")) {
    customElements.define("defi-wallet-card-test", DefiWalletCard);
  }
  const card = document.createElement("defi-wallet-card-test") as DefiWalletCard;
  card.setConfig({ ...config, ...override });
  card.hass = hass(values);
  document.body.append(card);
  await card.updateComplete;
  return card;
}

afterEach(() => document.body.replaceChildren());

describe("DeFi wallet card", () => {
  it("renders native and ERC-20 balances and valuations", async () => {
    const card = await render();
    const text = card.shadowRoot?.textContent ?? "";
    expect(text).toContain("Balances");
    expect(text).toContain("ETH");
    expect(text).toContain("0.5 ETH");
    expect(text).toContain("1,500 EUR");
    expect(text).toContain("ARB");
    expect(text).toContain("25 ARB");
  });

  it("hides zero balances by default and can display them", async () => {
    const hidden = await render();
    expect(hidden.shadowRoot?.textContent).not.toContain("USDC");
    hidden.remove();
    const shown = await render(states(), { show_zero_balances: true });
    expect(shown.shadowRoot?.textContent).toContain("USDC");
  });

  it("shows an unavailable valuation without hiding the balance", async () => {
    const values = states();
    const arbValue =
      values["sensor.wallet_0x1111111111111111111111111111111111111111_value"];
    if (!arbValue) throw new Error("missing ARB value fixture");
    arbValue.state = "unavailable";
    const card = await render(values);
    expect(card.shadowRoot?.textContent).toContain("25 ARB");
    expect(card.shadowRoot?.textContent).toContain("Not valued");
  });

  it("opens native more-info for a balance", async () => {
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
    const amount = card.shadowRoot?.querySelector(
      'button[aria-label="Amount: 0.5 ETH"]',
    ) as HTMLButtonElement;
    amount.click();
    expect((await event).detail).toEqual({ entityId: "sensor.wallet_native_amount" });
  });
});
