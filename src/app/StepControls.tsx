"use client";

export function StepControls({ titles, current, onSelect, label, className, disabled = false }: {
  titles: readonly string[];
  current: number;
  onSelect: (index: number) => void;
  label: string;
  className: string;
  disabled?: boolean;
}) {
  return (
    <div className={`${className} stepControls`} role="group" aria-label={label}>
      <button className="stepArrow" type="button" aria-label="Previous step"
        disabled={disabled || current <= 0} onClick={() => onSelect(current - 1)}>←</button>
      <div className="stepNumbers">
        {titles.map((title, index) => (
          <button key={index} type="button" aria-label={`Step ${index + 1}, ${title}`}
            disabled={disabled} aria-pressed={index === current} onClick={() => onSelect(index)}>
            {index + 1}
          </button>
        ))}
      </div>
      <button className="stepArrow" type="button" aria-label="Next step"
        disabled={disabled || current >= titles.length - 1} onClick={() => onSelect(current + 1)}>→</button>
    </div>
  );
}
