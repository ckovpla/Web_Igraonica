const Stripe = require('stripe');

// Stripe klijent - koristi STRIPE_SECRET_KEY iz .env (test mod: sk_test_...)
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

module.exports = stripe;
