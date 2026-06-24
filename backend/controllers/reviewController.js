const asyncHandler = require('../middleware/asyncHandler');
const Review = require('../models/reviewModel');

const getReviews = asyncHandler(async (req, res) => {
  const filter = req.query.type ? { type: req.query.type } : {};
  const reviews = await Review.find(filter).sort({ createdAt: -1 });
  res.json(reviews);
});

const createReview = asyncHandler(async (req, res) => {
  const { type, target, rating, comment } = req.body;

  if (!type || !target || !rating || !comment) {
    res.status(400);
    throw new Error('Sva polja su obavezna.');
  }

  const alreadyReviewed = await Review.findOne({ user: req.user._id, type, target });
  if (alreadyReviewed) { res.status(400); throw new Error('Već si ostavio recenziju za ovo.'); }

  const review = await Review.create({
    user: req.user._id, userName: req.user.name, type, target,
    rating: Number(rating), comment,
  });

  res.status(201).json(review);
});

const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);
  if (!review) { res.status(404); throw new Error('Recenzija nije pronađena.'); }

  if (review.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(401);
    throw new Error('Nisi autorizovan da obrišeš ovu recenziju.');
  }

  await Review.deleteOne({ _id: review._id });
  res.json({ message: 'Recenzija obrisana.' });
});

module.exports = { getReviews, createReview, deleteReview };
