import { motion } from 'motion/react';

interface FilterOption {
  label: string;
  value: string;
}

interface FilterChipsProps {
  options: FilterOption[];
  activeValue: string;
  onSelect: (value: string) => void;
  label?: string;
}

export default function FilterChips({ options, activeValue, onSelect, label }: FilterChipsProps) {
  return (
    <div className="flex flex-col space-y-2 w-full animate-fade-in">
      {label && (
        <span className="text-xs font-mono uppercase tracking-widest text-stone-500 font-bold mb-1">
          {label}
        </span>
      )}
      <div 
        role="radiogroup" 
        aria-label={label || "Filter selection"} 
        className="flex flex-wrap gap-2 items-center"
      >
        {options.map((option) => {
          const isActive = activeValue === option.value;
          return (
            <button
              id={`filter-chip-${option.value.replace(/\s+/g, '-').toLowerCase()}`}
              key={option.value}
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelect(option.value)}
              className={`relative px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-full transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-teal-700 focus:ring-offset-1 cursor-pointer ${
                isActive
                  ? 'text-white border-teal-700 bg-teal-800'
                  : 'text-stone-600 border-stone-200 bg-white hover:bg-stone-50 hover:border-stone-300'
              }`}
            >
              <span className="relative z-10">{option.label}</span>
              {isActive && (
                <motion.div
                  layoutId={label ? `active-chip-bg-${label.replace(/\s+/g, '-')}` : 'active-chip-bg'}
                  className="absolute inset-0 bg-teal-700 rounded-full"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  style={{ zIndex: 0 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
