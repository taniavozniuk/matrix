import { useState } from "react";

import { sumRow, percentile60 } from "../utils/calc";
import { useMatrix } from "../context/useMtrix";
import { generateMatrix } from "../utils/generate";


const MatrixTable = () => {
  const { matrix, setMatrix } = useMatrix();
  const [hoveredCell, setHoveredCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [hoveredSumRow, setHoveredSumRow] = useState<number | null>(null);
  const X = 5;
  if (!matrix.length) return <div>Матриця порожня</div>;

  const numCols = matrix[0].length;

  const handleCellClick = (rowIndex: number, colIndex: number) => {
    const newMatrix = matrix.map((row, rIdx) =>
      row.map((cell, cIdx) =>
        rIdx === rowIndex && cIdx === colIndex
          ? { ...cell, amount: cell.amount + 1 }
          : cell
      )
    );
    setMatrix(newMatrix);
  };

  const getNearestCells = (rowIndex: number, colIndex: number) => {
    const target = matrix[rowIndex][colIndex].amount;
    const allCells = matrix.flatMap((row, rIdx) =>
      row.map((cell, cIdx) => ({ ...cell, row: rIdx, col: cIdx }))
    );
    allCells.sort(
      (a, b) => Math.abs(a.amount - target) - Math.abs(b.amount - target)
    );
    return allCells.slice(0, X).map((c) => `${c.row}-${c.col}`);
  };

  const nearestCells = hoveredCell
    ? getNearestCells(hoveredCell.row, hoveredCell.col)
    : [];

  const addRow = () => {
    const newRow = generateMatrix(1, numCols)[0];
    setMatrix([...matrix, newRow]);
  };

  const removeRow = (rowIndex: number) => {
    const newMatrix = matrix.filter((_, idx) => idx !== rowIndex);
    setMatrix(newMatrix);
  };

  return (
    <>
      <button onClick={addRow} style={{ marginBottom: 8 }}>
        Add Row
      </button>
      <table border={1} cellPadding={8}>
        <tbody>
          {matrix.map((row, rowIndex) => {
            const rowSum = sumRow(row);
            const maxAmount = Math.max(...row.map((c) => c.amount));
            const isHoveredRow = hoveredSumRow === rowIndex;

            return (
              <tr key={rowIndex}>
                {row.map((cell, colIndex) => {
                  const isNearest = nearestCells.includes(
                    `${rowIndex}-${colIndex}`
                  );
                  const displayValue = isHoveredRow
                    ? ((cell.amount / rowSum) * 100).toFixed(0) + "%"
                    : cell.amount;

                  const backgroundColor = isHoveredRow
                    ? `rgba(135, 206, 250, ${(cell.amount / maxAmount) * 0.5})`
                    : isNearest
                    ? "yellow"
                    : "transparent";

                  return (
                    <td
                      key={cell.id}
                      style={{
                        cursor: "pointer",
                        userSelect: "none",
                        backgroundColor,
                      }}
                      onClick={() => handleCellClick(rowIndex, colIndex)}
                      onMouseEnter={() =>
                        setHoveredCell({ row: rowIndex, col: colIndex })
                      }
                      onMouseLeave={() => setHoveredCell(null)}
                    >
                      {displayValue}
                    </td>
                  );
                })}
                <td
                  style={{
                    cursor: "pointer",
                    backgroundColor:
                      hoveredSumRow === rowIndex ? "#eee" : "transparent",
                  }}
                  onMouseEnter={() => setHoveredSumRow(rowIndex)}
                  onMouseLeave={() => setHoveredSumRow(null)}
                >
                  {rowSum}
                </td>
                <td>
                  <button onClick={() => removeRow(rowIndex)}>Remove</button>
                </td>
              </tr>
            );
          })}

          <tr>
            {Array.from({ length: numCols }).map((_, colIndex) => (
              <td key={colIndex}>
                {percentile60(matrix, colIndex).toFixed(1)}
              </td>
            ))}
            <td>—</td>
            <td>—</td>
          </tr>
        </tbody>
      </table>
    </>
  );
};

export default MatrixTable;
