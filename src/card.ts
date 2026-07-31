import { LitElement, css, html, nothing, type TemplateResult } from "lit";

import { classifyArchive, parseDuration } from "./archive";
import { discoverEntities, metric, metricAvailable } from "./discovery";
import { displayPrices, formatEntity, formatState } from "./format";
import { localize, type MessageKey } from "./i18n";
import { sortPositions } from "./sort";
import type { CardConfig, HassEntity, HomeAssistantLike, PositionGroup } from "./types";

const DEFAULT_CONFIG: Required<
  Pick<
    CardConfig,
    | "archive_after"
    | "show_archive"
    | "sort_by"
    | "show_aggregate_header"
    | "price_orientation"
    | "view"
    | "freshness_warning"
    | "boundary_warning"
  >
> = {
  archive_after: "30d",
  show_archive: "collapsed",
  sort_by: "attention",
  show_aggregate_header: true,
  price_orientation: "auto",
  view: "compact",
  freshness_warning: "15m",
  boundary_warning: 5,
};

export class UniswapV3PositionsCard extends LitElement {
  static override properties = {
    hass: { attribute: false },
    _config: { state: true },
    _showAllArchive: { state: true },
    _error: { state: true },
  };

  hass?: HomeAssistantLike;
  private _config?: CardConfig;
  private _showAllArchive = false;
  private _error?: string;

  static async getConfigElement(): Promise<HTMLElement> {
    return document.createElement("uniswap-v3-positions-card-editor");
  }

  static getStubConfig(): CardConfig {
    return {
      type: "custom:uniswap-v3-positions-card",
      archive_after: "30d",
      show_archive: "collapsed",
      sort_by: "attention",
      price_orientation: "auto",
    };
  }

  setConfig(config: CardConfig): void {
    try {
      this._validateConfig(config);
      this._config = { ...DEFAULT_CONFIG, ...config };
      this._showAllArchive = this._config.show_archive === "expanded";
      this._error = undefined;
    } catch (error) {
      this._error = error instanceof Error ? error.message : String(error);
      this._config = { ...DEFAULT_CONFIG, ...config };
    }
  }

  getCardSize(): number {
    if (!this.hass || !this._config) return 1;
    return Math.max(1, discoverEntities(this.hass, this._config).positions.length * 3);
  }

  protected override render(): TemplateResult {
    if (!this._config) {
      return html`<ha-card><div class="error">Card is not configured.</div></ha-card>`;
    }
    const t = (key: MessageKey) => localize(this.hass?.language, key);
    if (this._error) {
      return html`<ha-card>
        <div class="error">
          <strong>${t("configuration_error")}:</strong> ${this._error}
        </div>
      </ha-card>`;
    }
    if (!this.hass) return html`<ha-card><div class="loading">…</div></ha-card>`;

    const discovery = discoverEntities(this.hass, this._config);
    const archive = classifyArchive(
      discovery.positions,
      parseDuration(this._config.archive_after),
    );
    const sort = (items: PositionGroup[]) =>
      sortPositions(items, this._config?.sort_by, this._config?.boundary_warning);
    const archiveCount = archive.recentArchive.length + archive.oldArchive.length;
    const archivedVisible = this._showAllArchive
      ? [...archive.recentArchive, ...archive.oldArchive]
      : [];

    return html`<ha-card>
      ${this._config.show_aggregate_header
        ? this._renderHeader(discovery.aggregates, discovery.positions)
        : nothing}
      <div class="positions" data-view=${this._config.view}>
        ${archive.active.length === 0 && archiveCount === 0
          ? html`<div class="empty">${t("no_positions")}</div>`
          : sort(archive.active).map((position) => this._renderPosition(position))}
      </div>
      ${this._config.show_archive !== "hidden" && archiveCount > 0
        ? html`<section class="archive">
            <button
              class="archive-toggle"
              type="button"
              aria-expanded=${String(this._showAllArchive)}
              @click=${() => {
                this._showAllArchive = !this._showAllArchive;
              }}
            >
              <ha-icon icon=${this._showAllArchive ? "mdi:chevron-up" : "mdi:archive"}>
              </ha-icon>
              ${this._showAllArchive ? t("hide_archived") : t("show_archived")}
              <span class="count">${archiveCount}</span>
            </button>
            ${this._showAllArchive
              ? html`<div class="positions archive-items">
                  ${sort(archivedVisible).map((position) =>
                    this._renderPosition(position, true),
                  )}
                </div>`
              : nothing}
          </section>`
        : nothing}
    </ha-card>`;
  }

