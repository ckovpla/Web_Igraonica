const dotenv = require('dotenv');
const colors = require('colors');
const connectDB = require('../config/db');

const users = require('./users');
const products = require('./products');
const computers = require('./computers');

const User = require('../models/userModel');
const Product = require('../models/productModel');
const Review = require('../models/reviewModel');
const Computer = require('../models/computerModel');
const Booking = require('../models/bookingModel');

dotenv.config();
connectDB();

const importData = async () => {
  try {
    await Booking.deleteMany();
    await Review.deleteMany();
    await Product.deleteMany();
    await Computer.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);
    const adminUser = createdUsers[0]._id;

    const sampleProducts = products.map((product) => ({ ...product, user: adminUser }));
    await Product.insertMany(sampleProducts);

    await Computer.insertMany(computers);

    await Review.insertMany([
      {
        user: createdUsers[1]._id,
        userName: 'Marko M.',
        type: 'igraonica',
        target: 'GameZone Novi Sad',
        rating: 5,
        comment: 'Odlično mesto, vrhunska oprema!',
      },
      {
        user: createdUsers[2]._id,
        userName: 'Ana A.',
        type: 'proizvod',
        target: 'Logitech G Pro X Superlight 2',
        rating: 4,
        comment: 'Sjajan miš, preporučujem.',
      },
    ]);

    console.log('Podaci uspešno uneti!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Booking.deleteMany();
    await Review.deleteMany();
    await Product.deleteMany();
    await Computer.deleteMany();
    await User.deleteMany();

    console.log('Podaci uspešno obrisani!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
