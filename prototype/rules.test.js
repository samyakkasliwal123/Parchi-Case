// Run with: node rules.test.js
const assert = require('assert');
const { decide, whoPays } = require('./rules.js');
const slip = { cap: 280, must: { Type: 'Whole wheat' }, monthLimit: 2000, blocked: ['Medicine'] };
const offer = (x = {}) => ({ price: 250, details: { Type: 'Whole wheat' }, extras: [], ...x });
const wrong = { Type: 'Multigrain' };
const decisions = [
  ['everything matches', offer(), 'buy'],
  ['price exactly at the limit', offer({ price: 280 }), 'buy'],
  ['price one rupee over the limit', offer({ price: 281 }), 'ask'],
  ['a detail is different', offer({ details: wrong }), 'ask'],
  ['a detail is missing', offer({ details: {} }), 'ask'],
  ['an extra item is added', offer({ extras: ['Gift wrap'] }), 'ask'],
  ['over 200 rupees and cannot be returned', offer({ returnable: false }), 'ask'],
  ['exactly 200 rupees and cannot be returned', offer({ price: 200, returnable: false }), 'buy'],
  ['same item bought 6 days ago', offer({ daysSinceSame: 6 }), 'ask'],
  ['same item bought 7 days ago', offer({ daysSinceSame: 7 }), 'buy'],
  ['blocked product type', offer({ category: 'Medicine' }), 'stop'],
  ['would cross the monthly limit', offer({ spentThisMonth: 1800 }), 'stop'],
  ['exactly at the monthly limit', offer({ spentThisMonth: 1750 }), 'buy'],
];
for (const [name, o, want] of decisions) assert.strictEqual(decide(slip, o).action, want, name);
const refunds = [
  ['AI bought the wrong type', offer({ details: wrong }), offer({ details: wrong }), [], 'ai'],
  ['AI paid over the limit', offer({ price: 300 }), offer({ price: 300 }), [], 'ai'],
  ['shopper had approved the higher price', offer({ price: 300 }), offer({ price: 300 }), ['price'], 'return rules'],
  ['shopper had approved the other type', offer({ details: wrong }), offer({ details: wrong }), ['Type'], 'return rules'],
  ['seller sent the wrong type', offer(), offer({ details: wrong }), [], 'seller'],
  ['item arrived damaged', offer(), offer({ damaged: true }), [], 'seller'],
  ['shopper changed their mind', offer(), offer(), [], 'return rules'],
];
for (const [name, bought, got, ok, want] of refunds) assert.strictEqual(whoPays(slip, bought, got, ok), want, name);
console.log(`${decisions.length + refunds.length} test cases passed`);
