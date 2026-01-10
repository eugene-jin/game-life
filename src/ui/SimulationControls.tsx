import type { Pattern } from '../patterns/standard'

export type GridPreset = {
  name: string
  rows: number
  cols: number
}

interface SimulationControlsProps {
  running: boolean
  onToggle: () => void
  onStep: () => void
  onReset: () => void
  onRandomize: () => void
  onResetDefaults: () => void
  speed: number
  onSpeedChange: (value: number) => void
  cellSize: number
  onCellSizeChange: (value: number) => void
  presets: GridPreset[]
  selectedPreset: GridPreset
  onPresetChange: (presetName: string) => void
  patterns: Pattern[]
  onPatternSelect: (pattern: Pattern) => void
}

export function SimulationControls({
  running,
  onToggle,
  onStep,
  onReset,
  onRandomize,
  onResetDefaults,
  speed,
  onSpeedChange,
  cellSize,
  onCellSizeChange,
  presets,
  selectedPreset,
  onPresetChange,
  patterns,
  onPatternSelect,
}: SimulationControlsProps) {
  return (
    <div className="controls">
      <div className="controls-row">
        <button type="button" onClick={onToggle}>{running ? 'Pause' : 'Start'}</button>
        <button type="button" onClick={onStep}>Step</button>
        <button type="button" onClick={onReset}>Clear</button>
        <button type="button" onClick={onRandomize}>Random</button>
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
          Zoom (cell size)
          <input
            type="range"
            min="6"
            max="28"
            step="2"
            value={cellSize}
            onChange={(event) => onCellSizeChange(Number(event.target.value))}
          />
        </label>
        <span>{cellSize}px</span>
      </div>

      <div className="controls-row">
        <label>
          Grid size
          <select
            value={selectedPreset.name}
            onChange={(event) => onPresetChange(event.target.value)}
          >
            {presets.map((preset) => (
              <option key={preset.name} value={preset.name}>
                {preset.name} ({preset.cols} × {preset.rows})
              </option>
            ))}
          </select>
        </label>
        <button type="button" onClick={onResetDefaults}>Reset to default</button>
      </div>

      <div className="controls-patterns">
        <div className="pattern-label">Patterns</div>
        <div className="pattern-actions">
          {patterns.map((pattern) => (
            <button type="button" key={pattern.name} onClick={() => onPatternSelect(pattern)}>
              {pattern.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
