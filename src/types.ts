export type ArchiveMode = "hidden" | "collapsed" | "expanded";
export type SortMode =
  | "attention"
  | "status"
  | "value"
  | "fee_value"
  | "newest"
  | "oldest"
  | "position_id";
export type PriceOrientation = "auto" | "token_1_per_token_0" | "token_0_per_token_1";

export interface CardConfig {
  type: "custom:uniswap-v3-positions-card";
  device_id?: string;
  config_entry_id?: string;
  wallet_address?: string;
  chain_id?: number;
  archive_after?: string;
  show_archive?: ArchiveMode;
  sort_by?: SortMode;
  show_aggregate_header?: boolean;
  price_orientation?: PriceOrientation;
  view?: "compact" | "detailed";
  freshness_warning?: string;
  boundary_warning?: number;
}

export interface AaveCardConfig {
  type: "custom:aave-v3-position-card";
  device_id?: string;
  config_entry_id?: string;
  wallet_address?: string;
  chain_id?: number;
  title?: string;
  show_reserves?: boolean;
}

export interface WalletCardConfig {
  type: "custom:defi-wallet-card";
  device_id?: string;
  config_entry_id?: string;
  wallet_address?: string;
  chain_id?: number;
  title?: string;
  show_zero_balances?: boolean;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
  last_changed?: string;
  last_updated?: string;
}

export interface EntityRegistryEntry {
  device_id?: string | null;
  platform?: string;
  config_entry_id?: string | null;
  disabled_by?: string | null;
}

export interface HomeAssistantLike {
  states: Record<string, HassEntity>;
  entities?: Record<string, EntityRegistryEntry>;
  language?: string;
}

export interface PositionGroup {
  key: string;
  positionId: string;
  chainId: number;
  configEntryId?: string;
  walletAddress?: string;
  deviceId?: string;
  managerAddress?: string;
  metrics: Map<string, HassEntity>;
  attributes: Record<string, unknown>;
  status: string;
  rangeState: string;
}

export interface DiscoveryResult {
  positions: PositionGroup[];
  aggregates: Map<string, HassEntity>;
  matchingEntityCount: number;
}

export interface ProtocolResources {
  summaries: Map<string, HassEntity>;
  resources: Map<string, Map<string, HassEntity>>;
  resourceAttributes: Map<string, Record<string, unknown>>;
  matchingEntityCount: number;
}