  private _renderHeader(
    aggregates: Map<string, HassEntity>,
    positions: PositionGroup[],
  ): TemplateResult {
    const t = (key: MessageKey) => localize(this.hass?.language, key);
    const active = positions.filter((item) => item.status === "active").length;
    const attention = positions.filter(
      (item) =>
        item.rangeState === "below_range" ||
        item.rangeState === "above_range" ||
        !metricAvailable(metric(item, "data_age")),
    ).length;
    const unavailable = t("unavailable");
    const totalValue = aggregates.get("total_position_value");
    const feeValue = aggregates.get("total_unclaimed_fees_value");
    const activeEntity = aggregates.get("active_position_count");
    const attentionEntity = aggregates.get("positions_needing_attention_count");
    const locale = this.hass?.language;
    return html`<header class="summary">
      <div>
        <div class="eyebrow">Uniswap v3</div>
        <h2>${t("positions")}</h2>
      </div>
      <div class="summary-metrics">
        ${this._renderSummaryMetric(
          activeEntity,
          t("active"),
          metricAvailable(activeEntity)
            ? (activeEntity?.state ?? String(active))
            : String(active),
        )}
        ${this._renderSummaryMetric(
          attentionEntity,
          t("attention"),
          metricAvailable(attentionEntity)
            ? (attentionEntity?.state ?? String(attention))
            : String(attention),
        )}
        ${metricAvailable(totalValue)
          ? this._renderSummaryMetric(
              totalValue,
              t("position_value"),
              formatEntity(totalValue, unavailable, 2, locale),
            )
          : nothing}
        ${metricAvailable(feeValue)
          ? this._renderSummaryMetric(
              feeValue,
              t("unclaimed_fees"),
              formatEntity(feeValue, unavailable, 2, locale),
            )
          : nothing}
      </div>
    </header>`;
  }

