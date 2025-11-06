const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/user');

const seedUsers = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('📡 Connected to MongoDB');

  const users = [
    {
      name: 'Admin User',
      email: 'admin@phishguard.ng',
      role: 'Admin',
      status: 'Active',
      password: await bcrypt.hash('admin123', 10),
    },
    {
      name: 'Analyst One',
      email: 'analyst@phishguard.ng',
      role: 'Analyst',
      status: 'Active',
      password: await bcrypt.hash('analyst123', 10),
    },
    {
      name: 'Viewer Guy',
      email: 'viewer@phishguard.ng',
      role: 'Viewer',
      status: 'Active',
      password: await bcrypt.hash('viewer123', 10),
    },
  ];

  try {
    await User.deleteMany(); // Optional: Clear old users
    await User.insertMany(users);
    console.log('✅ Users seeded!');
  } catch (err) {
    console.error('❌ Seeding error:', err);
  } finally {
    mongoose.connection.close();
  }
};

seedUsers();
