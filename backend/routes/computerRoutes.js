const express = require('express');
const router = express.Router();
const {
  getComputers, getComputerById, createComputer, updateComputer, deleteComputer,
} = require('../controllers/computerController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').get(getComputers).post(protect, admin, createComputer);
router.route('/:id').get(getComputerById).put(protect, admin, updateComputer).delete(protect, admin, deleteComputer);

module.exports = router;
