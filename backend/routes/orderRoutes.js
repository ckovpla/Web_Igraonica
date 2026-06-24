const express = require('express');
const router = express.Router();
const {
  createPaymentIntent, createOrder, getMyOrders, getOrderById, getOrders, updateOrderToDelivered,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(protect, admin, getOrders).post(protect, createOrder);
router.route('/create-payment-intent').post(protect, createPaymentIntent);
router.route('/my').get(protect, getMyOrders);
router.route('/:id').get(protect, getOrderById);
router.route('/:id/deliver').put(protect, admin, updateOrderToDelivered);

module.exports = router;
