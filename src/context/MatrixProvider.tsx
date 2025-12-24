import React, { useState } from "react";
import { MatrixContext } from "./MatrixContext";
import type { Matrix } from "../types/matrix";
import { generateMatrix } from "../utils/generate";


export const MatrixProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [matrix, setMatrix] = useState<Matrix>(() => generateMatrix(3, 3));

  return (
    <MatrixContext.Provider value={{ matrix, setMatrix }}>
      {children}
    </MatrixContext.Provider>
  );
};
