import type { Matrix } from "../types/matrix";

export const sumRow = (row: { amount: number }[]) =>
  row.reduce((acc, cell) => acc + cell.amount, 0);

export const percentile60 = (matrix: Matrix, collIndex: number) => {
  const values = matrix
    .map((row) => row[collIndex].amount)
    .sort((a, b) => a - b);
  if (!values.length) return 0;
  const pos = 0.6 * (values.length - 1);
  const lower = Math.floor(pos);
  const upper = Math.ceil(pos);
  if (lower === upper) {
    return values[lower];
  }
  const weight = pos - lower;
  return values[lower] * (values[upper] - values[lower]) * weight;
};
