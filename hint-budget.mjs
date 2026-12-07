function isCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

export function restoreHintBudget({ limit, caps, saved }) {
  if (!isCount(limit) || !Array.isArray(caps)) {
    throw new RangeError('Expected a nonnegative limit and a list of slot capacities');
  }

  const savedCounts = Array.isArray(saved) ? saved : [];
  const used = [];
  let spent = 0;

  for (const [index, cap] of caps.entries()) {
    if (!isCount(cap)) throw new RangeError('Each slot needs a nonnegative integer capacity');

    const requested = savedCounts[index];
    const available = Math.min(cap, limit - spent);
    const count = isCount(requested) && requested > 0 && available > 0
      ? Math.min(requested, available)
      : 0;
    used.push(count);
    spent += count;
  }

  return { used, remaining: Math.max(0, limit - spent) };
}
