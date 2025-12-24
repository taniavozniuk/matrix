export type CellId = number;

export type Cell = {
  id: CellId;
  amount: number;
};

export type MatrixRow = Cell[];
export type Matrix = MatrixRow[];
