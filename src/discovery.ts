import type {
  CardConfig,
  DiscoveryResult,
  HassEntity,
  HomeAssistantLike,
  PositionGroup,
} from "./types";

const DOMAIN = "uniswap_v3";

function registryEntry(hass: HomeAssistantLike, entityId: string) {
  return hass.entities?.[entityId];
}

function matchesSelection(
  hass: HomeAssistantLike,
  entity: HassEntity,
  config: CardConfig,
): boolean {
  const attrs = entity.attributes;
  const registry = registryEntry(hass, entity.entity_id);
  if (attrs.integration_domain !== DOMAIN) return false;
  if (registry?.platform && registry.platform !== DOMAIN) return false;
  if (config.device_id && registry?.device_id !== config.device_id) return false;
  if (
    config.config_entry_id &&
    attrs.config_entry_id !== config.config_entry_id &&
    registry?.config_entry_id !== config.config_entry_id
  ) {
    return false;
  }
  if (
    config.wallet_address &&
    String(attrs.wallet_address ?? "").toLowerCase() !==
      config.wallet_address.toLowerCase()
  ) {
    return false;
  }
  if (config.chain_id !== undefined && Number(attrs.chain_id) !== config.chain_id) {
    return false;
  }
  return typeof attrs.metric_id === "string";
}

function mergeMetadata(
  target: Record<string, unknown>,
  source: Record<string, unknown>,
): void {
  for (const [key, value] of Object.entries(source)) {
    if (value !== undefined && value !== null && target[key] == null) {
      target[key] = value;
    }
  }
}

export function discoverEntities(
  hass: HomeAssistantLike,
  config: CardConfig,
): DiscoveryResult {
  const groups = new Map<string, PositionGroup>();
  const aggregates = new Map<string, HassEntity>();
  let matchingEntityCount = 0;

  for (const entity of Object.values(hass.states)) {
    if (!matchesSelection(hass, entity, config)) continue;
    const registry = registryEntry(hass, entity.entity_id);
    if (registry?.disabled_by) continue;
    matchingEntityCount += 1;
    const metricId = String(entity.attributes.metric_id);
    const positionId = entity.attributes.position_id;
    if (positionId === undefined || positionId === null) {
      aggregates.set(metricId, entity);
      continue;
    }
    const chainId = Number(entity.attributes.chain_id);
    const manager = String(entity.attributes.position_manager_address ?? "");
    const key = `${chainId}:${manager.toLowerCase()}:${String(positionId)}`;
    let group = groups.get(key);
    if (!group) {
      group = {
        key,
        positionId: String(positionId),
        chainId,
        configEntryId: String(entity.attributes.config_entry_id ?? "") || undefined,
        walletAddress: String(entity.attributes.wallet_address ?? "") || undefined,
        deviceId: registry?.device_id ?? undefined,
        managerAddress: manager || undefined,
        metrics: new Map(),
        attributes: {},
        status: "unknown",
        rangeState: "unknown",
      };
      groups.set(key, group);
    }
    group.metrics.set(metricId, entity);
    mergeMetadata(group.attributes, entity.attributes);
    if (metricId === "status" && entity.state !== "unavailable") {
      group.status = entity.state;
    } else if (typeof entity.attributes.status === "string") {
      group.status = entity.attributes.status;
    }
    if (metricId === "range_state" && entity.state !== "unavailable") {
      group.rangeState = entity.state;
    } else if (typeof entity.attributes.range_state === "string") {
      group.rangeState = entity.attributes.range_state;
    }
  }

  return {
    positions: [...groups.values()],
    aggregates,
    matchingEntityCount,
  };
}

export function metric(
  position: PositionGroup,
  metricId: string,
): HassEntity | undefined {
  return position.metrics.get(metricId);
}

export function metricAvailable(entity: HassEntity | undefined): boolean {
  return Boolean(
    entity &&
      entity.state !== "unavailable" &&
      entity.state !== "unknown" &&
      entity.state !== "",
  );
}
