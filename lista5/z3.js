const readline = require('node:readline/promises');
(async () => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const target = Math.floor(Math.random() * 101);
  while (true) {
    const guess = Number(await rl.question('Podaj liczbe: '));
    if (guess === target) {
      console.log('to jest wlasnie ta liczba');
      break;
    }
    console.log(guess < target ? 'moja liczba jest wieksza' : 'moja liczba jest mniejsza');
  }
  rl.close();
})();
