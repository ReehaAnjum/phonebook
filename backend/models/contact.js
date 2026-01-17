const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, unique: true },
  phone: { type: String, required: true, trim: true, unique: true},
  email: { type: String, trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Contact', contactSchema);