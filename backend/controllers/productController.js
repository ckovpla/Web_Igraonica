const asyncHandler = require('../middleware/asyncHandler');
const Product = require('../models/productModel');

const getProducts = asyncHandler(async (req, res) => {
  const keyword = req.query.keyword ? { name: { $regex: req.query.keyword, $options: 'i' } } : {};
  const category = req.query.category && req.query.category !== 'Sve' ? { category: req.query.category } : {};

  let query = Product.find({ ...keyword, ...category });

  if (req.query.sort === 'price_asc') query = query.sort({ price: 1 });
  else if (req.query.sort === 'price_desc') query = query.sort({ price: -1 });
  else query = query.sort({ createdAt: -1 });

  const products = await query;
  res.json(products);
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) res.json(product);
  else { res.status(404); throw new Error('Proizvod nije pronađen.'); }
});

const createProduct = asyncHandler(async (req, res) => {
  const { name, price, image, category, countInStock, description } = req.body;
  const product = new Product({
    name: name || 'Nova oprema', price: price || 0, user: req.user._id,
    image: image || '/images/sample.jpg', category: category || 'Miševi',
    countInStock: countInStock || 0, numReviews: 0, description: description || 'Opis opreme',
  });
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
});

const updateProduct = asyncHandler(async (req, res) => {
  const { name, price, description, image, category, countInStock } = req.body;
  const product = await Product.findById(req.params.id);
  if (product) {
    product.name = name ?? product.name;
    product.price = price ?? product.price;
    product.description = description ?? product.description;
    product.image = image ?? product.image;
    product.category = category ?? product.category;
    product.countInStock = countInStock ?? product.countInStock;
    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else { res.status(404); throw new Error('Proizvod nije pronađen.'); }
});

const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await Product.deleteOne({ _id: product._id });
    res.json({ message: 'Proizvod obrisan.' });
  } else { res.status(404); throw new Error('Proizvod nije pronađen.'); }
});

const createProductReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    const alreadyReviewed = product.reviews.find((r) => r.user.toString() === req.user._id.toString());
    if (alreadyReviewed) { res.status(400); throw new Error('Već si ostavio recenziju za ovaj proizvod.'); }

    product.reviews.push({ name: req.user.name, rating: Number(rating), comment, user: req.user._id });
    product.numReviews = product.reviews.length;
    product.rating = product.reviews.reduce((acc, item) => item.rating + acc, 0) / product.reviews.length;

    await product.save();
    res.status(201).json({ message: 'Recenzija dodata.' });
  } else { res.status(404); throw new Error('Proizvod nije pronađen.'); }
});

module.exports = { getProducts, getProductById, createProduct, updateProduct, deleteProduct, createProductReview };
