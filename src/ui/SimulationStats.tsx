import type { SimulationStats } from '../state/useSimulation'

interface SimulationStatsProps {
  generation: number
  stats: SimulationStats
  running: boolean
  speed: number
}

export function SimulationStats({ generation, stats, running, speed }: SimulationStatsProps) {
  return (
    <div className="simulation-stats">
      <div>Generation: {generation}</div>
      <div>Live cells: {stats.liveCells}</div>
      <div>Dimensions: {stats.rows} × {stats.cols}</div>
      <div>Status: {running ? 'Running' : 'Paused'}</div>
      <div>Speed: {Math.round(1000 / speed)} gen/sec</div>
    </div>
  )
}
