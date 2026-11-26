const https = require('node:https');
function promisedGet(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}
(async () => {
  const html = await promisedGet('https://example.com');
  console.log(html);
})();
