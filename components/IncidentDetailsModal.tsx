
import React from 'react';
import { Incident, ThreatSeverity } from '../types';
import { XIcon, SparklesIcon, FileDownIcon, AlertTriangleIcon } from './icons';

interface IncidentDetailsModalProps {
  incident: Incident;
  onClose: () => void;
  onAnalyze: () => void;
  analysisResult: string;
  isAnalyzing: boolean;
}

const getSeverityClass = (severity: ThreatSeverity) => {
  switch (severity) {
    case ThreatSeverity.CRITICAL:
      return 'bg-threat-critical text-white';
    case ThreatSeverity.HIGH:
      return 'bg-threat-high text-white';
    case ThreatSeverity.MEDIUM:
      return 'bg-threat-medium text-black';
    case ThreatSeverity.LOW:
      return 'bg-threat-low text-white';
    default:
      return 'bg-threat-info text-white';
  }
};

const IncidentDetailsModal: React.FC<IncidentDetailsModalProps> = ({ incident, onClose, onAnalyze, analysisResult, isAnalyzing }) => {

  const downloadJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(incident, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = `incident_${incident.id}.json`;
    link.click();
  };
    
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-brand-surface w-full max-w-4xl h-[90vh] rounded-xl border border-brand-border shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between p-4 border-b border-brand-border">
          <div className="flex items-center gap-3">
             <AlertTriangleIcon className={`w-6 h-6 ${getSeverityClass(incident.severity).replace('bg-', 'text-')}`}/>
             <h2 className="text-xl font-bold text-white">Incident Details</h2>
          </div>
          <button onClick={onClose} className="text-brand-text-alt hover:text-white transition-colors">
            <XIcon className="w-6 h-6" />
          </button>
        </header>
        
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Column: Incident Info */}
          <div className="flex flex-col gap-6">
            <div>
              <h3 className="text-brand-text-alt font-semibold mb-2">Incident Overview</h3>
              <div className="bg-brand-surface-alt p-4 rounded-lg border border-brand-border space-y-3">
                 <p><strong className="text-white font-medium">Title:</strong> {incident.title}</p>
                 <p><strong className="text-white font-medium">Severity:</strong> <span className={`px-2 py-1 rounded-md text-sm font-semibold ${getSeverityClass(incident.severity)}`}>{incident.severity}</span></p>
                 <p><strong className="text-white font-medium">Risk Score:</strong> {incident.riskScore}/100</p>
                 <p><strong className="text-white font-medium">First Seen:</strong> {new Date(incident.firstSeen).toLocaleString()}</p>
                 <p><strong className="text-white font-medium">Last Seen:</strong> {new Date(incident.lastSeen).toLocaleString()}</p>
                 <p><strong className="text-white font-medium">Threat Actors:</strong> {incident.threatActors.join(', ')}</p>
              </div>
            </div>
             <div>
              <h3 className="text-brand-text-alt font-semibold mb-2">MITRE ATT&CK TTPs</h3>
              <div className="bg-brand-surface-alt p-4 rounded-lg border border-brand-border max-h-48 overflow-y-auto">
                <ul className="space-y-2">
                    {incident.mitreTTPs.map(ttp => <li key={ttp} className="text-sm bg-brand-bg p-2 rounded">{ttp}</li>)}
                </ul>
              </div>
            </div>
            <button onClick={downloadJson} className="mt-auto w-full flex items-center justify-center gap-2 px-4 py-2 bg-brand-primary/10 text-brand-primary font-semibold rounded-lg border border-brand-primary/20 hover:bg-brand-primary/20 transition-colors">
                <FileDownIcon className="w-4 h-4" />
                Download Incident as JSON
            </button>
          </div>

          {/* Right Column: AI Analysis */}
          <div className="flex flex-col">
            <h3 className="text-brand-text-alt font-semibold mb-2">AI-Powered Analysis</h3>
            <div className="flex-1 bg-brand-surface-alt p-4 rounded-lg border border-brand-border flex flex-col">
                {isAnalyzing ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <SparklesIcon className="w-12 h-12 text-brand-primary animate-pulse" />
                        <p className="mt-4 text-white font-semibold">Analyzing with Gemini...</p>
                        <p className="text-brand-text-alt text-sm">Please wait while our AI investigates the incident.</p>
                    </div>
                ) : analysisResult ? (
                    <div className="prose prose-sm prose-invert max-w-none text-brand-text whitespace-pre-wrap overflow-y-auto">
                        {analysisResult}
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <SparklesIcon className="w-12 h-12 text-brand-text-alt" />
                        <p className="mt-4 text-white font-semibold">Ready for Analysis</p>
                        <p className="text-brand-text-alt text-sm">Click the button below to get an AI-generated summary, impact assessment, and mitigation plan.</p>
                    </div>
                )}
                 <button 
                    onClick={onAnalyze} 
                    disabled={isAnalyzing}
                    className="mt-4 w-full flex items-center justify-center gap-2 px-4 py-2 bg-brand-primary text-white font-semibold rounded-lg hover:bg-blue-500 transition-colors disabled:bg-brand-border disabled:cursor-not-allowed">
                    <SparklesIcon className="w-5 h-5" />
                    {isAnalyzing ? "Analyzing..." : "Analyze with Gemini"}
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IncidentDetailsModal;
