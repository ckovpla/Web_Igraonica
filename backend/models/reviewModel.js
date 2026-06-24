const mongoose = require('mongoose');

// Jedinstven model za SVE recenzije (igraonica i proizvodi). Frontend
// (ReviewsScreen.jsx) filtrira preko query parametra ?type=igraonica|proizvod
// i prikazuje `target` (naziv igraonice ili naziv proizvoda) kao tekst.
const reviewSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    userName: { type: String, required: true },
    type: { type: String, required: true, enum: ['igraonica', 'proizvod'] },
    target: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const Review = mongoose.model('Review', reviewSchema);
module.exports = Review;
