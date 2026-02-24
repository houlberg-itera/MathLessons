/**
 * Toggle Switch Component
 * ON/OFF toggle for settings
 */

'use client';

interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  label: string;
  id?: string;
}

export default function Toggle({ enabled, onChange, label, id }: ToggleProps) {
  return (
    <div className="flex items-center justify-between">
      <label htmlFor={id} className="text-base font-normal text-grade1Nordic-charcoal">
        {label}
      </label>
      <button
        type="button"
        id={id}
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors
          ${enabled ? 'bg-grade1Nordic-blue' : 'bg-grade1Nordic-mist'}`}
        role="switch"
        aria-checked={enabled}
        aria-label={label}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform
            ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
        />
      </button>
    </div>
  );
}
