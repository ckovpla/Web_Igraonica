const asyncHandler = require('../middleware/asyncHandler');
const Booking = require('../models/bookingModel');
const Computer = require('../models/computerModel');
const stripe = require('../config/stripe');

// @desc    Kreiranje Stripe Payment Intent-a (backend računa tačnu cenu iz baze)
// @route   POST /api/bookings/create-payment-intent
// @access  Private
const createPaymentIntent = asyncHandler(async (req, res) => {
  const { computerId, hours } = req.body;

  if (!computerId || !hours) {
    res.status(400);
    throw new Error('Računar i trajanje su obavezni.');
  }

  const computer = await Computer.findById(computerId);
  if (!computer) { res.status(404); throw new Error('Računar nije pronađen.'); }
  if (computer.status !== 'slobodan') { res.status(400); throw new Error('Računar trenutno nije slobodan.'); }

  const totalPrice = computer.pricePerHour * Number(hours);
  const amountInCents = Math.round(totalPrice);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountInCents,
    currency: 'eur',
    metadata: {
      computerId: String(computer._id),
      computerName: computer.name,
      hours: String(hours),
      userId: String(req.user._id),
    },
  });

  res.json({ clientSecret: paymentIntent.client_secret, totalPrice });
});

// @desc    Kreiranje rezervacije - zahteva potvrdu Stripe plaćanja
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const { computerId, date, time, hours, paymentIntentId } = req.body;

  if (!computerId || !date || !time || !hours) {
    res.status(400);
    throw new Error('Računar, datum, vreme i trajanje su obavezni.');
  }

  if (!paymentIntentId) {
    res.status(400);
    throw new Error('Plaćanje nije izvršeno - nedostaje potvrda uplate.');
  }

  const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
  if (paymentIntent.status !== 'succeeded') {
    res.status(400);
    throw new Error('Plaćanje nije potvrđeno od strane Stripe-a.');
  }

  const computer = await Computer.findById(computerId);
  if (!computer) { res.status(404); throw new Error('Računar nije pronađen.'); }
  if (computer.status !== 'slobodan') { res.status(400); throw new Error('Računar trenutno nije slobodan.'); }

  const totalPrice = computer.pricePerHour * Number(hours);

  const booking = await Booking.create({
    user: req.user._id, computer: computer._id, computerName: computer.name,
    computerType: computer.type, date, time, hours: Number(hours), totalPrice,
    isPaid: true, paymentIntentId, status: 'aktivna',
  });

  computer.status = 'zauzet';
  await computer.save();

  res.status(201).json(booking);
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(bookings);
});

const getBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  res.json(bookings);
});

const endBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) { res.status(404); throw new Error('Rezervacija nije pronađena.'); }

  if (booking.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(401);
    throw new Error('Nisi autorizovan za ovu rezervaciju.');
  }

  booking.status = 'završena';
  await booking.save();

  const computer = await Computer.findById(booking.computer);
  if (computer && computer.status === 'zauzet') {
    computer.status = 'slobodan';
    await computer.save();
  }

  res.json(booking);
});

const deleteBooking = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id);
  if (!booking) { res.status(404); throw new Error('Rezervacija nije pronađena.'); }
  await Booking.deleteOne({ _id: booking._id });
  res.json({ message: 'Rezervacija obrisana.' });
});

module.exports = {
  createPaymentIntent, createBooking, getMyBookings, getBookings, endBooking, deleteBooking,
};
