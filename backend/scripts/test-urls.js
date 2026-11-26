const https = require('https');

const urls = [
  { name: 'Wireless Bluetooth Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
  { name: 'Smartphone 128GB', url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80' },
  { name: 'Cotton T-Shirt', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&q=80' },
  { name: 'Denim Jacket', url: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=500&q=80' },
  { name: 'Stainless Steel Cookware Set', url: 'https://images.unsplash.com/photo-1556228578-0d85b5f0a757?w=500&q=80' },
  { name: 'Ceramic Dinner Plates', url: 'https://images.unsplash.com/photo-1559339352-12d044800cd1?w=500&q=80' },
  { name: 'Programming Fundamentals', url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80' },
  { name: 'Leather Wrist Watch', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { name: 'Smart Watch', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' },
  { name: 'Canvas Backpack', url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&q=80' },
];

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = https.get(url, (res) => {
      resolve({ url, status: res.statusCode });
    });
    req.on('error', (err) => {
      resolve({ url, status: 'ERROR', error: err.message });
    });
    req.setTimeout(10000, () => {
      req.destroy();
      resolve({ url, status: 'TIMEOUT' });
    });
  });
}

async function checkAll() {
  console.log('Checking image URLs...\n');
  for (const item of urls) {
    const result = await checkUrl(item.url);
    const status = result.status === 200 ? '✅ OK' : '❌ BROKEN (' + result.status + ')';
    console.log(status + ' - ' + item.name);
    console.log('   ' + item.url);
  }
}

checkAll();