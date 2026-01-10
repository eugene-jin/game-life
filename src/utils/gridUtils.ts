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

export function createRandomGrid(
  rows: number,
  cols: number,
  minDensity = 0.2,
  maxDensity = 0.35,
): Grid {
  const grid = createEmptyGrid(rows, cols)
  const min = Math.max(0, Math.min(minDensity, maxDensity))
  const max = Math.min(1, Math.max(minDensity, maxDensity))
  const density = Math.random() * (max - min) + min

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      grid[row][col] = Math.random() < density ? 1 : 0
    }
  }

  return grid
}
