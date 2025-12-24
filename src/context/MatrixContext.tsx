import type React from "react";
import type { Matrix } from "../types/matrix";
import { createContext } from "react";

export type MatrixContextType = {
  matrix: Matrix;
  setMatrix: React.Dispatch<React.SetStateAction<Matrix>>;
};

export const MatrixContext = createContext<MatrixContextType | null>(null);
