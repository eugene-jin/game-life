import { createEmptyGrid, Grid } from '../engine'
import { Pattern } from '../patterns/standard'

export function buildGridFromPattern(
  rows: number,
  cols: number,
  pattern: Pattern,
  offsetRow = 0,
  offsetCol = 0,
): Grid {
  const grid = createEmptyGrid(rows, cols)

  pattern.cells.forEach(([row, col]) => {
    const targetRow = row + offsetRow
    const targetCol = col + offsetCol

    if (
      targetRow >= 0 &&
      targetRow < rows &&
      targetCol >= 0 &&
      targetCol < cols
    ) {
      grid[targetRow][targetCol] = 1
    }
  })

  return grid
}
