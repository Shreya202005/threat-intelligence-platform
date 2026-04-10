import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ThreatEvent, Incident, ThreatSeverity } from './types';
import { subscribeToThreats, unsubscribeFromThreats } from './services/mockThreatService';
import { analyzeIncidentWithGemini } from './services/geminiService';
import Dashboard from './components/Dashboard';
import Header from './components/Header';
import IncidentDetailsModal from './components/IncidentDetailsModal';
import Login from './components/Login';
import FilterBar from './components/FilterBar';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [threats, setThreats] = useState<ThreatEvent[]>([]);
  const [incidents, setIncidents] = useState<Map<string, Incident>>(new Map());
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [geminiAnalysis, setGeminiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  
  // State for filtering
  const [severityFilter, setSeverityFilter] = useState<ThreatSeverity[]>([]);
  const [actorFilter, setActorFilter] = useState<string>('');

  const handleNewThreat = useCallback((event: ThreatEvent) => {
    setThreats(prev => [event, ...prev.slice(0, 199)]);
    setIncidents(prev => {
      const newIncidents = new Map(prev);
      const existingIncident = newIncidents.get(event.incidentId);

      if (existingIncident) {
        const updatedIncident: Incident = {
          ...existingIncident,
          events: [event, ...existingIncident.events],
          lastSeen: event.timestamp,
          riskScore: Math.max(existingIncident.riskScore, event.riskScore),
          severity: event.riskScore > existingIncident.riskScore ? event.severity : existingIncident.severity,
          mitreTTPs: [...new Set([...existingIncident.mitreTTPs, ...event.mitreTTPs])],
          threatActors: [...new Set([...existingIncident.threatActors, event.threatActor])],
        };
        newIncidents.set(event.incidentId, updatedIncident);
      } else {
        const newIncident: Incident = {
          id: event.incidentId,
          title: `Incident ${event.incidentId.substring(0, 8)}`,
          events: [event],
          firstSeen: event.timestamp,
          lastSeen: event.timestamp,
          riskScore: event.riskScore,
          severity: event.severity,
          mitreTTPs: [...new Set(event.mitreTTPs)],
          threatActors: [event.threatActor],
        };
        newIncidents.set(event.incidentId, newIncident);
      }
      return newIncidents;
    });
  }, []);
  
  const filteredIncidents = useMemo(() => {
    const allIncidents = Array.from(incidents.values());
    if (severityFilter.length === 0 && actorFilter === '') {
      return allIncidents;
    }
    return allIncidents.filter(incident => {
      const severityMatch = severityFilter.length > 0 ? severityFilter.includes(incident.severity) : true;
      const actorMatch = actorFilter ? incident.threatActors.some(actor => actor.toLowerCase().includes(actorFilter.toLowerCase())) : true;
      return severityMatch && actorMatch;
    });
  }, [incidents, severityFilter, actorFilter]);
  
  const filteredThreats = useMemo(() => {
    const filteredIncidentIds = new Set(filteredIncidents.map(inc => inc.id));
    return threats.filter(threat => filteredIncidentIds.has(threat.incidentId));
  }, [threats, filteredIncidents]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const subscriptionId = subscribeToThreats(handleNewThreat);
    return () => {
      unsubscribeFromThreats(subscriptionId);
    };
  }, [isAuthenticated, handleNewThreat]);
  
  const handleSelectIncident = (incident: Incident) => {
    setSelectedIncident(incident);
    setGeminiAnalysis('');
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedIncident(null);
  };

  const handleAnalyzeIncident = async () => {
    if (!selectedIncident) return;
    setIsAnalyzing(true);
    setGeminiAnalysis('');
    try {
      const analysis = await analyzeIncidentWithGemini(selectedIncident);
      setGeminiAnalysis(analysis);
    } catch (error) {
      console.error("Error analyzing incident:", error);
      setGeminiAnalysis("Failed to get analysis. Please check the API key and console for more details.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
  };
  
  const handleLogout = () => {
    setIsAuthenticated(false);
    setThreats([]);
    setIncidents(new Map());
    setSeverityFilter([]);
    setActorFilter('');
  };

  const handleClearFilters = () => {
    setSeverityFilter([]);
    setActorFilter('');
  }

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen font-sans">
      <Header onLogout={handleLogout} />
      <main className="p-4 sm:p-6 lg:p-8">
        <FilterBar 
          severityFilter={severityFilter}
          onSeverityChange={setSeverityFilter}
          actorFilter={actorFilter}
          onActorChange={setActorFilter}
          onClearFilters={handleClearFilters}
        />
        <Dashboard
          threats={filteredThreats}
          incidents={filteredIncidents}
          onSelectIncident={handleSelectIncident}
        />
      </main>
      {isModalOpen && selectedIncident && (
        <IncidentDetailsModal
          incident={selectedIncident}
          onClose={handleCloseModal}
          onAnalyze={handleAnalyzeIncident}
          analysisResult={geminiAnalysis}
          isAnalyzing={isAnalyzing}
        />
      )}
    </div>
  );
};

export default App;