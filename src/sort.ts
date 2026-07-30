import { metric, metricAvailable } from "./discovery";
import type { PositionGroup, SortMode } from "./types";

function numericMetric(position: PositionGroup, metricId: string): number {
  const entity = metric(position, metricId);
  if (!metricAvailable(entity)) return Number.NEGATIVE_INFINITY;
  const value = Number(entity?.state);
  return Number.isFinite(value) ? value : Number.NEGATIVE_INFINITY;
}

function lifecycleTime(position: PositionGroup): number {
  for (const key of [
    "opened_at",
    "discovered_at",
    "closed_at",
    "transferred_at",
    "burned_at",
  ]) {
    const value = position.attributes[key];
    if (typeof value === "string") {
      const parsed = Date.parse(value);
      if (Number.isFinite(parsed)) return parsed;
    }
  }
  return 0;
}

export function attentionScore(
  position: PositionGroup,
  boundaryThreshold: number,
): number {
  const freshness = metric(position, "data_age");
  const status = metric(position, "status");
  if (!metricAvailable(status) || !metricAvailable(freshness)) return 600;
  if (position.rangeState === "below_range") return 500;
  if (position.rangeState === "above_range") return 450;
  const lower = numericMetric(position, "distance_to_lower_boundary");
  const upper = numericMetric(position, "distance_to_upper_boundary");
  if (
    (Number.isFinite(lower) && lower <= boundaryThreshold) ||
    (Number.isFinite(upper) && upper <= boundaryThreshold)
  ) {
    return 400 - Math.min(lower, upper);
  }
  if (position.status === "closed" || position.status === "transferred") return 300;
  return position.status === "active" ? 100 : 200;
}

export function sortPositions(
  positions: PositionGroup[],
  mode: SortMode = "attention",
  boundaryThreshold = 5,
): PositionGroup[] {
  return [...positions].sort((left, right) => {
    switch (mode) {
      case "attention":
        return (
          attentionScore(right, boundaryThreshold) -
          attentionScore(left, boundaryThreshold)
        );
      case "status":
        return left.status.localeCompare(right.status);
      case "value":
        return (
          numericMetric(right, "total_position_value") -
          numericMetric(left, "total_position_value")
        );
      case "fee_value":
        return (
          numericMetric(right, "total_unclaimed_fee_value") -
          numericMetric(left, "total_unclaimed_fee_value")
        );
      case "newest":
        return lifecycleTime(right) - lifecycleTime(left);
      case "oldest":
        return lifecycleTime(left) - lifecycleTime(right);
      case "position_id":
        return BigInt(left.positionId) < BigInt(right.positionId) ? -1 : 1;
    }
  });
}
