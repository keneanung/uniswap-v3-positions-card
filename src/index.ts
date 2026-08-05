import { UniswapV3PositionsCard } from "./card";
import { AaveV3PositionCard } from "./aave-card";
import "./editor";

declare global {
  interface Window {
    customCards?: Array<{
      type: string;
      name: string;
      description: string;
      preview?: boolean;
    }>;
  }
}

if (!customElements.get("uniswap-v3-positions-card")) {
  customElements.define("uniswap-v3-positions-card", UniswapV3PositionsCard);
}

if (!customElements.get("aave-v3-position-card")) {
  customElements.define("aave-v3-position-card", AaveV3PositionCard);
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "uniswap-v3-positions-card",
  name: "Uniswap v3 Positions",
  description:
    "Dynamically discovers and displays generic Uniswap v3 liquidity positions.",
  preview: true,
});
window.customCards.push({
  type: "aave-v3-position-card",
  name: "Aave v3 Position",
  description: "Displays Aave v3 health, collateral, debt, rates, and reserves.",
  preview: true,
});
