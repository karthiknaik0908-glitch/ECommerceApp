const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('../models/Product');

async function updateImages() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    const updates = [
      {
        name: 'Denim Jacket',
        newImage: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&q=80',
      },
      {
        name: 'Stainless Steel Cookware Set',
        newImage: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&q=80',
      },
      {
        name: 'Ceramic Dinner Plates',
        newImage: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80',
      },
    ];

    for (const update of updates) {
      const product = await Product.findOneAndUpdate(
        { name: update.name },
        { $set: { images: [update.newImage] } },
        { new: true }
      );
      
      if (product) {
        console.log('✅ Updated: ' + product.name);
        console.log('   New image: ' + product.images[0]);
      } else {
        console.log('❌ Not found: ' + update.name);
      }
    }

    // Verify all products
    console.log('\n=== Verification ===');
    const allProducts = await Product.find({}).select('name images');
    allProducts.forEach((p, i) => {
      console.log((i+1) + '. ' + p.name + ' -> ' + p.images[0]);
    });

    await mongoose.disconnect();
    console.log('\nDone!');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

updateImages();