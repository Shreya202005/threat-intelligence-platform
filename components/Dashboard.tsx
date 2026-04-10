import React from 'react';
import { ThreatEvent, Incident, ThreatSeverity } from '../types';
import ThreatFeed from './ThreatFeed';
import TopThreatsChart from './TopThreatsChart';
import ThreatMap from './ThreatMap';
import ThreatsOverTimeChart from './ThreatsOverTimeChart';
import StatCard from './StatCard';
import { AlertTriangleIcon, ShieldAlertIcon, UsersIcon } from './icons';

interface DashboardProps {
  threats: ThreatEvent[];
  incidents: Incident[];
  onSelectIncident: (incident: Incident) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ threats, incidents, onSelectIncident }) => {
  const criticalThreats = incidents.filter(inc => inc.severity === ThreatSeverity.CRITICAL).length;
  const uniqueThreatActors = new Set(incidents.flatMap(inc => inc.threatActors)).size;
  
  return (
    <div className="space-y-6">
      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard 
          title="Total Incidents" 
          value={incidents.length.toString()} 
          icon={<ShieldAlertIcon className="w-6 h-6 text-brand-primary"/>} 
          trend="+5 in last hour"
        />
        <StatCard 
          title="Critical Threats" 
          value={criticalThreats.toString()} 
          icon={<AlertTriangleIcon className="w-6 h-6 text-threat-critical"/>} 
          trend="+2 in last hour"
        />
        <StatCard 
          title="Active Threat Actors" 
          value={uniqueThreatActors.toString()} 
          icon={<UsersIcon className="w-6 h-6 text-threat-high"/>}
          trend="APT28 detected"
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-12">
            <h2 className="text-xl font-semibold mb-4 text-white">Global Threat Landscape</h2>
            <div className="bg-brand-surface rounded-lg border border-brand-border p-4 h-96">
                <ThreatMap threats={threats} />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8">
            <h2 className="text-xl font-semibold mb-4 text-white">Threats Over Time (Last 200 Events)</h2>
            <div className="bg-brand-surface rounded-lg border border-brand-border p-4 h-[27rem]">
                <ThreatsOverTimeChart threats={threats} />
            </div>
        </div>
        <div className="xl:col-span-4">
            <h2 className="text-xl font-semibold mb-4 text-white">Threat Analytics</h2>
            <div className="bg-brand-surface rounded-lg border border-brand-border p-4 h-[27rem]">
              <TopThreatsChart incidents={incidents} />
            </div>
        </div>
      </div>

       <div className="grid grid-cols-1">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-white">Real-Time Incident Feed</h2>
            <div className="bg-brand-surface rounded-lg border border-brand-border p-4 h-[32rem] overflow-hidden">
              <ThreatFeed incidents={incidents} onSelectIncident={onSelectIncident} />
            </div>
          </div>
       </div>
    </div>
  );
};

export default Dashboard;