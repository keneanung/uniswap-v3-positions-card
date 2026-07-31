import { metric, metricAvailable } from "./discovery";
import type { HassEntity, PositionGroup, PriceOrientation } from "./types";

export function formatEntity(
  entity: HassEntity | undefined,
  unavailable: string,
  maximumFractionDigits = 2,
  locale?: string,
): string {
  if (!metricAvailable(entity)) return unavailable;
  const numeric = Number(entity?.state);
  const state = Number.isFinite(numeric)
    ? new Intl.NumberFormat(locale, {
        maximumFractionDigits,
      }).format(numeric)
    : String(entity?.state);
  const unit = entity?.attributes.unit_of_measurement;
  return unit ? `${state} ${String(unit)}` : state;
}

export function formatState(
  position: PositionGroup,
  metricId: string,
  unavailable: string,
  maximumFractionDigits = 6,
  locale?: string,
): string {
  const entity = metric(position, metricId);
  return formatEntity(entity, unavailable, maximumFractionDigits, locale);
}

export interface DisplayPrices {
  current: string;
  lower: string;
  upper: string;
  unit: string;
  orientation: "token_1_per_token_0" | "token_0_per_token_1";
}

function displayValue(
  position: PositionGroup,
  metricId: string,
  reverse: boolean,
): string {
  const entity = metric(position, metricId);
  if (!metricAvailable(entity)) return "";
  if (reverse) {
    const reverseValue = entity?.attributes.reverse_value;
    return reverseValue == null ? "" : String(reverseValue);
  }
  return String(entity?.state ?? "");
}

export function displayPrices(
  position: PositionGroup,
  requested: PriceOrientation = "auto",
): DisplayPrices | undefined {
  const token0 = String(position.attributes.token_0_symbol ?? "");
  const token1 = String(position.attributes.token_1_symbol ?? "");
  const orientation =
    requested === "token_0_per_token_1" ? "token_0_per_token_1" : "token_1_per_token_0";
  const reverse = orientation === "token_0_per_token_1";
  const current = displayValue(position, "current_pool_price", reverse);
  const lower = displayValue(
    position,
    reverse ? "upper_price_boundary" : "lower_price_boundary",
    reverse,
  );
  const upper = displayValue(
    position,
    reverse ? "lower_price_boundary" : "upper_price_boundary",
    reverse,
  );
  if (!current || !lower || !upper) return undefined;
  return {
    current,
    lower,
    upper,
    unit: reverse ? `${token0}/${token1}` : `${token1}/${token0}`,
    orientation,
  };
}
