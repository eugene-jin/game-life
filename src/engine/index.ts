export type Cell = 0 | 1
export type Grid = Cell[][]

export function createEmptyGrid(rows: number, cols: number, fill: Cell = 0): Grid {
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => fill))
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map((row) => [...row])
}

export function countLiveCells(grid: Grid): number {
  return grid.reduce((total, row) => total + row.filter((cell) => cell === 1).length, 0)
}

export function countLiveNeighbors(grid: Grid, row: number, col: number): number {
  const rows = grid.length
  const cols = rows > 0 ? grid[0].length : 0

  let count = 0

  for (let y = row - 1; y <= row + 1; y++) {
    for (let x = col - 1; x <= col + 1; x++) {
      if (y === row && x === col) continue
      if (y < 0 || y >= rows || x < 0 || x >= cols) continue
      count += grid[y][x]
    }
  }

  return count
}

export function nextGeneration(grid: Grid): Grid {
  const rows = grid.length
  const cols = rows > 0 ? grid[0].length : 0
  const next = createEmptyGrid(rows, cols)

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const liveNeighbors = countLiveNeighbors(grid, row, col)
      const current = grid[row][col]

      if (current === 1) {
        next[row][col] = liveNeighbors === 2 || liveNeighbors === 3 ? 1 : 0
      } else {
        next[row][col] = liveNeighbors === 3 ? 1 : 0
      }
    }
  }

  return next
}
