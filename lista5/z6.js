const fs = require('node:fs');
const readline = require('node:readline');

(async () => {
  const counts = new Map();
  const rl = readline.createInterface({
    input: fs.createReadStream('server.log'),
    crlfDelay: Infinity
  });
  for await (const line of rl) {
    if (!line.trim()) continue;
    const ip = line.split(' ')[1];
    counts.set(ip, (counts.get(ip) ?? 0) + 1);
  }
  const top3 = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  for (const [ip, count] of top3) {
    console.log(`${ip} ${count}`);
  }
})();
