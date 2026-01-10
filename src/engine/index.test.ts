import { describe, expect, it } from 'vitest'
import {
  cloneGrid,
  countLiveNeighbors,
  createEmptyGrid,
  nextGeneration,
  Grid,
} from './index'

const seedGrid = (rows: number, cols: number, cells: Array<[number, number]>): Grid => {
  const grid = createEmptyGrid(rows, cols)

  cells.forEach(([row, col]) => {
    if (row >= 0 && row < rows && col >= 0 && col < cols) {
      grid[row][col] = 1
    }
  })

  return grid
}

describe('engine', () => {
  it('keeps a stable block still', () => {
    const grid = seedGrid(4, 4, [
      [1, 1],
      [1, 2],
      [2, 1],
      [2, 2],
    ])

    const next = nextGeneration(grid)

    expect(next).toEqual(grid)
  })

  it('oscillates a blinker every step', () => {
    const vertical = seedGrid(5, 5, [
      [2, 1],
      [2, 2],
      [2, 3],
    ])

    const first = nextGeneration(vertical)
    const second = nextGeneration(first)

    expect(first[2][2]).toBe(1)
    expect(first[1][2]).toBe(1)
    expect(first[3][2]).toBe(1)
    expect(second).toEqual(vertical)
  })

  it('moves a glider down-right after 4 steps', () => {
    const gliderCells: Array<[number, number]> = [
      [0, 1],
      [1, 2],
      [2, 0],
      [2, 1],
      [2, 2],
    ]

    let grid = seedGrid(10, 10, gliderCells)

    for (let i = 0; i < 4; i++) {
      grid = nextGeneration(grid)
    }

    const offsetCells = gliderCells.map(([row, col]) => [row + 1, col + 1])
    const alive = new Set(grid.flatMap((row, rowIndex) =>
      row
        .map((value, colIndex) => (value === 1 ? `${rowIndex},${colIndex}` : null))
        .filter((entry): entry is string => entry !== null),
    ))

    const expected = new Set(offsetCells.map(([row, col]) => `${row},${col}`))

    expect(alive).toEqual(expected)
  })

  it('treats edges as dead (no wrapping)', () => {
    const grid = seedGrid(3, 3, [
      [1, 2],
      [2, 2],
      [2, 1],
    ])

    expect(countLiveNeighbors(grid, 0, 0)).toBe(0)
    expect(countLiveNeighbors(grid, 0, 2)).toBe(1)
  })

  it('does not mutate the input grid when computing the next generation', () => {
    const original = seedGrid(4, 4, [
      [1, 0],
      [0, 1],
      [1, 1],
    ])

    const copy = cloneGrid(original)

    nextGeneration(original)

    expect(original).toEqual(copy)
  })
})
