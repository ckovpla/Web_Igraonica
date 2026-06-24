const asyncHandler = require('../middleware/asyncHandler');
const Order = require('../models/orderModel');
const Product = require('../models/productModel');
const stripe = require('../config/stripe');

// @desc    Kreiranje Stripe Payment Intent-a za narudžbinu - backend ponovo
//          računa cenu iz baze proizvoda da korisnik ne može da prevari iznos.
// @route   POST /api/orders/create-payment-intent
// @access  Private
const createPaymentIntent = asyncHandler(async (req, res) => {
  const { orderItems } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('Korpa je prazna.');
  }

  let itemsPrice = 0;
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Proizvod ${item.name} nije pronađen.`);
    }
    itemsPrice += product.price * item.qty;
  }

  const shippingPrice = itemsPrice > 50000 ? 0 : 500;
  const taxPrice = Math.round(itemsPrice * 0.2 * 100) / 100;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const amountInCents = Math.round(totalPrice);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountInCents,
    currency: 'eur',
    metadata: { userId: String(req.user._id) },
  });

  res.json({
    clientSecret: paymentIntent.client_secret,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  });
});

// @desc    Kreiranje narudžbine - zahteva potvrdu Stripe plaćanja
// @route   POST /api/orders
// @access  Private
const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentIntentId } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('Korpa je prazna.');
  }

  if (!shippingAddress?.address || !shippingAddress?.city || !shippingAddress?.postalCode || !shippingAddress?.country) {
    res.status(400);
    throw new Error('Adresa dostave je obavezna.');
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

  let itemsPrice = 0;
  const verifiedItems = [];
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Proizvod ${item.name} nije pronađen.`);
    }
    itemsPrice += product.price * item.qty;
    verifiedItems.push({
      name: product.name,
      qty: item.qty,
      image: product.image,
      price: product.price,
      product: product._id,
    });

    // Smanji stanje na zalihama
    product.countInStock = Math.max(0, product.countInStock - item.qty);
    await product.save();
  }

  const shippingPrice = itemsPrice > 50000 ? 0 : 500;
  const taxPrice = Math.round(itemsPrice * 0.2 * 100) / 100;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const order = await Order.create({
    user: req.user._id,
    orderItems: verifiedItems,
    shippingAddress,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
    isPaid: true,
    paidAt: new Date(),
    paymentIntentId,
  });

  res.status(201).json(order);
});

// @desc    Moje narudžbine
// @route   GET /api/orders/my
// @access  Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Pregled jedne narudžbine
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Narudžbina nije pronađena.');
  }

  if (order.user._id.toString() !== req.user._id.toString() && !req.user.isAdmin) {
    res.status(401);
    throw new Error('Nisi autorizovan da vidiš ovu narudžbinu.');
  }

  res.json(order);
});

// @desc    Sve narudžbine (admin)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  res.json(orders);
});

// @desc    Oznaci kao isporučeno (admin)
// @route   PUT /api/orders/:id/deliver
// @access  Private/Admin
const updateOrderToDelivered = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Narudžbina nije pronađena.');
  }

  order.isDelivered = true;
  order.deliveredAt = new Date();

  const updatedOrder = await order.save();
  res.json(updatedOrder);
});

module.exports = {
  createPaymentIntent, createOrder, getMyOrders, getOrderById, getOrders, updateOrderToDelivered,
};
