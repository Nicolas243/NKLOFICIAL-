'use client';

export function DualRangeSlider({
  min,
  max,
  step = 10,
  value,
  onChange,
  formatValue,
  ariaLabelMin = 'Valor mínimo',
  ariaLabelMax = 'Valor máximo',
}: {
  min: number;
  max: number;
  step?: number;
  value: [number, number];
  onChange: (next: [number, number]) => void;
  formatValue?: (v: number) => string;
  ariaLabelMin?: string;
  ariaLabelMax?: string;
}) {
  const safeStep = step > 0 ? step : 1;
  const span = Math.max(max - min, 0);
  const gap = span >= safeStep ? safeStep : 0;

  const minVal = Math.min(Math.max(value[0], min), max - gap);
  const maxVal = Math.max(Math.min(value[1], max), minVal + gap);

  const minPercent = span > 0 ? ((minVal - min) / span) * 100 : 0;
  const maxPercent = span > 0 ? ((maxVal - min) / span) * 100 : 100;

  const renderLabel = (v: number) => (formatValue ? formatValue(v) : String(v));

  const minThumbOnTop = span > 0 && minVal >= max - span * 0.15;

  return (
    <div className="flex w-full min-w-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold tabular-nums text-foreground/90">
        <span>
          {renderLabel(minVal)} — {renderLabel(maxVal)}
        </span>
      </div>

      <div className="relative flex h-7 w-full items-center">
        <div
          className="h-1.5 w-full rounded-full bg-border/80 dark:bg-border"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute h-1.5 rounded-full bg-neon"
          style={{
            left: `${minPercent}%`,
            width: `${Math.max(0, maxPercent - minPercent)}%`,
          }}
          aria-hidden="true"
        />

        <input
          type="range"
          min={min}
          max={max}
          step={safeStep}
          value={minVal}
          aria-label={ariaLabelMin}
          aria-valuemin={min}
          aria-valuemax={maxVal - gap}
          aria-valuenow={minVal}
          onChange={(event) => {
            const nextMin = Math.min(Number(event.target.value), maxVal - gap);
            onChange([Math.max(min, nextMin), maxVal]);
          }}
          className="nkl-dual-range-input"
          style={{ zIndex: minThumbOnTop ? 5 : 3 }}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={safeStep}
          value={maxVal}
          aria-label={ariaLabelMax}
          aria-valuemin={minVal + gap}
          aria-valuemax={max}
          aria-valuenow={maxVal}
          onChange={(event) => {
            const nextMax = Math.max(Number(event.target.value), minVal + gap);
            onChange([minVal, Math.min(max, nextMax)]);
          }}
          className="nkl-dual-range-input"
          style={{ zIndex: minThumbOnTop ? 3 : 4 }}
        />
      </div>
    </div>
  );
}
