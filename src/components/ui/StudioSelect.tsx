import { useEffect, useId, useRef, useState, type ComponentType, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { Check, ChevronDown, RotateCcw } from 'lucide-react';

export interface StudioSelectOption {
  value: string;
  label: string;
  count?: number;
  hint?: string;
}

interface StudioSelectProps {
  label: string;
  mode: 'single' | 'multi';
  options: readonly StudioSelectOption[];
  selectedValues: readonly string[];
  onChange: (nextValues: string[]) => void;
  allLabel?: string;
  icon?: ComponentType<{ className?: string }>;
  align?: 'left' | 'right';
}

export function StudioSelect({
  label,
  mode,
  options,
  selectedValues,
  onChange,
  allLabel = 'Tất cả',
  icon: Icon,
  align = 'left',
}: StudioSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleToggleOption = (value: string) => {
    if (mode === 'single') {
      onChange([value]);
      setIsOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (selectedValues.includes(value)) {
      onChange(selectedValues.filter((v) => v !== value));
    } else {
      onChange([...selectedValues, value]);
    }
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
        setActiveIndex(0);
      }
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % Math.max(1, options.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex(
        (prev) => (prev - 1 + Math.max(1, options.length)) % Math.max(1, options.length)
      );
    } else if (e.key === 'Enter' || e.key === ' ') {
      const target = options[activeIndex];
      if (target) {
        e.preventDefault();
        handleToggleOption(target.value);
      }
    }
  };

  const hasMultiSelection = mode === 'multi' && selectedValues.length > 0;
  const singleSelectedOption =
    mode === 'single'
      ? options.find((opt) => opt.value === selectedValues[0]) ?? options[0]
      : undefined;

  let displayText = allLabel;
  if (mode === 'single' && singleSelectedOption) {
    displayText = singleSelectedOption.label;
  } else if (mode === 'multi' && selectedValues.length === 1) {
    const found = options.find((opt) => opt.value === selectedValues[0]);
    displayText = found ? found.label : selectedValues[0];
  } else if (mode === 'multi' && selectedValues.length > 1) {
    displayText = `${label} (${selectedValues.length})`;
  }

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className="relative inline-block"
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        onClick={() => {
          setIsOpen((prev) => !prev);
          setActiveIndex(0);
        }}
        className={`flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
          hasMultiSelection || isOpen
            ? 'border-amber-400/45 bg-amber-400/14 text-amber-100'
            : 'border-white/10 bg-[#0B0F1A]/85 text-slate-200 hover:border-white/25 hover:text-white'
        }`}
      >
        {Icon && (
          <Icon
            className={`h-3.5 w-3.5 shrink-0 ${
              hasMultiSelection || isOpen ? 'text-amber-300' : 'text-slate-400'
            }`}
          />
        )}
        <span className="max-w-[155px] truncate">{displayText}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 ${
            isOpen ? 'rotate-180 text-amber-300' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label={label}
          aria-multiselectable={mode === 'multi'}
          className={`glass-panel absolute top-full z-50 mt-2 w-[min(85vw,16rem)] rounded-2xl border border-white/15 bg-[#0A0E18]/98 p-2 shadow-[0_24px_60px_-14px_rgba(0,0,0,0.95)] backdrop-blur-xl ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          <div className="mb-1.5 flex items-center justify-between border-b border-white/[0.07] px-2 pb-1.5">
            <span className="font-mono-code text-[10px] uppercase tracking-wider text-slate-400">
              {label}
            </span>
            {mode === 'multi' && selectedValues.length > 0 && (
              <button
                type="button"
                onClick={() => onChange([])}
                className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-amber-300 hover:bg-amber-400/15"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                Bỏ chọn
              </button>
            )}
          </div>

          <div className="max-h-60 space-y-0.5 overflow-y-auto pr-0.5">
            {options.map((opt, idx) => {
              const selected = selectedValues.includes(opt.value);
              const isHighlighted = idx === activeIndex;
              return (
                <button
                  key={opt.value}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleToggleOption(opt.value)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-left text-xs transition-colors ${
                    selected
                      ? 'bg-amber-400/16 text-amber-100'
                      : isHighlighted
                        ? 'bg-white/[0.08] text-white'
                        : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        selected
                          ? 'border-amber-400 bg-amber-400/25 text-amber-200'
                          : 'border-white/20 bg-white/[0.02]'
                      }`}
                    >
                      {selected && <Check className="h-3 w-3" />}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-medium">{opt.label}</div>
                      {opt.hint && (
                        <div className="truncate text-[10px] text-slate-400">
                          {opt.hint}
                        </div>
                      )}
                    </div>
                  </div>
                  {opt.count !== undefined && (
                    <span className="shrink-0 rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono-code text-[10px] tabular-nums text-slate-400">
                      {opt.count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
