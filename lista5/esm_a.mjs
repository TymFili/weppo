import { workB } from './esm_b.mjs';

export function workA(n) {
  if (n > 0) {
    console.log(`a: ${n}`);
    workB(n - 1);
  }
}
