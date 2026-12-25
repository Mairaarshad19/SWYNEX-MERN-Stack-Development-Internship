const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { parse } = require('csv-parse/sync');
const connect = require('./db');
const Provider = require('../models/Provider');
const Category = require('../models/Category');
const Listing = require('../models/Listing');

// Find a document by name, or create it
const getId = async (Model, name) => {
  if (!name) return undefined; // lets the Listing "required" rule report it
  const doc = await Model.findOneAndUpdate({ name }, { name }, { upsert: true, returnDocument: 'after' });
  return doc._id;
};

(async () => {
  await connect();
  // Clears only these three collections, so the script can be re-run
  for (const M of [Listing, Provider, Category]) {
    await M.deleteMany({});
    await M.init(); // build unique indexes
  }

  const file = path.join(__dirname, '../data/practice-data.csv');
  const rows = parse(fs.readFileSync(file), { columns: true });
  let ok = 0;
  for (const row of rows) {
    try {
      await Listing.create({
        ...row,
        provider: await getId(Provider, row.provider),
        category: await getId(Category, row.category),
      });
      ok++;
    } catch (err) {
      console.log(`Rejected ${row.listing_id}: ${err.message}`);
    }
  }
  console.log(`Rows read: ${rows.length}`);
  console.log(`Listings saved: ${ok}`);
  console.log(`Providers: ${await Provider.countDocuments()}`);
  console.log(`Categories: ${await Category.countDocuments()}`);
  await mongoose.disconnect();
})().catch((e) => { console.error(e.message); process.exit(1); });
