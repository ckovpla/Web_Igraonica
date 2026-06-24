const mongoose = require('mongoose');

const computerSchema = mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    type: { type: String, required: true, enum: ['Standard', 'Premium'] },
    specs: { type: String, required: true },
    pricePerHour: { type: Number, required: true },
    status: {
      type: String,
      required: true,
      enum: ['slobodan', 'zauzet', 'servis'],
      default: 'slobodan',
    },
  },
  { timestamps: true }
);

const Computer = mongoose.model('Computer', computerSchema);
module.exports = Computer;
