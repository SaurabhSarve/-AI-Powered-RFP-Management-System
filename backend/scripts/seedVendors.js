#!/usr/bin/env node
require('dotenv').config();
const path = require('path');

// Ensure we can require files from src/
const appRoot = path.join(__dirname, '..'); // backend/
const srcPath = path.join(appRoot, 'src');

// Add src to module paths so requires below work reliably
require('app-module-path').addPath(srcPath);

// Now require config and models from src/
const connectDB = require(path.join(srcPath, 'config', 'db'));
const Vendor = require(path.join(srcPath, 'models', 'Vendor'));

async function seed() {
  try {
    await connectDB();
    console.log('Connected to DB — seeding vendors...');

    const vendors = [
      { name: 'Acme Electronics', email: 'acme.procurement@example.com', contactPerson: 'Alice', phone: '+1-111-111-1111' },
      { name: 'Delta Supplies', email: 'sales@deltasup.com', contactPerson: 'Bob', phone: '+1-222-222-2222' },
      { name: 'Gamma Tech', email: 'sales@gammatech.com', contactPerson: 'Charlie', phone: '+1-333-333-3333' }
    ];

    // Clean and insert
    await Vendor.deleteMany({});
    const inserted = await Vendor.insertMany(vendors);
    console.log(`Seeded ${inserted.length} vendors.`);
    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
