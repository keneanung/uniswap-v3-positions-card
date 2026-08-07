import { LitElement, css, html, nothing, type TemplateResult } from "lit";

import { discoverProtocolResources, metricAvailable } from "./discovery";
import { formatEntity } from "./format";
import type { HassEntity, HomeAssistantLike, WalletCardConfig } from "./types";

interface WalletAsset {
  id: string;
  amount?: HassEntity;
  value?: HassEntity;
  symbol: string;
}

export class DefiWalletCard extends LitElement {
  static override properties = {
    hass: { attribute: false },
    _config: { state: true },
    _error: { state: true },
  };

  hass?: HomeAssistantLike;
  private _config?: WalletCardConfig;
  private _error?: string;

  static getStubConfig(): WalletCardConfig {
    return { type: "custom:defi-wallet-card", show_zero_balances: false };
  }

  setConfig(config: WalletCardConfig): void {
    if (config.type !== "custom:defi-wallet-card") {
      this._error = "type must be custom:defi-wallet-card";
    } else {
      this._error = undefined;
    }
    this._config = { show_zero_balances: false, ...config };
  }

  getCardSize(): number {
    return Math.max(2, this._assets().length + 1);
  }

  protected override render(): TemplateResult {
    if (!this._config) {
      return html`<ha-card
        ><div class="message">Card is not configured.</div></ha-card
      >`;
    }
    if (this._error) {
      return html`<ha-card><div class="message error">${this._error}</div></ha-card>`;
    }
    if (!this.hass) return html`<ha-card><div class="message">…</div></ha-card>`;

    const data = discoverProtocolResources(this.hass, this._config, "wallet");
    if (data.matchingEntityCount === 0) {
      return html`<ha-card>
        <div class="message">No matching wallet portfolio entities.</div>
      </ha-card>`;
    }
    const allAssets = this._allAssets();
    const assets = this._assets(allAssets);
    const first = assets[0] ?? allAssets[0];
    const wallet = String(first?.amount?.attributes.wallet_address ?? "");
    const chainId = first?.amount?.attributes.chain_id;

    return html`<ha-card>
      <header>
        <div>
          <span class="eyebrow">Wallet</span>
          <h2>${this._config.title ?? "Balances"}</h2>
        </div>
        ${wallet
          ? html`<div class="identity" title=${wallet}>
              <strong>${this._shortAddress(wallet)}</strong>
              ${chainId == null ? nothing : html`<span>Chain ${String(chainId)}</span>`}
            </div>`
          : nothing}
      </header>
      ${assets.length === 0
        ? html`<div class="message">
            No non-zero wallet balances. Set
            <code>show_zero_balances: true</code> to include configured zero balances.
          </div>`
        : html`<section aria-label="Wallet assets">
            <div class="columns" aria-hidden="true">
              <span>Asset</span><span>Amount</span><span>Value</span>
            </div>
            ${assets.map((asset) => this._renderAsset(asset))}
          </section>`}
    </ha-card>`;
  }

  private _allAssets(): WalletAsset[] {
    if (!this.hass || !this._config) return [];
    const data = discoverProtocolResources(this.hass, this._config, "wallet");
    return [...data.resources.entries()]
      .map(([id, metrics]) => {
        const amount = metrics.get("amount");
        const value = metrics.get("value");
        return {
          id,
          amount,
          value,
          symbol: String(amount?.attributes.unit_of_measurement ?? id),
        };
      })
      .sort((left, right) => {
        if (left.id === "native") return -1;
        if (right.id === "native") return 1;
        const valueDifference = this._number(right.value) - this._number(left.value);
        return valueDifference || left.symbol.localeCompare(right.symbol);
      });
  }

  private _assets(assets = this._allAssets()): WalletAsset[] {
    if (this._config?.show_zero_balances) return assets;
    return assets.filter(
      (asset) => !metricAvailable(asset.amount) || Number(asset.amount?.state) !== 0,
    );
  }

  private _renderAsset(asset: WalletAsset): TemplateResult {
    const address = asset.id === "native" ? "Native currency" : asset.id;
    return html`<article>
      <div class="asset">
        <strong>${asset.symbol}</strong>
        <span title=${address}
          >${asset.id === "native" ? address : this._shortAddress(address)}</span
        >
      </div>
      ${this._metric(asset.amount, "Amount", 8, "Unavailable")}
      ${this._metric(asset.value, "Value", 2, "Not valued")}
    </article>`;
  }

  private _metric(
    entity: HassEntity | undefined,
    label: string,
    precision: number,
    unavailable: string,
  ): TemplateResult {
    const display = formatEntity(entity, unavailable, precision, this.hass?.language);
    return html`<button
      type="button"
      ?disabled=${!entity}
      @click=${() => entity && this._moreInfo(entity)}
      aria-label=${`${label}: ${display}`}
    >
      ${display}
    </button>`;
  }

  private _number(entity: HassEntity | undefined): number {
    if (!metricAvailable(entity)) return Number.NEGATIVE_INFINITY;
    const value = Number(entity?.state);
    return Number.isFinite(value) ? value : Number.NEGATIVE_INFINITY;
  }

  private _shortAddress(address: string): string {
    return address.length > 13
      ? `${address.slice(0, 8)}…${address.slice(-4)}`
      : address;
  }

  private _moreInfo(entity: HassEntity): void {
    this.dispatchEvent(
      new CustomEvent("hass-more-info", {
        bubbles: true,
        composed: true,
        detail: { entityId: entity.entity_id },
      }),
    );
  }

  static override styles = css`
    :host {
      display: block;
    }
    ha-card {
      overflow: hidden;
      color: var(--primary-text-color);
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 18px;
      border-bottom: 1px solid var(--divider-color);
    }
    h2 {
      margin: 0;
      font-size: 1.3rem;
    }
    .eyebrow,
    .identity span,
    .asset span,
    .columns {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
    }
    .identity {
      display: grid;
      gap: 2px;
      text-align: right;
    }
    .columns,
    article {
      display: grid;
      grid-template-columns: minmax(90px, 1fr) minmax(100px, 1.2fr) minmax(90px, 1fr);
      align-items: center;
      gap: 12px;
      padding: 10px 18px;
    }
    .columns {
      padding-bottom: 5px;
      text-align: right;
    }
    .columns > :first-child {
      text-align: left;
    }
    article {
      border-top: 1px solid var(--divider-color);
    }
    .asset {
      min-width: 0;
      display: grid;
      gap: 2px;
    }
    .asset strong,
    .asset span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    button {
      min-width: 0;
      padding: 6px 0;
      overflow-wrap: anywhere;
      border: 0;
      color: inherit;
      background: transparent;
      font: inherit;
      font-weight: 600;
      text-align: right;
      cursor: pointer;
    }
    button:disabled {
      cursor: default;
    }
    .message {
      padding: 24px 18px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .error {
      color: var(--error-color);
    }
    code {
      color: var(--primary-text-color);
    }
    @media (max-width: 420px) {
      .columns,
      article {
        grid-template-columns: minmax(80px, 1fr) minmax(90px, 1fr);
      }
      .columns > :last-child,
      article > :last-child {
        display: none;
      }
    }
  `;
}