  private _renderPosition(position: PositionGroup, archived = false): TemplateResult {
    const t = (key: MessageKey) => localize(this.hass?.language, key);
    const unavailable = t("unavailable");
    const token0 = String(position.attributes.token_0_symbol ?? "Token 0");
    const token1 = String(position.attributes.token_1_symbol ?? "Token 1");
    const locale = this.hass?.language;
    const feeTier = Number(position.attributes.fee_tier);
    const fee = Number.isFinite(feeTier)
      ? `${new Intl.NumberFormat(locale, {
          maximumFractionDigits: 4,
        }).format(feeTier / 10_000)}%`
      : unavailable;
    const rangeLabel = this._translatedState(position.rangeState);
    const statusLabel = this._translatedState(position.status);
    const location = this._rangeLocation(position);
    const freshness = this._freshness(position);
    const prices = displayPrices(position, this._config?.price_orientation);
    const value = formatState(position, "total_position_value", unavailable, 2, locale);
    const feeValueEntity = metric(position, "total_unclaimed_fee_value");
    const feeValue = formatState(
      position,
      "total_unclaimed_fee_value",
      unavailable,
      2,
      locale,
    );
    const returnVsHold = formatState(
      position,
      "return_vs_passive_holding",
      unavailable,
      2,
      locale,
    );

    return html`<article
      class="position ${freshness.stale ? "is-stale" : ""}"
      data-position-id=${position.positionId}
      data-range-state=${position.rangeState}
    >
      <div class="position-heading">
        <div>
          <div class="pair">${token0} / ${token1}</div>
          <div class="meta">
            NFT #${position.positionId} ·
            ${this._renderInlineEntityAction(
              metric(position, "fee_tier"),
              fee,
              `${t("fee_tier")}: ${fee}`,
            )}
          </div>
        </div>
        <div class="badges">
          ${archived
            ? html`<span class="badge neutral">${t("archived")}</span>`
            : nothing}
          ${this._renderInlineEntityAction(
            metric(position, "status"),
            statusLabel,
            statusLabel,
            "badge status",
          )}
        </div>
      </div>

      <div class="headline-metrics">
        ${this._renderMetricAction(
          metric(position, "total_position_value"),
          t("position_value"),
          value,
        )}
        ${this._renderMetricAction(
          metric(position, "position_amount_0"),
          `${token0} ${t("amount")}`,
          formatState(position, "position_amount_0", unavailable, 6, locale),
        )}
        ${this._renderMetricAction(
          metric(position, "position_amount_1"),
          `${token1} ${t("amount")}`,
          formatState(position, "position_amount_1", unavailable, 6, locale),
        )}
      </div>

      ${this._renderRange(position, rangeLabel, location, prices)}

      <div class="details">
        ${metricAvailable(feeValueEntity)
          ? this._renderMetricAction(
              feeValueEntity,
              t("unclaimed_fees"),
              feeValue,
              "fee-total",
            )
          : nothing}
        ${this._renderMetricAction(
          metric(position, "unclaimed_fee_amount_0"),
          `${t("unclaimed_fees")} · ${token0}`,
          formatState(position, "unclaimed_fee_amount_0", unavailable, 6, locale),
        )}
        ${this._renderMetricAction(
          metric(position, "unclaimed_fee_amount_1"),
          `${t("unclaimed_fees")} · ${token1}`,
          formatState(position, "unclaimed_fee_amount_1", unavailable, 6, locale),
        )}
        ${this._renderMetricAction(
          metric(position, "return_vs_passive_holding"),
          t("return_vs_holding"),
          returnVsHold,
        )}
      </div>

      <footer>
        ${this._renderInlineEntityAction(
          metric(position, "last_successful_update") ?? metric(position, "data_age"),
          html`<ha-icon
              icon=${freshness.stale
                ? "mdi:clock-alert-outline"
                : "mdi:check-circle-outline"}
            >
            </ha-icon>
            ${freshness.stale ? t("stale") : t("last_updated")}: ${freshness.label}`,
          `${freshness.stale ? t("stale") : t("last_updated")}: ${freshness.label}`,
          freshness.stale ? "freshness stale" : "freshness",
        )}
      </footer>
    </article>`;
  }

  private _renderRange(
    position: PositionGroup,
    rangeLabel: string,
    location: number,
    prices: ReturnType<typeof displayPrices>,
  ): TemplateResult {
    const t = (key: MessageKey) => localize(this.hass?.language, key);
    const unavailable = t("unavailable");
    const lower = prices ? this._formatPrice(prices.lower, prices.unit) : unavailable;
    const upper = prices ? this._formatPrice(prices.upper, prices.unit) : unavailable;
    const current = prices
      ? this._formatPrice(prices.current, prices.unit)
      : unavailable;
    const lowerDistance = prices
      ? this._boundaryDistance(prices.lower, prices.current)
      : undefined;
    const upperDistance = prices
      ? this._boundaryDistance(prices.upper, prices.current)
      : undefined;
    const currentPriceEntity = metric(position, "current_pool_price");
    const rangeTrack = html`<div class="range-fill"></div>
      <div
        class="current-marker"
        style="left: ${location}%"
        title="${t("current_price")}: ${current}"
      >
        <ha-icon icon="mdi:map-marker"></ha-icon>
      </div>`;
    return html`<section class="range" aria-label=${rangeLabel}>
      <div class="range-labels">
        ${this._renderMetricAction(
          metric(position, "lower_price_boundary"),
          t("lower_limit"),
          lower,
          "range-boundary",
        )}
        ${this._renderInlineEntityAction(
          metric(position, "range_state"),
          rangeLabel,
          rangeLabel,
          "range-state",
        )}
        ${this._renderMetricAction(
          metric(position, "upper_price_boundary"),
          t("upper_limit"),
          upper,
          "range-boundary upper",
        )}
      </div>
      ${currentPriceEntity
        ? html`<button
            class="range-track entity-action"
            type="button"
            data-entity-id=${currentPriceEntity.entity_id}
            aria-label="${rangeLabel}; ${t("current_price")} ${current}"
            @click=${() => this._openMoreInfo(currentPriceEntity)}
          >
            ${rangeTrack}
          </button>`
        : html`<div
            class="range-track"
            role="img"
            aria-label="${rangeLabel}; ${t("current_price")} ${current}"
          >
            ${rangeTrack}
          </div>`}
      <div class="range-secondary">
        ${this._renderMetricAction(
          metric(position, "distance_to_lower_boundary"),
          `${t("lower_limit")}:`,
          lowerDistance
            ? `${lowerDistance.percentage} ${t(lowerDistance.direction)}`
            : unavailable,
          "range-distance",
        )}
        ${this._renderInlineEntityAction(
          currentPriceEntity,
          `${t("current_price")}: ${current}`,
          `${t("current_price")}: ${current}`,
          "range-current",
        )}
        ${this._renderMetricAction(
          metric(position, "distance_to_upper_boundary"),
          `${t("upper_limit")}:`,
          upperDistance
            ? `${upperDistance.percentage} ${t(upperDistance.direction)}`
            : unavailable,
          "range-distance upper",
        )}
      </div>
    </section>`;
  }

