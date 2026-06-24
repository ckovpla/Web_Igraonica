const asyncHandler = require('../middleware/asyncHandler');
const Computer = require('../models/computerModel');

const getComputers = asyncHandler(async (req, res) => {
  const computers = await Computer.find({}).sort({ name: 1 });
  res.json(computers);
});

const getComputerById = asyncHandler(async (req, res) => {
  const computer = await Computer.findById(req.params.id);
  if (computer) res.json(computer);
  else { res.status(404); throw new Error('Računar nije pronađen.'); }
});

const createComputer = asyncHandler(async (req, res) => {
  const { name, type, specs, pricePerHour, status } = req.body;
  const computer = new Computer({
    name, type: type || 'Standard', specs: specs || '',
    pricePerHour: pricePerHour || (type === 'Premium' ? 600 : 350),
    status: status || 'slobodan',
  });
  const createdComputer = await computer.save();
  res.status(201).json(createdComputer);
});

const updateComputer = asyncHandler(async (req, res) => {
  const { name, type, specs, pricePerHour, status } = req.body;
  const computer = await Computer.findById(req.params.id);
  if (computer) {
    computer.name = name ?? computer.name;
    computer.type = type ?? computer.type;
    computer.specs = specs ?? computer.specs;
    computer.pricePerHour = pricePerHour ?? computer.pricePerHour;
    computer.status = status ?? computer.status;
    const updatedComputer = await computer.save();
    res.json(updatedComputer);
  } else { res.status(404); throw new Error('Računar nije pronađen.'); }
});

const deleteComputer = asyncHandler(async (req, res) => {
  const computer = await Computer.findById(req.params.id);
  if (computer) {
    await Computer.deleteOne({ _id: computer._id });
    res.json({ message: 'Računar obrisan.' });
  } else { res.status(404); throw new Error('Računar nije pronađen.'); }
});

module.exports = { getComputers, getComputerById, createComputer, updateComputer, deleteComputer };
