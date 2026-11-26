const https = require('https');

const urls = [
  { name: 'Denim Jacket (NEW)', url: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=500&q=80' },
  { name: 'Stainless Steel Cookware Set (NEW)', url: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&q=80' },
  { name: 'Ceramic Dinner Plates (NEW)', url: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=500&q=80' },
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
  console.log('Verifying new URLs...\n');
  for (const item of urls) {
    const result = await checkUrl(item.url);
    const status = result.status === 200 ? '✅ OK' : '❌ BROKEN (' + result.status + ')';
    console.log(status + ' - ' + item.name);
    console.log('   ' + item.url);
  }
}

checkAll();