const https = require('https');

const candidates = [
  'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=500&q=80',
  'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80',
  'https://images.unsplash.com/photo-1543738767-849e1c35c7d7?w=500&q=80',
  'https://images.unsplash.com/photo-1556228578-0d85b5f0a757?w=500&q=80',
  'https://images.unsplash.com/photo-1556228578-8c89e4e0c47d?w=500&q=80',
  'https://images.unsplash.com/photo-1584990353975-4d7a8e5f0e4d?w=500&q=80',
  'https://images.unsplash.com/photo-1597292775937-2a05e3e8d3d7?w=500&q=80',
  'https://images.unsplash.com/photo-1603498484215-0855160d7e2b?w=500&q=80',
  'https://images.unsplash.com/photo-1565553420644-8f4b4e8b9a8d?w=500&q=80',
  'https://images.unsplash.com/photo-1584990353975-4d7a8e5f0e4d?w=500&q=80',
  'https://images.unsplash.com/photo-1540761501311-8d61c7b303e8?w=500&q=80',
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
  console.log('Testing candidate URLs...\n');
  for (const url of candidates) {
    const result = await checkUrl(url);
    const status = result.status === 200 ? '✅ OK' : '❌ ' + result.status;
    console.log(status + ' - ' + url);
  }
}

checkAll();