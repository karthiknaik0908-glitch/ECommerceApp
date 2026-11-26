const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('../models/Product');

async function checkImages() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const products = await Product.find({}).select('name images');

    console.log('\n=== All Products and Images ===');
    products.forEach((p, i) => {
      console.log('\n' + (i+1) + '. ' + p.name);
      p.images.forEach((img, idx) => {
        console.log('   [' + idx + '] ' + img);
      });
    });

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error:', err.message);
  }
}

checkImages();