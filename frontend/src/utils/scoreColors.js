/**
 * scoreColor
 * Map a normalized score (0..1) to Tailwind-like color classes for badges/rows.
 *
 * Returns a string with classes you can apply to an element, e.g.
 *  <span className={scoreColor(0.85)}>0.85</span>
 *
 * Color buckets:
 *  0.80 - 1.00 => green/emerald
 *  0.60 - 0.80 => lime/green-yellow
 *  0.40 - 0.60 => yellow
 *  0.20 - 0.40 => orange
 *  0.00 - 0.20 => red
 *
 * If score is null/undefined/NaN, returns a neutral slate style.
 *
 * You can also call formatScorePercent to get human friendly percent text.
 */

export function scoreColor(score) {
  if (score === null || score === undefined || Number.isNaN(Number(score))) {
    return 'bg-slate-100 text-slate-700';
  }
  const s = Math.max(0, Math.min(1, Number(score)));

  if (s >= 0.8) return 'bg-emerald-100 text-emerald-800';
  if (s >= 0.6) return 'bg-lime-100 text-lime-800';
  if (s >= 0.4) return 'bg-yellow-100 text-yellow-800';
  if (s >= 0.2) return 'bg-orange-100 text-orange-800';
  return 'bg-red-100 text-red-800';
}

/**
 * formatScorePercent
 * Convert a 0..1 score into percentage string with 0-2 decimal places as needed.
 * formatScorePercent(0.857) -> "85.7%"
 */
export function formatScorePercent(score, decimals = 1) {
  if (score === null || score === undefined || Number.isNaN(Number(score))) return '-';
  const s = Math.max(0, Math.min(1, Number(score)));
  const pct = (s * 100).toFixed(decimals);
  // trim trailing .0 when decimals === 1 and value is integer
  if (decimals > 0 && pct.endsWith('.0')) return `${parseInt(pct, 10)}%`;
  return `${pct}%`;
}

export default scoreColor;
