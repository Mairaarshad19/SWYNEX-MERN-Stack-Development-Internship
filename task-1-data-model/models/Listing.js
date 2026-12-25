const mongoose = require('mongoose');
const { Schema } = mongoose;

const listingSchema = new Schema(
  {
    listing_id: { type: String, required: true, unique: true, match: /^LISTING-\d{4}$/ },
    provider: { type: Schema.Types.ObjectId, ref: 'Provider', required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
    price: {
      type: Number,
      required: true,
      validate: { validator: (v) => v > 0, message: 'price must be greater than 0' },
    },
    status: { type: String, required: true, enum: ['open', 'pending', 'closed'] },
  },
  { strict: 'throw', timestamps: true }
);

module.exports = mongoose.model('Listing', listingSchema);
