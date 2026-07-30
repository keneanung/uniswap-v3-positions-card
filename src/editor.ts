import { LitElement, css, html } from "lit";

import type { CardConfig, HomeAssistantLike } from "./types";

export class UniswapV3PositionsCardEditor extends LitElement {
  static override properties = {
    hass: { attribute: false },
    _config: { state: true },
  };

  hass?: HomeAssistantLike;
  private _config: CardConfig = {
    type: "custom:uniswap-v3-positions-card",
  };

  setConfig(config: CardConfig): void {
    this._config = { ...config };
  }

  protected override render() {
    return html`<div class="form">
      ${this._textField("config_entry_id", "Config entry ID")}
      ${this._textField("device_id", "Wallet device ID")}
      ${this._textField("archive_after", "Archive after", "30d")}
      <label>
        Archive display
        <select
          .value=${this._config.show_archive ?? "collapsed"}
          @change=${(event: Event) =>
            this._changed("show_archive", (event.target as HTMLSelectElement).value)}
        >
          <option value="hidden">Hidden</option>
          <option value="collapsed">Collapsed</option>
          <option value="expanded">Expanded</option>
        </select>
      </label>
      <label>
        Price orientation
        <select
          .value=${this._config.price_orientation ?? "auto"}
          @change=${(event: Event) =>
            this._changed(
              "price_orientation",
              (event.target as HTMLSelectElement).value,
            )}
        >
          <option value="auto">Token 1 per token 0 (auto)</option>
          <option value="token_1_per_token_0">Token 1 per token 0</option>
          <option value="token_0_per_token_1">Token 0 per token 1</option>
        </select>
      </label>
      <label class="checkbox">
        <input
          type="checkbox"
          .checked=${this._config.show_aggregate_header ?? true}
          @change=${(event: Event) =>
            this._changed(
              "show_aggregate_header",
              (event.target as HTMLInputElement).checked,
            )}
        />
        Show aggregate header
      </label>
    </div>`;
  }

  private _textField(key: keyof CardConfig, label: string, placeholder = "") {
    return html`<label>
      ${label}
      <input
        .value=${String(this._config[key] ?? "")}
        placeholder=${placeholder}
        @input=${(event: Event) =>
          this._changed(key, (event.target as HTMLInputElement).value || undefined)}
      />
    </label>`;
  }

  private _changed(key: keyof CardConfig, value: unknown): void {
    this._config = { ...this._config, [key]: value };
    this.dispatchEvent(
      new CustomEvent("config-changed", {
        detail: { config: this._config },
        bubbles: true,
        composed: true,
      }),
    );
  }

  static override styles = css`
    .form {
      display: grid;
      gap: 14px;
      padding: 8px 0;
    }
    label {
      display: grid;
      gap: 5px;
      color: var(--primary-text-color);
    }
    input,
    select {
      box-sizing: border-box;
      width: 100%;
      padding: 10px;
      border: 1px solid var(--divider-color);
      border-radius: 6px;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      font: inherit;
    }
    .checkbox {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .checkbox input {
      width: auto;
    }
  `;
}

if (!customElements.get("uniswap-v3-positions-card-editor")) {
  customElements.define(
    "uniswap-v3-positions-card-editor",
    UniswapV3PositionsCardEditor,
  );
}
