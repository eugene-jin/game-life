import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Cell, Grid, cloneGrid, createEmptyGrid } from './engine'
import { patterns, type Pattern } from './patterns/standard'
import { useSimulation } from './state/useSimulation'
import { buildGridFromPattern, createRandomGrid } from './utils/gridUtils'
import { drawGrid } from './render/canvasRenderer'
import { SimulationControls, type GridPreset } from './ui/SimulationControls'
import { SimulationStats } from './ui/SimulationStats'
import './App.css'

const GRID_PRESETS: GridPreset[] = [
  { name: '50 × 30', rows: 30, cols: 50 },
  { name: '100 × 60', rows: 60, cols: 100 },
  { name: '150 × 90', rows: 90, cols: 150 },
]

const DEFAULT_PRESET = GRID_PRESETS[1]
const DEFAULT_CELL_SIZE = 12
const DEFAULT_SPEED = 300
const STORAGE_KEY = 'game-life-simulation'
const PATTERN_BUTTONS = ['Glider', 'Pulsar', 'Gosper Glider Gun'] as const

const PATTERN_PRESETS = patterns.filter((pattern) =>
  PATTERN_BUTTONS.includes(pattern.name as (typeof PATTERN_BUTTONS)[number]),
)

const DEFAULT_PATTERN =
  patterns.find((pattern) => pattern.name === 'Glider') ?? patterns[0]

interface PersistedState {
  rows: number
  cols: number
  cellSize: number
  speed: number
  grid: Grid
  presetName: string
}

function loadPersistedState(): PersistedState | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)

    if (!raw) {
      return null
    }

    const parsed = JSON.parse(raw)

    if (
      typeof parsed.rows !== 'number' ||
      typeof parsed.cols !== 'number' ||
      typeof parsed.cellSize !== 'number' ||
      typeof parsed.speed !== 'number' ||
      !Array.isArray(parsed.grid)
    ) {
      return null
    }

    return parsed as PersistedState
  } catch {
    return null
  }
}

