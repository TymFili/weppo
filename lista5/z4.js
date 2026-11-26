const fs = require('node:fs/promises');

(async () => {
  const content = await fs.readFile('plik.txt', 'utf-8');
  console.log(content);
})();
