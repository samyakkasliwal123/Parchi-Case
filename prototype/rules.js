// Parchi decision rules. "slip" is what the shopper agreed to; "offer" is what the AI found.
function decide(slip, offer) {
  if ((slip.blocked || []).includes(offer.category)) return { action: 'stop', reasons: ['This type of product is blocked'] };
  if ((offer.spentThisMonth || 0) + offer.price > (slip.monthLimit ?? Infinity)) return { action: 'stop', reasons: ['This would cross your monthly limit'] };
  const r = [];
  if (offer.price > slip.cap) r.push(`₹${offer.price - slip.cap} over your limit`);
  for (const k in slip.must) if (offer.details[k] !== slip.must[k]) r.push(`${k} is ${offer.details[k] ?? 'not stated'}, not ${slip.must[k]}`);
  if (slip.brand && !slip.brandCanChange && offer.brand !== slip.brand) r.push('Different brand');
  if ((offer.extras || []).length) r.push(`Extra item added: ${offer.extras.join(', ')}`);
  if (offer.returnable === false && offer.price > 200) r.push('Cannot be returned');
  if (offer.daysSinceSame !== undefined && offer.daysSinceSame < 7) r.push('You bought this less than a week ago');
  return r.length ? { action: 'ask', reasons: r } : { action: 'buy', reasons: ['Everything matches your slip'] };
}
// "bought" is what the AI ordered; "got" is what arrived. "okayed" lists changes the shopper approved.
function whoPays(slip, bought, got, okayed = []) {
  const broke = Object.keys(slip.must).some(k => bought.details[k] !== slip.must[k] && !okayed.includes(k));
  if (broke || (bought.price > slip.cap && !okayed.includes('price'))) return 'ai';
  if (got.damaged || Object.keys(bought.details).some(k => got.details[k] !== bought.details[k])) return 'seller';
  return 'return rules';
}
if (typeof module !== 'undefined') module.exports = { decide, whoPays };