  private _renderSummaryMetric(
    entity: HassEntity | undefined,
    label: string,
    value: string,
  ): TemplateResult {
    const content = html`<strong>${value}</strong> ${label}`;
    return entity
      ? this._renderInlineEntityAction(entity, content, `${label}: ${value}`)
      : html`<span>${content}</span>`;
  }

  private _renderMetricAction(
    entity: HassEntity | undefined,
    label: string,
    value: string,
    className = "",
  ): TemplateResult {
    const content = html`<span>${label}</span><strong>${value}</strong>`;
    return entity
      ? html`<button
          class="entity-action metric-action ${className}"
          type="button"
          data-entity-id=${entity.entity_id}
          aria-label="${label}: ${value}"
          @click=${() => this._openMoreInfo(entity)}
        >
          ${content}
        </button>`
      : html`<div class=${className}>${content}</div>`;
  }

  private _renderInlineEntityAction(
    entity: HassEntity | undefined,
    content: unknown,
    label: string,
    className = "",
  ): TemplateResult {
    return entity
      ? html`<button
          class="entity-action ${className}"
          type="button"
          data-entity-id=${entity.entity_id}
          aria-label=${label}
          @click=${() => this._openMoreInfo(entity)}
        >
          ${content}
        </button>`
      : html`<span class=${className}>${content}</span>`;
  }

  private _openMoreInfo(entity: HassEntity | undefined): void {
    if (!entity) return;
    this.dispatchEvent(
      new CustomEvent("hass-action", {
        bubbles: true,
        composed: true,
        detail: {
          config: {
            entity: entity.entity_id,
            tap_action: { action: "more-info" },
          },
          action: "tap",
        },
      }),
    );
  }

  private _rangeLocation(position: PositionGroup): number {
    const entity = metric(position, "range_location_percentage");
    const value = metricAvailable(entity) ? Number(entity?.state) : 50;
    return Math.min(100, Math.max(0, Number.isFinite(value) ? value : 50));
  }

  private _freshness(position: PositionGroup): {
    stale: boolean;
    label: string;
  } {
    const age = metric(position, "data_age");
    const last = metric(position, "last_successful_update");
    const ageSeconds = metricAvailable(age)
      ? Number(age?.state)
      : Number.POSITIVE_INFINITY;
    const warningSeconds =
      parseDuration(this._config?.freshness_warning ?? "15m") / 1000;
    const stale =
      !Number.isFinite(ageSeconds) ||
      ageSeconds > warningSeconds ||
      position.attributes.data_fresh === false;
    const timestamp = metricAvailable(last) ? Date.parse(last?.state ?? "") : NaN;
    return {
      stale,
      label: Number.isFinite(timestamp)
        ? new Intl.DateTimeFormat(this.hass?.language, {
            dateStyle: "short",
            timeStyle: "short",
          }).format(timestamp)
        : localize(this.hass?.language, "unavailable"),
    };
  }

  private _translatedState(state: string): string {
    const known: MessageKey[] = [
      "active",
      "closed",
      "transferred",
      "burned",
      "unknown",
      "in_range",
      "below_range",
      "above_range",
    ];
    return known.includes(state as MessageKey)
      ? localize(this.hass?.language, state as MessageKey)
      : state;
  }

