import { workA } from './esm_a.mjs';

export function workB(n) {
  if (n > 0) {
    console.log(`b: ${n}`);
    workA(n - 1);
  }
}
