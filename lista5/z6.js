const fs = require('fs');
const readline = require('readline');

async function getTopClients(filePath, topN = 3) {
  const counts = new Map();

  // strumien + readline czyta duży plik wczytywania calosci do RAM
  const fileStream = fs.createReadStream(filePath, { encoding: 'utf8' });
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;

    // Format: CZAS IP METODA ZASOB STATUS
    const parts = trimmed.split(/\s+/);
    if (parts.length < 5) continue;

    const ip = parts[1];
    counts.set(ip, (counts.get(ip) || 0) + 1);
  }

  // sortowanie po liczbie zadan
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, topN);
}

async function main() {
  const logFile = process.argv[2] || 'access.log';
  const topClients = await getTopClients(logFile, 3);

  for (const [ip, count] of topClients) {
    console.log(`${ip} ${count}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
