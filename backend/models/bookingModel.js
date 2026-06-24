const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    computer: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Computer' },
    computerName: { type: String, required: true },
    computerType: { type: String, required: true, enum: ['Standard', 'Premium'] },
    date: { type: String, required: true },
    time: { type: String, required: true },
    hours: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    isPaid: { type: Boolean, default: false },
    paymentIntentId: { type: String },
    status: {
      type: String,
      enum: ['aktivna', 'završena', 'otkazana'],
      default: 'aktivna',
    },
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);
module.exports = Booking;
