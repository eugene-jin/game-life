import { useState } from 'react'
import type { Pattern } from '../patterns/standard'

interface SimulationControlsProps {
  running: boolean
  onToggle: () => void
  onStep: () => void
  onReset: () => void
  speed: number
  onSpeedChange: (value: number) => void
  patterns: Pattern[]
  onPatternSelect: (pattern: Pattern) => void
}

export function SimulationControls({
  running,
  onToggle,
  onStep,
  onReset,
  speed,
  onSpeedChange,
  patterns,
  onPatternSelect,
}: SimulationControlsProps) {
  const [selectedPattern, setSelectedPattern] = useState<string>(patterns[0]?.name ?? '')

  const handlePatternApply = () => {
    const pattern = patterns.find((entry) => entry.name === selectedPattern)

    if (pattern) {
      onPatternSelect(pattern)
    }
  }

  return (
    <div className="controls">
      <div className="controls-row">
        <button type="button" onClick={onToggle}>
          {running ? 'Pause' : 'Start'}
        </button>
        <button type="button" onClick={onStep}>
          Step
        </button>
        <button type="button" onClick={onReset}>
          Clear
        </button>
      </div>
      <div className="controls-row">
        <label>
          Speed (ms per tick)
          <input
            type="range"
            min="50"
            max="1000"
            step="50"
            value={speed}
            onChange={(event) => onSpeedChange(Number(event.target.value))}
          />
        </label>
        <span>{speed} ms</span>
      </div>
      <div className="controls-row">
        <label>
          Pattern
          <select
            value={selectedPattern}
            onChange={(event) => setSelectedPattern(event.target.value)}
          >
            {patterns.map((pattern) => (
              <option key={pattern.name} value={pattern.name}>
                {pattern.name}
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={handlePatternApply} disabled={!selectedPattern}>
          Apply
        </button>
      </div>
    </div>
  )
}
