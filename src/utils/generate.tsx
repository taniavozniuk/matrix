import type { Matrix } from "../types/matrix";

let globalI = 1;

const randomValue = () => {
  return Math.floor(100 + Math.random() * 900);
};

export function generateMatrix(m: number, n: number): Matrix {
  return Array.from({ length: m }, () =>
    Array.from({ length: n }, () => ({
      id: globalI++,
      amount: randomValue(),
    }))
  );
}
