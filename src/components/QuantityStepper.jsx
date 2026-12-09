import { MinusIcon, PlusIcon } from './Icons'

export default function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  compact = false,
  label = 'Quantity',
}) {
  return (
    <div className={`qty ${compact ? 'qty-sm' : ''}`} aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <MinusIcon size={14} />
      </button>
      <span aria-live="polite">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <PlusIcon size={14} />
      </button>
    </div>
  )
}
