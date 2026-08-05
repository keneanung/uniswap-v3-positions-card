import { LitElement, css, html, nothing, type TemplateResult } from "lit";

import { discoverProtocolResources, metricAvailable } from "./discovery";
import { formatEntity } from "./format";
import type { AaveCardConfig, HassEntity, HomeAssistantLike } from "./types";

export class AaveV3PositionCard extends LitElement {
  static override properties = {
    hass: { attribute: false },
    _config: { state: true },
    _error: { state: true },
  };

  hass?: HomeAssistantLike;
  private _config?: AaveCardConfig;
  private _error?: string;

  static getStubConfig(): AaveCardConfig {
    return { type: "custom:aave-v3-position-card", show_reserves: true };
  }

  setConfig(config: AaveCardConfig): void {
    if (config.type !== "custom:aave-v3-position-card") {
      this._error = "type must be custom:aave-v3-position-card";
    } else {
      this._error = undefined;
    }
    this._config = { show_reserves: true, ...config };
  }

  getCardSize(): number {
    if (!this.hass || !this._config) return 2;
    return Math.max(
      2,
      discoverProtocolResources(this.hass, this._config, "aave_v3").resources.size + 2,
    );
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
    const data = discoverProtocolResources(this.hass, this._config, "aave_v3");
    if (data.matchingEntityCount === 0) {
      return html`<ha-card>
        <div class="message">No matching Aave v3 portfolio entities.</div>
      </ha-card>`;
    }
    const health = data.summaries.get("health_factor");
    const partial = health?.attributes.partial === true;
    const errors = Array.isArray(health?.attributes.errors)
      ? health.attributes.errors.map(String)
      : [];
    return html`<ha-card>
      <header>
        <div>
          <span class="eyebrow">Aave v3</span>
          <h2>${this._config.title ?? "Position"}</h2>
        </div>
        ${this._renderHealth(health)}
      </header>
      ${partial
        ? html`<div class="partial" role="status">
            Partial data${errors.length ? html`: ${errors.join(", ")}` : nothing}
          </div>`
        : nothing}
      <section class="metrics values">
        ${this._metric(data.summaries.get("total_collateral_value"), "Collateral")}
        ${this._metric(data.summaries.get("total_debt_value"), "Debt")}
        ${this._metric(data.summaries.get("net_position_value"), "Net value")}
      </section>
      <section class="metrics risk-metrics">
        ${this._metric(data.summaries.get("current_ltv"), "Current LTV")}
        ${this._metric(
          data.summaries.get("liquidation_threshold"),
          "Liquidation threshold",
        )}
      </section>
      <section class="metrics rates">
        ${this._metric(data.summaries.get("supply_apy"), "Supply APY")}
        ${this._metric(data.summaries.get("borrow_apy"), "Borrow APY")}
        ${this._metric(data.summaries.get("net_apy"), "Net APY")}
      </section>
      ${this._config.show_reserves === false
        ? nothing
        : html`<section class="reserves">
            <h3>Assets</h3>
            ${data.resources.size === 0
              ? html`<div class="empty">No supplied or borrowed assets.</div>`
              : [...data.resources.entries()].map(([id, metrics]) => {
                  const attrs = data.resourceAttributes.get(id) ?? {};
                  const symbol = String(attrs.token_symbol ?? id);
                  return html`<article>
                    <div class="reserve-title">
                      <strong>${symbol}</strong>
                      ${attrs.collateral_enabled === true
                        ? html`<span class="collateral">Collateral</span>`
                        : nothing}
                    </div>
                    <div class="reserve-grid">
                      ${this._metric(metrics.get("supplied_amount"), "Supplied", 8)}
                      ${this._metric(metrics.get("borrowed_amount"), "Borrowed", 8)}
                      ${this._metric(metrics.get("supply_apy"), "Supply APY")}
                      ${this._metric(metrics.get("borrow_apy"), "Borrow APY")}
                    </div>
                  </article>`;
                })}
          </section>`}
    </ha-card>`;
  }

