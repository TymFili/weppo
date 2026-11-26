const fs = require('fs');
const util = require('util');
const fsPromises = require('fs').promises;

const filePath = 'przyklad.txt';

// 1. callback (error-first)
fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('Callback — blad:', err.message);
    return;
  }
  console.log('Callback — wynik:', data);
});

// 2a. funkcja zwraca Promise
function readFilePromise(path, options) {
  return new Promise((resolve, reject) => {
    fs.readFile(path, options, (err, data) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(data);
    });
  });
}

// 2b. util.promisify
const readFilePromisified = util.promisify(fs.readFile);

// 3a. .then / .catch
readFilePromisified(filePath, 'utf8')
  .then((data) => {
    console.log('.then() — wynik:', data);
  })
  .catch((err) => {
    console.error('.catch() — blad:', err.message);
  });

// 3b. async / await z fs.promises
async function runAsyncAwait() {
  try {
    const manualData = await readFilePromise(filePath, 'utf8');
    const promisesData = await fsPromises.readFile(filePath, 'utf8');
    console.log('async/await (reczna) — wynik:', manualData);
    console.log('async/await (fs.promises) — wynik:', promisesData);
  } catch (err) {
    console.error('async/await — blad:', err.message);
  }
}

runAsyncAwait();
