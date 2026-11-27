// Verdict rules: how honest the "is it really a deal" signal is.
// A verdict comes from the discount alone, so it can never be gamed by a
// big "was" price the store made up — and the evidence line on each card
// says why in plain words.

export function discountPercent(deal) {
  if (!deal.usual || deal.usual <= deal.sale) return 0;
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

export function money(amount) {
  return "$" + amount.toLocaleString("en-US", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

// Verdict tiers, from the discount only:
//   40%+  -> REAL DEAL   (a price clearly below the usual price)
//   25-39% -> SOLID SAVING
//   15-24% -> WORTH A LOOK
//   under 15% -> ROUTINE SALE
export function verdictFor(deal) {
  const pct = discountPercent(deal);
  if (pct >= 40) return { label: "REAL DEAL", tier: "real", blurb: pct + "% off — a price clearly below usual." };
  if (pct >= 25) return { label: "SOLID SAVING", tier: "solid", blurb: pct + "% off a current model — a genuine cut." };
  if (pct >= 15) return { label: "WORTH A LOOK", tier: "look", blurb: "Only " + pct + "% off — good, not a steal." };
  return { label: "ROUTINE SALE", tier: "routine", blurb: "A small cut — this price shows up often." };
}

export function meterWidth(deal) {
  // The meter runs 0-60% so a 60% cut fills it; anything above caps at full.
  return Math.min(100, Math.round((discountPercent(deal) / 60) * 100));
}
