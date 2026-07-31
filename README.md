# Uniswap v3 Positions Card

A responsive Lovelace card that discovers entities from the
[`uniswap_v3`](https://github.com/keneanung/home-assistant-uniswap-v3) integration
and renders one section per NFT position. A dashboard needs one card instance;
new positions do not require YAML changes.

> The card presents financial information, not financial advice. It never signs
> or sends transactions.

## Features

- Groups explicit `position_id` and `metric_id` metadata, not entity IDs.
- Handles renamed IDs and uses registry device/config-entry associations when
  Home Assistant exposes them.
- Renders arbitrary token symbols and decimals without ETH/stablecoin assumptions.
- Shows composition, fees, explicit price orientation, range location,
  below/in/above-range text, boundary distances, and freshness.
- Uses token symbols in amount labels, prioritizes combined fiat fees, and formats
  numbers and timestamps using the Home Assistant language.
- Uses Home Assistant themes, accessible text/icons/patterns, responsive layouts,
  and English/German labels.
- Opens Home Assistant's native entity details and history dialog when an
  entity-backed value is clicked or activated with the keyboard.
- Sorts by attention, status, value, fees, lifecycle age, or NFT ID.
- Implements a presentation-only archive without deleting entities or history.
- Includes a graphical editor and strict YAML validation.
- Loads no remote JavaScript at runtime.

## Installation

### HACS

1. Add this repository to HACS as a custom **Dashboard** repository.
2. Install **Uniswap v3 Positions Card**.
3. Refresh the browser. HACS normally registers
   `/hacsfiles/uniswap-v3-positions-card/uniswap-v3-positions-card.js`.

### Manual

Copy `dist/uniswap-v3-positions-card.js` to
`config/www/uniswap-v3-positions-card.js`. Add it under **Settings → Dashboards →
Resources** as a JavaScript module:

```text
/local/uniswap-v3-positions-card.js
```

## Configuration

```yaml
type: custom:uniswap-v3-positions-card
config_entry_id: YOUR_CONFIG_ENTRY_ID
archive_after: 30d
show_archive: collapsed
sort_by: attention
show_aggregate_header: true
price_orientation: auto
view: compact
freshness_warning: 15m
boundary_warning: 5
```

All options except `type` are optional.

| Option                        | Values                                                                         | Default               |
| ----------------------------- | ------------------------------------------------------------------------------ | --------------------- |
| `device_id`                   | wallet device ID                                                               | any matching instance |
| `config_entry_id`             | integration config entry ID                                                    | any matching instance |
| `wallet_address` + `chain_id` | public wallet/chain selector                                                   | unset                 |
| `archive_after`               | `12h`, `30d`, `8w`, etc.                                                       | `30d`                 |
| `show_archive`                | `hidden`, `collapsed`, `expanded`                                              | `collapsed`           |
| `sort_by`                     | `attention`, `status`, `value`, `fee_value`, `newest`, `oldest`, `position_id` | `attention`           |
| `price_orientation`           | `auto`, `token_1_per_token_0`, `token_0_per_token_1`                           | `auto`                |
| `view`                        | `compact`, `detailed`                                                          | `compact`             |
| `freshness_warning`           | duration                                                                       | `15m`                 |
| `boundary_warning`            | percentage                                                                     | `5`                   |
| `show_aggregate_header`       | boolean                                                                        | `true`                |

`auto` preserves the integration's token1-per-token0 orientation. It never guesses
that a symbol is a stablecoin. Select the reverse orientation explicitly.

## Dynamic discovery

On each Home Assistant state update, the card finds entities marked
`integration_domain: uniswap_v3`, applies the configured selector, and groups by
chain, manager, and position ID. Newly created entities appear automatically.
Disabled or missing optional entities are ignored safely.

Every entity-backed value targets its own entity. For example, clicking a token's
unclaimed fee opens that fee sensor, while clicking position value, current price,
or a boundary opens the corresponding sensor. Values computed only as card
fallbacks are plain text because no Home Assistant entity exists for them.

## Archive behavior

Active and unknown positions stay in the main view. Closed, transferred, and
burned positions enter the presentation archive. The card uses only `closed_at`,
`transferred_at`, or `burned_at` supplied by the integration. Without a reliable
timestamp it never age-hides a position. “Show archived positions” reveals every
retained archive item. No entity, registry record, or Recorder history is changed.

## Range display and accessibility

The range marker clamps visually at an edge for out-of-range values while
preserving explicit `below range` or `above range` text. Pattern, icon, label, and
border style accompany color. Boundary percentages use current price as their
denominator and explicitly say whether each boundary is above or below it. Theme
variables supply light and dark mode colors.

## Troubleshooting

- **No positions:** verify integration metadata; select `config_entry_id` when
  multiple wallets exist.
- **Unavailable values:** fiat valuation appears when the integration has explicit
  address-keyed Home Assistant price entities configured. Missing token sources
  affect only dependent fiat values. Return versus holding appears only while the
  integration has a complete supported baseline and event scan.
- **Old frontend after upgrade:** clear the browser cache or reload the resource.
- **Renamed entity:** renames work through stable attributes; ensure the entity is
  not disabled.

## Development

```bash
npm ci
npm run check
npm run lint
npm test
npm run build
npm audit
```

Maintainable source is in `src/`; the single-file HACS artifact is
`dist/uniswap-v3-positions-card.js`.

## License

MIT
