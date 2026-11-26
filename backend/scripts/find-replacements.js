const https = require('https');

const candidates = {
  'Denim Jacket': [
    'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&q=80',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80',
    'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=500&q=80',
    'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80',
  ],
  'Stainless Steel Cookware Set': [
    'https://images.unsplash.com/photo-1584990353975-4d7a8e5f0e4d?w=500&q=80',
    'https://images.unsplash.com/photo-1556228578-0d85b5f0a757?w=500&q=80',
    'https://images.unsplash.com/photo-1584990353975-4d7a8e5f0e4d?w=500&q=80',
    'https://images.unsplash.com/photo-1603498484215-0855160d7e2b?w=500&q=80',
  ],
  'Ceramic Dinner Plates': [
    'https://images.unsplash.com/photo-1598518542544-2b8b4f5e254d?w=500&q=80',
    'https://images.unsplash.com/photo-1559339352-12d044800cd1?w=500&q=80',
    'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80',
    'https://images.unsplash.com/photo-1556906781-9a412984c3a0?w=500&q=80',
  ],
};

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
  console.log('Testing candidate URLs...\n');
  for (const [product, urls] of Object.entries(candidates)) {
    console.log('=== ' + product + ' ===');
    for (const url of urls) {
      const result = await checkUrl(url);
      const status = result.status === 200 ? '✅ OK' : '❌ ' + result.status;
      console.log(status + ' - ' + url);
    }
    console.log('');
  }
}

checkAll();