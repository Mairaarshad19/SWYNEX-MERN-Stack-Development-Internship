const mongoose = require('mongoose');
const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/swynex_marketplace';
module.exports = () => mongoose.connect(uri);
