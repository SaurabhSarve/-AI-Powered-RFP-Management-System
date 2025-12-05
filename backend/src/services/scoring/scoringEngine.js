/**
 * scoringEngine
 * Deterministic scoring for proposals.
 *
 * priceScore: 1 is best (lowest price)
 * termsScore: based on warranty and payment terms matching or better
 * deliveryScore: based on meeting requested deliveryDays
 * completenessScore: from proposal.completenessScore
 * finalScore: weighted sum
 */

function normalizePriceScores(proposals) {
  const prices = proposals.map(p => (p.totalPrice ?? Infinity));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return proposals.map(p => {
    if (!isFinite(p.totalPrice)) return 0;
    if (min === max) return 1;
    const score = 1 - (p.totalPrice - min) / (max - min);
    return Math.max(0, Math.min(1, score));
  });
}

function evaluateTermsScore(rfp, proposal) {
  let score = 0;
  // simple: if warranty >= rfp.warranty -> +0.5 else 0
  try {
    if (rfp.warranty && proposal.warranty) {
      // parse numeric years if present like "1 year", "2 yrs"
      const getYears = (s) => {
        if (!s) return 0;
        const m = String(s).match(/(\d+(\.\d+)?)/);
        return m ? parseFloat(m[1]) : 0;
      };
      const rv = getYears(rfp.warranty);
      const pv = getYears(proposal.warranty);
      if (pv >= rv && rv > 0) score += 0.5;
    }
  } catch {}
  // payment terms: if proposal paymentTerms includes 'net' and number <= rfp.paymentTerms number
  try {
    if (rfp.paymentTerms && proposal.paymentTerms) {
      const mrfp = String(rfp.paymentTerms).match(/(\d+)/);
      const mp = String(proposal.paymentTerms).match(/(\d+)/);
      if (mrfp && mp) {
        const rnum = parseInt(mrfp[1], 10);
        const pnum = parseInt(mp[1], 10);
        if (pnum <= rnum) score += 0.5;
      }
    }
  } catch {}
  return Math.max(0, Math.min(1, score));
}

function evaluateDeliveryScore(rfp, proposal) {
  if (!rfp.deliveryDays) return 0.5;
  if (!proposal.deliveryDays) return 0;
  const diff = proposal.deliveryDays - rfp.deliveryDays;
  if (diff <= 0) return 1;
  const score = 1 - (diff / Math.max(rfp.deliveryDays, 1));
  return Math.max(0, Math.min(1, score));
}

exports.scoreAll = function (rfp, proposals) {
  // proposals is array of proposal docs (may include vendorId populated)
  const normalizedPrice = normalizePriceScores(proposals);
  const ret = {};
  for (let i = 0; i < proposals.length; i++) {
    const p = proposals[i];
    const priceScore = normalizedPrice[i] ?? 0;
    const termsScore = evaluateTermsScore(rfp, p);
    const deliveryScore = evaluateDeliveryScore(rfp, p);
    const completenessScore = p.completenessScore ?? 0;

    // weights
    const weights = { price: 0.5, terms: 0.2, delivery: 0.15, completeness: 0.15 };
    const finalScore = (priceScore * weights.price) + (termsScore * weights.terms) + (deliveryScore * weights.delivery) + (completenessScore * weights.completeness);

    ret[String(p.vendorId?._id ?? p.vendorId)] = {
      vendorName: p.vendorId?.name || null,
      totalPrice: p.totalPrice ?? null,
      priceScore,
      termsScore,
      deliveryScore,
      completenessScore,
      finalScore
    };
  }
  return ret;
};