function App() {
  const persisted = useMemo(() => loadPersistedState(), [])
  const [selectedPreset, setSelectedPreset] = useState<GridPreset>(() => {
    if (persisted) {
      return (
        GRID_PRESETS.find(
          (preset) => preset.rows === persisted.rows && preset.cols === persisted.cols,
        ) ?? DEFAULT_PRESET
      )
    }

    return DEFAULT_PRESET
  })

  const [cellSize, setCellSize] = useState(() => persisted?.cellSize ?? DEFAULT_CELL_SIZE)

  const {
    grid,
    running,
    generation,
    speed,
    stats,
    step,
    toggle,
    reset,
    replaceGrid,
    setGrid,
    setSpeed,
  } = useSimulation({
    rows: selectedPreset.rows,
    cols: selectedPreset.cols,
    initialSpeed: persisted?.speed ?? DEFAULT_SPEED,
  })

  const applyPattern = useCallback(
    (pattern: Pattern, rows = selectedPreset.rows, cols = selectedPreset.cols) => {
      const maxRow = Math.max(...pattern.cells.map(([row]) => row))
      const maxCol = Math.max(...pattern.cells.map(([, col]) => col))
      const rowOffset = Math.max(0, Math.floor((rows - (maxRow + 1)) / 2))
      const colOffset = Math.max(0, Math.floor((cols - (maxCol + 1)) / 2))

      replaceGrid(buildGridFromPattern(rows, cols, pattern, rowOffset, colOffset))
    },
    [replaceGrid, selectedPreset.rows, selectedPreset.cols],
  )

  const handleGridSizeChange = useCallback(
    (presetName: string) => {
      const matched = GRID_PRESETS.find((preset) => preset.name === presetName)

      if (!matched) {
        return
      }

      setSelectedPreset(matched)
      replaceGrid(createEmptyGrid(matched.rows, matched.cols))
    },
    [replaceGrid],
  )

  const handleRandomize = useCallback(() => {
    replaceGrid(createRandomGrid(selectedPreset.rows, selectedPreset.cols))
  }, [replaceGrid, selectedPreset.cols, selectedPreset.rows])

  const handleResetDefaults = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(STORAGE_KEY)
    }

    setCellSize(DEFAULT_CELL_SIZE)
    handleGridSizeChange(DEFAULT_PRESET.name)
    setSpeed(DEFAULT_SPEED)
    applyPattern(DEFAULT_PATTERN, DEFAULT_PRESET.rows, DEFAULT_PRESET.cols)
  }, [handleGridSizeChange, setSpeed, applyPattern])

  const setCellState = useCallback(
    (row: number, col: number, value: Cell) => {
      setGrid((current) => {
        if (!current[row] || current[row][col] === undefined) {
          return current
        }

        if (current[row][col] === value) {
          return current
        }

        const next = cloneGrid(current)
        next[row][col] = value

        return next
      })
    },
    [setGrid],
  )

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawing = useRef(false)
  const drawValue = useRef<Cell>(1)
  const seeded = useRef(false)

  useEffect(() => {
    if (seeded.current) {
      return
    }

    seeded.current = true

    if (persisted?.grid) {
      replaceGrid(persisted.grid)
      return
    }

    applyPattern(DEFAULT_PATTERN)
  }, [applyPattern, persisted?.grid, replaceGrid])

  useEffect(() => {
    const canvas = canvasRef.current

    if (canvas) {
      drawGrid(canvas, grid, { cellSize })
    }
  }, [grid, cellSize])

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return
    }

    const getCellCoordinates = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      const x = event.clientX - rect.left
      const y = event.clientY - rect.top
      const col = Math.floor(x / cellSize)
      const row = Math.floor(y / cellSize)

      return { row, col }
    }

    const applyPointer = (event: PointerEvent, value: Cell) => {
      const { row, col } = getCellCoordinates(event)

      if (
        row < 0 ||
        row >= selectedPreset.rows ||
        col < 0 ||
        col >= selectedPreset.cols
      ) {
        return
      }

      setCellState(row, col, value)
    }

    const handlePointerDown = (event: PointerEvent) => {
      event.preventDefault()
      drawing.current = true
      drawValue.current = event.button === 2 ? 0 : 1
      applyPointer(event, drawValue.current)
      canvas.setPointerCapture?.(event.pointerId)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (!drawing.current) {
        return
      }

      applyPointer(event, drawValue.current)
    }

    const stopDrawing = (event: PointerEvent) => {
      drawing.current = false
      canvas.releasePointerCapture?.(event.pointerId)
    }

    const preventContextMenu = (event: MouseEvent) => event.preventDefault()

    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerup', stopDrawing)
    canvas.addEventListener('pointerleave', stopDrawing)
    canvas.addEventListener('contextmenu', preventContextMenu)
    window.addEventListener('pointerup', stopDrawing)

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', stopDrawing)
      canvas.removeEventListener('pointerleave', stopDrawing)
      canvas.removeEventListener('contextmenu', preventContextMenu)
      window.removeEventListener('pointerup', stopDrawing)
    }
  }, [cellSize, selectedPreset.cols, selectedPreset.rows, setCellState])

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const payload = {
      rows: selectedPreset.rows,
      cols: selectedPreset.cols,
      cellSize,
      speed,
      presetName: selectedPreset.name,
      grid,
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [cellSize, grid, selectedPreset, speed])

  return (
    <main className="app-shell">
      <header>
        <h1>Conway&apos;s Game of Life</h1>
        <p>Painting the infinite in a finite grid.</p>
      </header>

      <section className="canvas-panel">
        <div className="canvas-viewport">
          <canvas ref={canvasRef} aria-label="Game of Life simulation" />
          <p className="canvas-hint">
            Click or drag on the canvas to toggle cells; edits apply while the simulation is running.
          </p>
        </div>
        <SimulationStats
          generation={generation}
          stats={stats}
          running={running}
          speed={speed}
          cellSize={cellSize}
        />
      </section>

      <SimulationControls
        running={running}
        onToggle={toggle}
        onStep={step}
        onReset={reset}
        onRandomize={handleRandomize}
        onResetDefaults={handleResetDefaults}
        speed={speed}
        onSpeedChange={setSpeed}
        cellSize={cellSize}
        onCellSizeChange={setCellSize}
        presets={GRID_PRESETS}
        selectedPreset={selectedPreset}
        onPresetChange={handleGridSizeChange}
        patterns={PATTERN_PRESETS}
        onPatternSelect={(pattern) => applyPattern(pattern)}
      />
    </main>
  )
}

export default App
