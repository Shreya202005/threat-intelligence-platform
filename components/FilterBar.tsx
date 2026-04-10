import React from 'react';
import { ThreatSeverity } from '../types';
import MultiSelectDropdown from './MultiSelectDropdown';
import { FilterIcon, XCircleIcon } from './icons';

interface FilterBarProps {
  severityFilter: ThreatSeverity[];
  onSeverityChange: (severities: ThreatSeverity[]) => void;
  actorFilter: string;
  onActorChange: (actor: string) => void;
  onClearFilters: () => void;
}

const severityOptions = Object.values(ThreatSeverity);

const FilterBar: React.FC<FilterBarProps> = ({
  severityFilter,
  onSeverityChange,
  actorFilter,
  onActorChange,
  onClearFilters,
}) => {
  const hasActiveFilters = severityFilter.length > 0 || actorFilter !== '';
    
  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-4 mb-6 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2 text-brand-text-alt">
        <FilterIcon className="w-5 h-5" />
        <span className="font-semibold text-white">Filters:</span>
      </div>

      <div className="flex-grow min-w-[200px]">
        <MultiSelectDropdown
          options={severityOptions}
          selectedOptions={severityFilter}
          onChange={onSeverityChange}
          placeholder="Filter by Severity"
        />
      </div>

      <div className="flex-grow min-w-[200px]">
        <input
          type="text"
          value={actorFilter}
          onChange={(e) => onActorChange(e.target.value)}
          placeholder="Filter by Threat Actor..."
          className="w-full bg-brand-surface-alt border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-text-alt focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>

      {hasActiveFilters && (
         <button
          onClick={onClearFilters}
          className="flex items-center gap-2 text-sm text-brand-text-alt hover:text-white transition-colors duration-200"
        >
          <XCircleIcon className="w-4 h-4" />
          Clear Filters
        </button>
      )}
    </div>
  );
};

export default FilterBar;