  private _formatPrice(value: string, unit: string): string {
    const number = Number(value);
    if (!Number.isFinite(number)) return localize(this.hass?.language, "unavailable");
    return `${new Intl.NumberFormat(this.hass?.language, {
      maximumSignificantDigits: 8,
    }).format(number)} ${unit}`;
  }

  private _boundaryDistance(
    boundaryValue: string,
    currentValue: string,
  ):
    | {
        percentage: string;
        direction: "below_current_price" | "above_current_price";
      }
    | undefined {
    const boundary = Number(boundaryValue);
    const current = Number(currentValue);
    if (!Number.isFinite(boundary) || !Number.isFinite(current) || current <= 0) {
      return undefined;
    }
    return {
      percentage:
        new Intl.NumberFormat(this.hass?.language, {
          maximumFractionDigits: 2,
        }).format((Math.abs(boundary - current) / current) * 100) + "%",
      direction: boundary < current ? "below_current_price" : "above_current_price",
    };
  }

  private _validateConfig(config: CardConfig): void {
    if (!config || config.type !== "custom:uniswap-v3-positions-card") {
      throw new Error("type must be custom:uniswap-v3-positions-card");
    }
    parseDuration(config.archive_after ?? DEFAULT_CONFIG.archive_after);
    parseDuration(config.freshness_warning ?? DEFAULT_CONFIG.freshness_warning);
    if (
      config.boundary_warning !== undefined &&
      (!Number.isFinite(config.boundary_warning) || config.boundary_warning < 0)
    ) {
      throw new Error("boundary_warning must be a non-negative number");
    }
  }

