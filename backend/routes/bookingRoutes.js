const express = require('express');
const router = express.Router();
const {
  createPaymentIntent, createBooking, getMyBookings, getBookings, endBooking, deleteBooking,
} = require('../controllers/bookingController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getBookings).post(protect, createBooking);
router.route('/create-payment-intent').post(protect, createPaymentIntent);
router.route('/my').get(protect, getMyBookings);
router.route('/:id/end').put(protect, endBooking);
router.route('/:id').delete(protect, admin, deleteBooking);

module.exports = router;
