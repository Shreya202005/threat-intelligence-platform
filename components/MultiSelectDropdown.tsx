import React, { useState, useRef, useEffect } from 'react';
import { ChevronRightIcon } from './icons';

interface MultiSelectDropdownProps {
  options: string[];
  selectedOptions: string[];
  onChange: (selected: string[]) => void;
  placeholder: string;
}

const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({ options, selectedOptions, onChange, placeholder }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const toggleOption = (option: string) => {
    const newSelected = selectedOptions.includes(option)
      ? selectedOptions.filter((o) => o !== option)
      : [...selectedOptions, option];
    onChange(newSelected);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-brand-surface-alt border border-brand-border rounded-md px-3 py-2 text-sm text-left text-brand-text flex items-center justify-between"
      >
        <span className={selectedOptions.length > 0 ? 'text-white' : 'text-brand-text-alt'}>
          {selectedOptions.length > 0 ? `${selectedOptions.length} selected` : placeholder}
        </span>
        <ChevronRightIcon className={`w-4 h-4 transform transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute z-10 top-full mt-1 w-full bg-brand-surface border border-brand-border rounded-md shadow-lg">
          <ul className="max-h-60 overflow-y-auto p-2">
            {options.map((option) => (
              <li
                key={option}
                onClick={() => toggleOption(option)}
                className="flex items-center p-2 rounded-md hover:bg-brand-primary/10 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedOptions.includes(option)}
                  readOnly
                  className="h-4 w-4 rounded border-brand-border text-brand-primary focus:ring-brand-primary bg-brand-surface-alt"
                />
                <span className="ml-3 text-sm text-brand-text">{option}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default MultiSelectDropdown;
