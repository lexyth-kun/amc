export const AMC_METRICS_BASE_DATE = '2026-12-12T00:00:00+07:00';
export const AMC_BASE_REVIEW_COUNT = 2000;
export const AMC_BASE_ORDER_COUNT = 500000;
export const AMC_REVIEWS_PER_DAY = 6;
export const AMC_ORDERS_PER_DAY = 350;

export function formatIndonesianNumber(value: number): string {
  return Math.max(0, Math.round(value))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function computeElapsedMetricDays(nowMs = Date.now()): number {
  const baseMs = new Date(AMC_METRICS_BASE_DATE).getTime();
  return Math.max(0, Math.floor((nowMs - baseMs) / 86_400_000));
}

export function computeLiveReviewCount(nowMs = Date.now()): number {
  return AMC_BASE_REVIEW_COUNT + computeElapsedMetricDays(nowMs) * AMC_REVIEWS_PER_DAY;
}

export function computeLiveOrderCount(nowMs = Date.now()): number {
  return AMC_BASE_ORDER_COUNT + computeElapsedMetricDays(nowMs) * AMC_ORDERS_PER_DAY;
}

export function formatLiveReviewLabel(nowMs = Date.now()): string {
  return `${formatIndonesianNumber(computeLiveReviewCount(nowMs))}+`;
}

export function formatLiveOrderLabel(nowMs = Date.now()): string {
  return `${formatIndonesianNumber(computeLiveOrderCount(nowMs))}++`;
}