  static override styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    ha-card {
      overflow: hidden;
      background: var(--ha-card-background, var(--card-background-color));
    }
    .summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
      padding: 18px 20px;
      border-bottom: 1px solid var(--divider-color);
    }
    .eyebrow {
      color: var(--secondary-text-color);
      font-size: 0.72rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    h2 {
      margin: 2px 0 0;
      font-size: 1.25rem;
    }
    .summary-metrics {
      min-width: 0;
      flex: 1;
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 18px;
      color: var(--secondary-text-color);
      font-size: 0.78rem;
    }
    .summary-metrics span {
      display: grid;
      text-align: right;
    }
    .entity-action {
      appearance: none;
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
      color: inherit;
      background: transparent;
      font: inherit;
      text-align: inherit;
      cursor: pointer;
    }
    .entity-action:hover {
      color: var(--primary-color);
    }
    .entity-action:focus-visible {
      border-radius: 4px;
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    .summary-metrics .entity-action {
      display: grid;
      text-align: right;
    }
    .summary-metrics strong {
      color: var(--primary-text-color);
      font-size: 1rem;
      overflow-wrap: anywhere;
    }
    .positions {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr));
      gap: 12px;
      padding: 12px;
    }
    .position {
      min-width: 0;
      padding: 16px;
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(--card-background-color);
      box-shadow: var(--ha-card-box-shadow, none);
    }
    .position.is-stale {
      border-style: dashed;
      border-color: var(--warning-color, #d68b00);
    }
    .position-heading,
    .headline-metrics,
    .details,
    .range-labels,
    .range-secondary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .pair {
      font-size: 1.06rem;
      font-weight: 700;
      overflow-wrap: anywhere;
    }
    .meta {
      margin-top: 3px;
      color: var(--secondary-text-color);
      font-size: 0.76rem;
    }
    .badges {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 5px;
    }
    .badge {
      padding: 4px 7px;
      border: 1px solid var(--divider-color);
      border-radius: 999px;
      font-size: 0.69rem;
      font-weight: 700;
    }
    .badge.status {
      background: color-mix(
        in srgb,
        var(--primary-color) 12%,
        var(--card-background-color)
      );
    }
    .badge.neutral {
      color: var(--secondary-text-color);
    }
    .headline-metrics,
    .details {
      margin-top: 15px;
      align-items: flex-start;
    }
    .details {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .headline-metrics > div,
    .headline-metrics > button,
    .details > div,
    .details > button {
      min-width: 0;
      display: grid;
      gap: 3px;
    }
    .headline-metrics span,
    .details span,
    .range-labels > span,
    .range-secondary {
      color: var(--secondary-text-color);
      font-size: 0.7rem;
    }
    .headline-metrics strong,
    .details strong {
      overflow-wrap: anywhere;
      font-size: 0.82rem;
    }
    .details .fee-total {
      grid-column: 1 / -1;
      padding-bottom: 8px;
      border-bottom: 1px solid var(--divider-color);
    }
    .details .fee-total strong {
      font-size: 1rem;
    }
    .range {
      margin-top: 18px;
    }
    .range-labels .range-boundary {
      display: grid;
      gap: 2px;
    }
    .range-labels .upper {
      text-align: right;
    }
    .range-labels strong {
      color: var(--primary-text-color);
      font-size: 0.72rem;
    }
    .range-labels .range-state {
      display: block;
      color: var(--primary-text-color);
      font-weight: 700;
      text-align: center;
    }
    .range-track {
      position: relative;
      display: block;
      box-sizing: border-box;
      width: calc(100% - 14px);
      height: 10px;
      margin: 12px 7px 9px;
      border: 1px solid var(--divider-color);
      border-radius: 999px;
      background: repeating-linear-gradient(
        135deg,
        var(--secondary-background-color) 0,
        var(--secondary-background-color) 5px,
        var(--divider-color) 5px,
        var(--divider-color) 7px
      );
    }
    .range-fill {
      position: absolute;
      inset: 0;
      border-radius: inherit;
      background: color-mix(in srgb, var(--success-color, #2e8b57) 28%, transparent);
    }
    .current-marker {
      position: absolute;
      top: 50%;
      width: 22px;
      height: 22px;
      transform: translate(-50%, -50%);
      color: var(--primary-color);
    }
    .current-marker ha-icon {
      --mdc-icon-size: 22px;
      filter: drop-shadow(0 0 2px var(--card-background-color));
    }
    .range-secondary {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
      align-items: flex-start;
      font-size: 0.65rem;
    }
    .range-secondary .upper {
      text-align: right;
    }
    .range-secondary .range-distance {
      display: grid;
      gap: 2px;
    }
    .range-secondary .range-distance strong {
      color: var(--primary-text-color);
      font-size: 0.67rem;
    }
    .range-secondary .range-current {
      color: var(--primary-text-color);
      font-size: 0.68rem;
      font-weight: 700;
      text-align: center;
    }
    footer {
      margin-top: 14px;
      padding-top: 10px;
      border-top: 1px solid var(--divider-color);
    }
    .freshness {
      display: flex;
      align-items: center;
      gap: 4px;
      color: var(--secondary-text-color);
      font-size: 0.68rem;
    }
    .freshness ha-icon {
      --mdc-icon-size: 15px;
      color: var(--success-color, #2e8b57);
    }
    .freshness.stale,
    .freshness.stale ha-icon {
      color: var(--warning-color, #d68b00);
      font-weight: 700;
    }
    .archive {
      border-top: 1px solid var(--divider-color);
    }
    .archive-toggle {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 13px;
      border: 0;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      cursor: pointer;
      font: inherit;
      font-weight: 600;
    }
    .archive-toggle:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -3px;
    }
    .archive-toggle ha-icon {
      --mdc-icon-size: 18px;
    }
    .archive-toggle .count {
      min-width: 1.3em;
      padding: 2px 5px;
      border-radius: 999px;
      color: var(--text-primary-color);
      background: var(--primary-color);
      font-size: 0.7rem;
    }
    .archive-items {
      background: var(--secondary-background-color);
    }
    .empty,
    .error,
    .loading {
      padding: 28px 20px;
      color: var(--secondary-text-color);
      text-align: center;
    }
    .error {
      color: var(--error-color);
    }
    @media (max-width: 600px) {
      .summary {
        display: block;
      }
      .summary-metrics {
        width: 100%;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px 18px;
        margin-top: 14px;
      }
      .summary-metrics span,
      .summary-metrics .entity-action {
        text-align: left;
      }
      .positions {
        grid-template-columns: 1fr;
        padding: 8px;
        gap: 8px;
      }
      .position {
        padding: 13px;
      }
      .headline-metrics,
      .details {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      .headline-metrics > :first-child {
        grid-column: 1 / -1;
      }
      .details .fee-total {
        grid-column: 1 / -1;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      * {
        scroll-behavior: auto !important;
      }
    }
  `;
}
