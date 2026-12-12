export function applyDiscount(total, percentage) {
  if (!Number.isFinite(total) || total < 0) {
    throw new RangeError("total must be a non-negative number");
  }
  if (!Number.isFinite(percentage) || percentage < 0 || percentage > 100) {
    throw new RangeError("percentage must be between 0 and 100");
  }

  return Math.round(total * (1 - percentage) * 100) / 100;
}
