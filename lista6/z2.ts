type StepFn<T, R> = (rec: (arg: T) => R, arg: T) => R;

const fibStep: StepFn<number, number> = (rec, n) =>
  n <= 1 ? n : rec(n - 1) + rec(n - 2);

const memoize = <T extends PropertyKey, R>(fn: StepFn<T, R>): ((arg: T) => R) => {
  const cache: Partial<Record<T, R>> = {};

  const memoized = (arg: T): R => {
    const cached = cache[arg];
    if (cached !== undefined) {
      return cached;
    }
    const value = fn(memoized, arg);
    cache[arg] = value;
    return value;
  };

  return memoized;
};

// Zwykła rekurencja (bez memoizacji)
const fibRec = (n: number): number =>
  n <= 1 ? n : fibRec(n - 1) + fibRec(n - 2);

// Rekurencja z memoizacją
const fib = memoize(fibStep);

console.log("fibRec(40):", fibRec(40));
console.log("fib(40):", fib(40));
