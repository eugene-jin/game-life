import { Grid } from '../engine'

interface DrawOptions {
  cellSize?: number
  aliveColor?: string
  deadColor?: string
  gridColor?: string
}

export function drawGrid(canvas: HTMLCanvasElement, grid: Grid, options: DrawOptions = {}) {
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    return
  }

  const rows = grid.length
  const cols = rows > 0 ? grid[0].length : 0
  const cellSize = options.cellSize ?? 12

  canvas.width = cols * cellSize
  canvas.height = rows * cellSize
  canvas.style.width = `${cols * cellSize}px`
  canvas.style.height = `${rows * cellSize}px`

  ctx.fillStyle = options.deadColor ?? '#030712'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.strokeStyle = options.gridColor ?? '#0b2035'
  ctx.lineWidth = 1

  for (let row = 0; row <= rows; row++) {
    ctx.beginPath()
    ctx.moveTo(0, row * cellSize)
    ctx.lineTo(canvas.width, row * cellSize)
    ctx.stroke()
  }

  for (let col = 0; col <= cols; col++) {
    ctx.beginPath()
    ctx.moveTo(col * cellSize, 0)
    ctx.lineTo(col * cellSize, canvas.height)
    ctx.stroke()
  }

  ctx.fillStyle = options.aliveColor ?? '#64f4ff'

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] !== 1) continue

      ctx.fillRect(col * cellSize + 1, row * cellSize + 1, cellSize - 1, cellSize - 1)
    }
  }
}
