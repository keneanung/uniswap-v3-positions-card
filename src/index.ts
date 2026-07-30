import { UniswapV3PositionsCard } from "./card";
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

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "uniswap-v3-positions-card",
  name: "Uniswap v3 Positions",
  description:
    "Dynamically discovers and displays generic Uniswap v3 liquidity positions.",
  preview: true,
});
