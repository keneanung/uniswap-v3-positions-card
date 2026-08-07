# DeFi Cards for Home Assistant

A HACS frontend bundle of independent, specialized cards for the
[`defi_portfolio`](https://github.com/keneanung/home-assistant-defi-portfolio)
integration. The bundle registers:

- `custom:uniswap-v3-positions-card`
- `custom:aave-v3-position-card`
- `custom:defi-wallet-card`

Each card is independently placeable. This bundle does not control or recreate a
dashboard layout, and simple portfolio totals are best shown with standard Home
Assistant cards.

## Breaking change

The HACS artifact is now `home-assistant-defi-cards.js`, built from the repository
eventually named `home-assistant-defi-cards`. Remove the old Lovelace resource,
install/upgrade the renamed Dashboard repository, and register:

```text
/hacsfiles/home-assistant-defi-cards/home-assistant-defi-cards.js
```

The Uniswap custom element name is unchanged, but discovery now requires the
backend's stable `defi_portfolio` attributes. The old `uniswap_v3` integration is
not discovered.

## Uniswap v3 positions card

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

It retains dynamic NFT discovery, lifecycle archive, arbitrary token metadata,
fee/principal separation, explicit price orientation, range visualization,
freshness, accessibility, native more-info actions, and sorting. It groups
`protocol: uniswap_v3`, `resource_type: protocol_position`, and `resource_id`
rather than parsing entity IDs.

## Aave v3 position card

```yaml
type: custom:aave-v3-position-card
config_entry_id: YOUR_CONFIG_ENTRY_ID
title: Lending position
show_reserves: true
```

The focused Aave card shows health factor with explicit healthy/below-target/
warning/liquidation-risk presentation, the backend warning and target, collateral,
debt, net value, current LTV, liquidation threshold, supply/borrow/net APY, and
per-reserve supplied/borrowed assets. Infinite no-debt health factor is shown as
`∞`; unavailable inputs and partial protocol errors are shown instead of guessed.

## Wallet card

```yaml
type: custom:defi-wallet-card
config_entry_id: YOUR_CONFIG_ENTRY_ID
title: Wallet
show_zero_balances: false
```

The wallet card discovers `protocol: wallet` assets and displays the native
currency and known ERC-20 balances with their configured fiat valuations. Native
currency is shown first, valued tokens are ordered by value, unavailable prices
are explicit, and zero balances are hidden by default. It does not claim to
discover arbitrary ERC-20 holdings; the backend's explicit and protocol-known
token universe remains authoritative.

All cards accept `device_id`, `config_entry_id`, or `wallet_address` plus
`chain_id` selectors. Disabled entities are ignored. Renamed entity IDs work
because discovery uses attributes and registry associations.

## Shared frontend infrastructure

`src/discovery.ts`, `src/types.ts`, and `src/format.ts` provide common selection,
protocol-resource grouping, availability, types, and locale-aware formatting.
Protocol-specific rendering remains in separate Uniswap, Aave, and wallet
components.

## Development

```bash
npm ci
npm run check
npm run lint
npm test
npm run format:check
npm run build
npm audit
```

The production HACS artifact is `dist/home-assistant-defi-cards.js`.

## License

MIT
