export interface NormalizedQuantityResult {
  value: number;
  adjusted: boolean;
}

/**
 * Validates and snaps a user-supplied quantity to the nearest valid multiple
 * of `step`, enforcing a lower bound of `minQty`.
 */
export function normalizeQuantityToStep(
  rawInput: string | number,
  step: number,
  minQty: number
): NormalizedQuantityResult {
  const safeStep = Number.isFinite(step) && step > 0 ? Math.floor(step) : 1;
  const safeMin =
    Number.isFinite(minQty) && minQty >= safeStep
      ? Math.round(minQty / safeStep) * safeStep
      : safeStep;

  const trimmed = typeof rawInput === 'string' ? rawInput.trim() : String(rawInput);
  const parsed = Number(trimmed);

  if (trimmed === '' || !Number.isFinite(parsed) || parsed <= 0) {
    return { value: safeMin, adjusted: true };
  }

  const rounded = Math.round(parsed / safeStep) * safeStep;
  const clamped = Math.max(safeMin, rounded);

  return {
    value: clamped,
    adjusted: clamped !== parsed,
  };
}
