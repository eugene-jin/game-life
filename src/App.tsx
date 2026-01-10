import { useCallback, useEffect, useRef } from 'react'
import { patterns } from './patterns/standard'
import { useSimulation } from './state/useSimulation'
import { buildGridFromPattern } from './utils/gridUtils'
import { drawGrid } from './render/canvasRenderer'
import { SimulationControls } from './ui/SimulationControls'
import { SimulationStats } from './ui/SimulationStats'
import './App.css'

const ROWS = 32
const COLS = 48
const CELL_SIZE = 16

function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const {
    grid,
    running,
    generation,
    speed,
    stats,
    step,
    toggle,
    reset,
    setSpeed,
    replaceGrid,
  } = useSimulation({ rows: ROWS, cols: COLS })

  useEffect(() => {
    const canvas = canvasRef.current

    if (canvas) {
      drawGrid(canvas, grid, { cellSize: CELL_SIZE })
    }
  }, [grid])

  const applyPattern = useCallback(
    (pattern: (typeof patterns)[number]) => {
      const maxRow = Math.max(...pattern.cells.map(([row]) => row))
      const maxCol = Math.max(...pattern.cells.map(([, col]) => col))
      const rowOffset = Math.max(0, Math.floor((ROWS - (maxRow + 1)) / 2))
      const colOffset = Math.max(0, Math.floor((COLS - (maxCol + 1)) / 2))

      replaceGrid(buildGridFromPattern(ROWS, COLS, pattern, rowOffset, colOffset))
    },
    [replaceGrid],
  )

  useEffect(() => {
    applyPattern(patterns[0])
  }, [applyPattern])

  return (
    <main className="app-shell">
      <header>
        <h1>Conway&apos;s Game of Life</h1>
        <p>Painting the infinite in a finite grid.</p>
      </header>

      <section className="canvas-wrapper">
        <canvas ref={canvasRef} aria-label="Game of Life simulation" />
        <SimulationStats
          generation={generation}
          stats={stats}
          running={running}
          speed={speed}
        />
      </section>

      <SimulationControls
        running={running}
        onToggle={toggle}
        onStep={step}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
        patterns={patterns}
        onPatternSelect={applyPattern}
      />
    </main>
  )
}

export default App
