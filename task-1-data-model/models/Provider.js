const mongoose = require('mongoose');

const providerSchema = new mongoose.Schema(
  { name: { type: String, required: true, unique: true, trim: true } },
  { strict: 'throw' }
);

module.exports = mongoose.model('Provider', providerSchema);
