import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  Grid,
  countLiveCells,
  createEmptyGrid,
  nextGeneration,
} from '../engine'

export interface SimulationStats {
  rows: number
  cols: number
  liveCells: number
}

interface UseSimulationOptions {
  rows: number
  cols: number
  initialSpeed?: number
}

export function useSimulation({ rows, cols, initialSpeed = 400 }: UseSimulationOptions) {
  const [grid, setGrid] = useState<Grid>(() => createEmptyGrid(rows, cols))
  const [running, setRunning] = useState(false)
  const [generation, setGeneration] = useState(0)
  const [speed, setSpeed] = useState(initialSpeed)

  const stats = useMemo<SimulationStats>(
    () => ({
      rows,
      cols,
      liveCells: countLiveCells(grid),
    }),
    [cols, grid, rows],
  )

  const step = useCallback(() => {
    setGrid((current) => nextGeneration(current))
    setGeneration((value) => value + 1)
  }, [])

  const start = useCallback(() => setRunning(true), [])
  const stop = useCallback(() => setRunning(false), [])
  const toggle = useCallback(() => setRunning((value) => !value), [])

  const replaceGrid = useCallback((nextGrid: Grid) => {
    setGrid(nextGrid)
    setGeneration(0)
  }, [])

  const reset = useCallback(
    () => replaceGrid(createEmptyGrid(rows, cols)),
    [cols, replaceGrid, rows],
  )

  useEffect(() => {
    if (!running) {
      return
    }

    const id = setInterval(() => {
      step()
    }, speed)

    return () => clearInterval(id)
  }, [running, speed, step])

  return {
    grid,
    running,
    generation,
    speed,
    stats,
    step,
    start,
    stop,
    toggle,
    reset,
    replaceGrid,
    setGrid,
    setSpeed,
  }
}
