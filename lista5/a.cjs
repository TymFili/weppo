module.exports = { workA };
const b = require('./b.cjs');

function workA(n) {
  if (n > 0) {
    console.log(`a: ${n}`);
    b.workB(n - 1);
  }
}
