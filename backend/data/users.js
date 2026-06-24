const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'Admin',
    email: 'admin@gamezone.rs',
    password: bcrypt.hashSync('admin123', 10),
    isAdmin: true,
  },
  {
    name: 'Marko Marković',
    email: 'marko@gmail.com',
    password: bcrypt.hashSync('marko123', 10),
    isAdmin: false,
  },
  {
    name: 'Ana Anić',
    email: 'ana@gmail.com',
    password: bcrypt.hashSync('ana123', 10),
    isAdmin: false,
  },
];

module.exports = users;
