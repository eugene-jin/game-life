import type { SimulationStats } from '../state/useSimulation'

interface SimulationStatsProps {
  generation: number
  stats: SimulationStats
  running: boolean
  speed: number
  cellSize: number
}

export function SimulationStats({ generation, stats, running, speed, cellSize }: SimulationStatsProps) {
  return (
    <div className="simulation-stats">
      <div>Generation: {generation}</div>
      <div>Live cells: {stats.liveCells}</div>
      <div>Dimensions: {stats.rows} × {stats.cols}</div>
      <div>Status: {running ? 'Running' : 'Paused'}</div>
      <div>Speed: {Math.round(1000 / speed)} gen/sec</div>
      <div>Zoom: {cellSize}px</div>
    </div>
  )
}
