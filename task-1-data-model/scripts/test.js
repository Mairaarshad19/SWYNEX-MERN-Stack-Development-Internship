const mongoose = require('mongoose');
const connect = require('./db');
const Listing = require('../models/Listing');

const good = () => ({
  listing_id: 'LISTING-9001', // synthetic test record
  provider: new mongoose.Types.ObjectId(),
  category: new mongoose.Types.ObjectId(),
  price: 100,
  status: 'open',
});

const cases = [
  ['T01', 'Normal input', good(), 'saved'],
  ['T02', 'Missing price', { ...good(), listing_id: 'LISTING-9002', price: undefined }, 'rejected'],
  ['T03', 'Negative price', { ...good(), listing_id: 'LISTING-9003', price: -5 }, 'rejected'],
  ['T04', 'Unknown status', { ...good(), listing_id: 'LISTING-9004', status: 'sold' }, 'rejected'],
  ['T05', 'Duplicate listing_id', good(), 'rejected'],
];

(async () => {
  await connect();
  await Listing.init();
  await Listing.deleteMany({ listing_id: /^LISTING-9/ });
  let failed = 0;
  for (const [id, name, data, expected] of cases) {
    let observed = 'saved';
    let detail = '';
    try { await Listing.create(data); }
    catch (e) { observed = 'rejected'; detail = e.message; }
    const pass = observed === expected;
    if (!pass) failed++;
    console.log(`${id} ${name} | expected: ${expected} | observed: ${observed} | ${pass ? 'PASS' : 'FAIL'}`);
    if (detail) console.log(`    ${detail}`);
  }
  await Listing.deleteMany({ listing_id: /^LISTING-9/ });
  await mongoose.disconnect();
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e.message); process.exit(1); });
