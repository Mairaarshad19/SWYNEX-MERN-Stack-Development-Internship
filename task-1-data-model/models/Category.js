const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  { name: { type: String, required: true, unique: true, trim: true } },
  { strict: 'throw' }
);

module.exports = mongoose.model('Category', categorySchema);
