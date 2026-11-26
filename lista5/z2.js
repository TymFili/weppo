const readline = require('node:readline/promises');

(async () => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const name = await rl.question('Podaj imię: ');
  console.log(`Witaj ${name}`);
  rl.close();
})();
