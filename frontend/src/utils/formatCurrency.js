/**
 * formatCurrency
 * Helper to format numeric values as currency strings safely.
 *
 * @param {number|string|null|undefined} value
 * @param {string} locale - e.g. 'en-IN' or 'en-US'
 * @param {string} currency - e.g. 'USD', 'INR'
 * @returns {string} formatted currency (or '-' for missing)
 *
 * Examples:
 *  formatCurrency(50000) -> "USD 50,000.00" (for en-IN + USD)
 *  formatCurrency(30000, 'en-US', 'USD') -> "$30,000.00"
 */
export default function formatCurrency(value, locale = 'en-IN', currency = 'USD') {
  if (value === undefined || value === null || value === '') return '-';

  // If value is already a number-like string, try to parse it
  const num = typeof value === 'number' ? value : Number(String(value).replace(/[^0-9.-]+/g, ''));
  if (Number.isNaN(num)) return '-';

  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 2
    }).format(num);
  } catch (e) {
    // Fallback simple formatting
    const fixed = num.toFixed(2);
    return `${currency} ${fixed}`;
  }
}
