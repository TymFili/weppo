module.exports = { workB };
const a = require('./a.cjs');

function workB(n) {
  if (n > 0) {
    console.log(`b: ${n}`);
    a.workA(n - 1);
  }
}
