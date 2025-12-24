import { useState } from "react";
import { useMatrix } from "../context/useMtrix";
import { generateMatrix } from "../utils/generate";

export const MatrixControl = () => {
  const [M, setM] = useState(5);
  const [N, setN] = useState(5);
  const [X, setX] = useState(5);
  const { setMatrix } = useMatrix();

  const hendleGenerate = () => {
    const m = Math.min(Math.max(M, 0), 100);
    const n = Math.min(Math.max(N, 0), 100);
    const xMax = m * n;
    const x = Math.min(Math.max(X, 1), xMax);

    setM(m);
    setN(n);
    setX(x);
    setMatrix(generateMatrix(m, n));
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <label>
        Rows M:
        <input
          type="number"
          value={M}
          onChange={(e) => setM(Number(e.target.value))}
          min={0}
          max={100}
        />
      </label>
      <label style={{ marginLeft: 10 }}>
        Columns N:
        <input
          type="number"
          value={N}
          onChange={(e) => setN(Number(e.target.value))}
          min={0}
          max={100}
        />
      </label>
      <label style={{ marginLeft: 10 }}>
        Rows M:
        <input
          type="number"
          value={M}
          onChange={(e) => setM(Number(e.target.value))}
          min={0}
          max={100}
        />
      </label>
      <button style={{ marginLeft: 10 }} onClick={hendleGenerate}>
        Generate Matrix
      </button>
    </div>
  );
};
