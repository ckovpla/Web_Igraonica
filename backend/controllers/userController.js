const asyncHandler = require('../middleware/asyncHandler');
const User = require('../models/userModel');
const generateToken = require('../utils/generateToken');

// @desc    Prijava korisnika
// @route   POST /api/users/auth
// @access  Public
const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const token = generateToken(res, user._id);
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token,
    });
  } else {
    res.status(401);
    throw new Error('Pogrešan email ili lozinka.');
  }
});

// @desc    Registracija
// @route   POST /api/users
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error('Korisnik sa tim emailom već postoji.');
  }

  const user = await User.create({ name, email, password });

  if (user) {
    const token = generateToken(res, user._id);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
      token,
    });
  } else {
    res.status(400);
    throw new Error('Nevalidni podaci korisnika.');
  }
});

// @desc    Odjava
// @route   POST /api/users/logout
// @access  Public
const logoutUser = (req, res) => {
  res.cookie('jwt', '', { httpOnly: true, expires: new Date(0) });
  res.status(200).json({ message: 'Odjavljen.' });
};

// @desc    Profil prijavljenog korisnika
// @route   GET /api/users/profile
// @access  Private
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    res.json({ _id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin });
  } else {
    res.status(404);
    throw new Error('Korisnik nije pronađen.');
  }
});

// @desc    Izmena profila
// @route   PUT /api/users/profile
// @access  Private
const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    if (req.body.password) user.password = req.body.password;

    const updatedUser = await user.save();
    const token = generateToken(res, updatedUser._id);

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
      token,
    });
  } else {
    res.status(404);
    throw new Error('Korisnik nije pronađen.');
  }
});

// @desc    Brisanje sopstvenog naloga
// @route   DELETE /api/users/profile
// @access  Private
const deleteUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    if (user.isAdmin) {
      res.status(400);
      throw new Error('Ne možeš obrisati admin nalog.');
    }
    await User.deleteOne({ _id: user._id });
    res.json({ message: 'Nalog obrisan.' });
  } else {
    res.status(404);
    throw new Error('Korisnik nije pronađen.');
  }
});

// ===================== ADMIN =====================

const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password');
  res.json(users);
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (user) res.json(user);
  else { res.status(404); throw new Error('Korisnik nije pronađen.'); }
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.isAdmin = req.body.isAdmin !== undefined ? Boolean(req.body.isAdmin) : user.isAdmin;
    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id, name: updatedUser.name,
      email: updatedUser.email, isAdmin: updatedUser.isAdmin,
    });
  } else { res.status(404); throw new Error('Korisnik nije pronađen.'); }
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    if (user.isAdmin) { res.status(400); throw new Error('Ne možeš obrisati administratora.'); }
    await User.deleteOne({ _id: user._id });
    res.json({ message: 'Korisnik obrisan.' });
  } else { res.status(404); throw new Error('Korisnik nije pronađen.'); }
});

module.exports = {
  authUser, registerUser, logoutUser, getUserProfile, updateUserProfile,
  deleteUserProfile, getUsers, getUserById, updateUser, deleteUser,
};
