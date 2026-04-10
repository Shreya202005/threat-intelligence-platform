
import React from 'react';
import { Incident, ThreatSeverity } from '../types';
import { ChevronRightIcon, ClockIcon } from './icons';

interface ThreatFeedProps {
  incidents: Incident[];
  onSelectIncident: (incident: Incident) => void;
}

const getSeverityClass = (severity: ThreatSeverity): string => {
  switch (severity) {
    case ThreatSeverity.CRITICAL:
      return 'bg-threat-critical/20 text-threat-critical border-threat-critical/30';
    case ThreatSeverity.HIGH:
      return 'bg-threat-high/20 text-threat-high border-threat-high/30';
    case ThreatSeverity.MEDIUM:
      return 'bg-threat-medium/20 text-threat-medium border-threat-medium/30';
    case ThreatSeverity.LOW:
      return 'bg-threat-low/20 text-threat-low border-threat-low/30';
    default:
      return 'bg-threat-info/20 text-threat-info border-threat-info/30';
  }
};

const ThreatFeed: React.FC<ThreatFeedProps> = ({ incidents, onSelectIncident }) => {
    const sortedIncidents = [...incidents].sort((a, b) => new Date(b.lastSeen).getTime() - new Date(a.lastSeen).getTime());

    return (
    <div className="h-full overflow-y-auto pr-2">
      <ul className="space-y-3">
        {sortedIncidents.map((incident) => (
          <li key={incident.id}>
            <button
              onClick={() => onSelectIncident(incident)}
              className="w-full text-left p-3 rounded-lg bg-brand-surface-alt border border-brand-border hover:bg-brand-primary/10 hover:border-brand-primary/50 transition-colors duration-200 group"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{incident.events[0].type}</p>
                  <div className="flex items-center gap-2 mt-1">
                     <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${getSeverityClass(incident.severity)}`}
                    >
                      {incident.severity.toUpperCase()}
                    </span>
                    <p className="text-xs text-brand-text-alt flex items-center gap-1">
                      <ClockIcon className="w-3 h-3"/>
                      {new Date(incident.lastSeen).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 ml-4">
                  <div className="text-right">
                     <p className="text-xs text-brand-text-alt">Score</p>
                     <p className="text-sm font-bold text-white">{incident.riskScore}</p>
                  </div>
                  <ChevronRightIcon className="w-5 h-5 text-brand-text-alt group-hover:text-white transition-colors" />
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ThreatFeed;
