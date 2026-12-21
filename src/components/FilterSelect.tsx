interface FilterSelectProps {
  id: string;
  label: string;
  /** Shown for the empty value, which means no filtering. */
  allLabel: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
}

export function FilterSelect({ id, label, allLabel, options, value, onChange }: FilterSelectProps) {
  return (
    <select id={id} className="filter-pill" aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">{allLabel}</option>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  );
}
