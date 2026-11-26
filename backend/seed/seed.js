const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();


const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');


const categoriesData = [
  { name: 'Electronics', description: 'Latest gadgets, devices, and accessories', image: '' },
  { name: 'Fashion', description: 'Clothing, shoes, and accessories for all', image: '' },
  { name: 'Home & Kitchen', description: 'Furniture, kitchenware, and home essentials', image: '' },
  { name: 'Books', description: 'Fiction, non-fiction, and educational books', image: '' },
  { name: 'Accessories', description: 'Watches, bags, jewelry, and more', image: '' },
];

const productsData = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life and comfortable over-ear design.',
    category: 'Electronics',
    brand: 'AudioPro',
    price: 14999,
    discountPrice: 11999,
    images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'],
    stock: 45,
    SKU: 'AP-WBH-001',
    specifications: { Connectivity: 'Bluetooth 5.3', 'Battery Life': '30 hours', 'Noise Cancellation': 'Active', Weight: '250g' },
    rating: 4.5,
    numReviews: 128,
  },
  {
    name: 'Smartphone 128GB',
    description: 'Latest smartphone with OLED display, 5G connectivity, and professional triple-camera system.',
    category: 'Electronics',
    brand: 'TechNova',
    price: 54999,
    discountPrice: 49999,
    images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80'],
    stock: 30,
    SKU: 'TN-SP-002',
    specifications: { Display: '6.1 inch OLED', Storage: '128GB', Connectivity: '5G', Camera: '48MP + 12MP + 12MP' },
    rating: 4.7,
    numReviews: 203,
  },
  {
    name: 'Cotton T-Shirt',
    description: '100% organic cotton t-shirt, soft and comfortable for everyday wear.',
    category: 'Fashion',
    brand: 'PureWear',
    price: 1299,
    discountPrice: 999,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80'],
    stock: 100,
    SKU: 'PW-TS-003',
    specifications: { Material: '100% Cotton', Fit: 'Regular', Sleeve: 'Short', 'Care': 'Machine washable' },
    rating: 4.3,
    numReviews: 89,
  },
  {
    name: 'Denim Jacket',
    description: 'Classic denim jacket with vintage wash and durable stitching.',
    category: 'Fashion',
    brand: 'DenimCo',
    price: 4499,
    discountPrice: 3499,
    images: ['https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&q=80'],
    stock: 60,
    SKU: 'DC-DJ-004',
    specifications: { Material: 'Denim', Fit: 'Classic', Closure: 'Button front', Pockets: '4' },
    rating: 4.4,
    numReviews: 67,
  },
  {
    name: 'Stainless Steel Cookware Set',
    description: '10-piece stainless steel cookware set with non-stick coating and heat-resistant handles.',
    category: 'Home & Kitchen',
    brand: 'ChefMaster',
    price: 18999,
    discountPrice: 15999,
    images: ['https://images.unsplash.com/photo-1556228578-0d85b5f0a757?w=500&q=80'],
    stock: 25,
    SKU: 'CM-CS-005',
    specifications: { Pieces: '10', Material: 'Stainless Steel', Coating: 'Non-stick', 'Oven Safe': 'Yes' },
    rating: 4.6,
    numReviews: 45,
  },
  {
    name: 'Ceramic Dinner Plates',
    description: 'Set of 6 ceramic dinner plates, microwave and dishwasher safe.',
    category: 'Home & Kitchen',
    brand: 'HomeEssentials',
    price: 2499,
    discountPrice: 1999,
    images: ['https://images.unsplash.com/photo-1559339352-12d044800cd1?w=500&q=80'],
    stock: 80,
    SKU: 'HE-DP-006',
    specifications: { Pieces: '6', Material: 'Ceramic', 'Microwave Safe': 'Yes', 'Dishwasher Safe': 'Yes' },
    rating: 4.2,
    numReviews: 112,
  },
  {
    name: 'Programming Fundamentals',
    description: 'Comprehensive guide to programming fundamentals for beginners and intermediate learners.',
    category: 'Books',
    brand: 'TechPress',
    price: 899,
    discountPrice: 749,
    images: ['https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80'],
    stock: 200,
    SKU: 'TP-BK-007',
    specifications: { Pages: '450', Language: 'English', Format: 'Paperback', Publisher: 'TechPress' },
    rating: 4.1,
    numReviews: 34,
  },
  {
    name: 'Leather Wrist Watch',
    description: 'Elegant leather strap wrist watch with analog display and water resistance.',
    category: 'Accessories',
    brand: 'TimeCraft',
    price: 3499,
    discountPrice: 2799,
    images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'],
    stock: 55,
    SKU: 'TC-WW-008',
    specifications: { Strap: 'Genuine Leather', Display: 'Analog', 'Water Resistance': '3ATM', Diameter: '42mm' },
    rating: 4.4,
    numReviews: 76,
  },
  {
    name: 'Smart Watch',
    description: 'Fitness tracking smart watch with heart rate monitor and GPS.',
    category: 'Electronics',
    brand: 'FitTrack',
    price: 7999,
    discountPrice: 6499,
    images: ['https://images.unsplash.com/photo-1546868871-7041f2a55712?w=500&q=80'],
    stock: 40,
    SKU: 'FT-SW-009',
    specifications: { Display: '1.4 inch AMOLED', Sensors: 'Heart rate, GPS', 'Battery Life': '7 days', 'Water Resistance': '5ATM' },
    rating: 4.5,
    numReviews: 156,
  },
  {
    name: 'Canvas Backpack',
    description: 'Durable canvas backpack with laptop compartment and multiple pockets.',
    category: 'Accessories',
    brand: 'TravelGear',
    price: 2799,
    discountPrice: 2199,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80'],
    stock: 70,
    SKU: 'TG-CB-010',
    specifications: { Material: 'Canvas', Capacity: '20L', 'Laptop Compartment': '15 inch', Pockets: '6' },
    rating: 4.3,
    numReviews: 91,
  },
];

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || '');
    console.log('MongoDB connected for seeding');

    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});

    const createdCategories = await Category.insertMany(categoriesData);
    console.log(`Created ${createdCategories.length} categories`);

    const categoryMap = {};
    createdCategories.forEach((c) => {
      categoryMap[c.name] = c._id;
    });

    const productsWithCategory = productsData.map((p) => ({
      ...p,
      category: categoryMap[p.category],
    }));

    const createdProducts = await Product.insertMany(productsWithCategory);
    console.log(`Created ${createdProducts.length} products`);

    const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@12345';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    const admin = await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });
    console.log(`Created admin user: ${admin.email}`);

    console.log('Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err.message);
    process.exit(1);
  }
};

seed();