  private _renderHealth(entity: HassEntity | undefined): TemplateResult {
    const infinite = entity?.attributes.health_factor_infinite === true;
    const value = Number(entity?.state);
    const warning = Number(entity?.attributes.health_factor_warning ?? 1.5);
    const target = Number(entity?.attributes.health_factor_target ?? 2);
    const available = metricAvailable(entity) && Number.isFinite(value);
    const risk = infinite
      ? "safe"
      : !available
        ? "unknown"
        : value < 1
          ? "danger"
          : value < warning
            ? "warning"
            : value < target
              ? "caution"
              : "safe";
    const label =
      risk === "danger"
        ? "Liquidation risk"
        : risk === "warning"
          ? "Warning"
          : risk === "caution"
            ? "Below target"
            : risk === "safe"
              ? infinite
                ? "No debt"
                : "Healthy"
              : "Unavailable";
    const display = infinite
      ? "∞"
      : available
        ? new Intl.NumberFormat(this.hass?.language, {
            maximumFractionDigits: 2,
          }).format(value)
        : "Unavailable";
    return html`<button
      class="health ${risk}"
      type="button"
      ?disabled=${!entity}
      @click=${() => entity && this._moreInfo(entity)}
      aria-label="Health factor ${display}, ${label}"
    >
      <span>Health factor</span>
      <strong>${display}</strong>
      <small>${label} · target ${target}</small>
    </button>`;
  }

  private _metric(
    entity: HassEntity | undefined,
    label: string,
    precision = 2,
  ): TemplateResult {
    return html`<button
      class="metric"
      type="button"
      ?disabled=${!entity}
      @click=${() => entity && this._moreInfo(entity)}
    >
      <span>${label}</span>
      <strong
        >${formatEntity(entity, "Unavailable", precision, this.hass?.language)}</strong
      >
    </button>`;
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
    h2,
    h3 {
      margin: 0;
    }
    h2 {
      font-size: 1.3rem;
    }
    h3 {
      margin-bottom: 10px;
      font-size: 0.9rem;
    }
    .eyebrow,
    .metric span,
    .health span,
    .health small {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
    }
    button {
      color: inherit;
      font: inherit;
    }
    .health,
    .metric {
      border: 0;
      background: transparent;
      cursor: pointer;
    }
    .health:disabled,
    .metric:disabled {
      cursor: default;
    }
    .health {
      min-width: 135px;
      display: grid;
      padding: 10px 12px;
      border: 1px solid currentColor;
      border-radius: 12px;
      text-align: right;
    }
    .health strong {
      font-size: 1.45rem;
    }
    .health.safe {
      color: var(--success-color, #2e8b57);
    }
    .health.caution {
      color: var(--warning-color, #b77900);
    }
    .health.warning,
    .health.danger {
      color: var(--error-color, #db4437);
    }
    .health.danger {
      border-width: 2px;
      background: color-mix(in srgb, var(--error-color, #db4437) 10%, transparent);
    }
    .health.unknown {
      color: var(--secondary-text-color);
      border-style: dashed;
    }
    .partial {
      padding: 9px 18px;
      color: var(--warning-color, #b77900);
      background: color-mix(in srgb, var(--warning-color, #b77900) 10%, transparent);
      font-size: 0.78rem;
    }
    .metrics {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      padding: 14px 18px;
      border-bottom: 1px solid var(--divider-color);
    }
    .risk-metrics {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .metric {
      min-width: 0;
      display: grid;
      gap: 3px;
      padding: 4px 8px;
      text-align: left;
    }
    .metric strong {
      overflow-wrap: anywhere;
    }
    .reserves {
      padding: 16px 18px 18px;
    }
    article {
      padding: 12px 0;
      border-top: 1px solid var(--divider-color);
    }
    .reserve-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .collateral {
      padding: 3px 7px;
      border-radius: 999px;
      color: var(--success-color, #2e8b57);
      background: color-mix(in srgb, var(--success-color, #2e8b57) 12%, transparent);
      font-size: 0.68rem;
      font-weight: 700;
    }
    .reserve-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      margin-top: 8px;
    }
    .message,
    .empty {
      padding: 24px 18px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .error {
      color: var(--error-color);
    }
    @media (max-width: 600px) {
      header {
        align-items: flex-start;
      }
      .metrics,
      .reserve-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px 0;
      }
      .values > :last-child,
      .rates > :last-child {
        grid-column: 1 / -1;
      }
    }
  `;
}
