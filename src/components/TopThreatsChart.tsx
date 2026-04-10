
import React from 'react';
import { Incident, ThreatSeverity } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

interface TopThreatsChartProps {
  incidents: Incident[];
}

const severityColors: Record<ThreatSeverity, string> = {
  [ThreatSeverity.CRITICAL]: '#ef4444',
  [ThreatSeverity.HIGH]: '#f97316',
  [ThreatSeverity.MEDIUM]: '#eab308',
  [ThreatSeverity.LOW]: '#3b82f6',
  [ThreatSeverity.INFO]: '#14b8a6',
};

const TopThreatsChart: React.FC<TopThreatsChartProps> = ({ incidents }) => {
  // FIX: Explicitly type the accumulator with ThreatSeverity to ensure TypeScript correctly infers the types, resolving sorting errors.
  const severityCounts = incidents.reduce((acc: Record<ThreatSeverity, number>, incident) => {
    acc[incident.severity] = (acc[incident.severity] || 0) + 1;
    return acc;
  }, {} as Record<ThreatSeverity, number>);

  const severityData = Object.entries(severityCounts)
    .map(([name, value]) => ({ name, count: value }))
    // FIX: Add type assertion to resolve arithmetic operation error.
    .sort((a,b) => (b.count as number) - (a.count as number));

  // FIX: Explicitly typing the accumulator ensures TypeScript correctly infers types, resolving potential sorting errors.
  const typeCounts = incidents.reduce((acc: Record<string, number>, incident) => {
    const type = incident.events[0].type;
    acc[type] = (acc[type] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const typeData = Object.entries(typeCounts)
    .map(([name, value]) => ({ name, count: value }))
    // FIX: Add type assertion to resolve arithmetic operation error.
    .sort((a, b) => (b.count as number) - (a.count as number))
    .slice(0, 5);
    
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-surface-alt p-2 border border-brand-border rounded-md shadow-lg">
          <p className="label text-sm text-white">{`${label}`}</p>
          <p className="intro text-xs text-brand-text">{`Count : ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div>
        <h3 className="text-base font-semibold mb-2 text-white">Incidents by Severity</h3>
        <ResponsiveContainer width="100%" height={150}>
          <BarChart data={severityData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis 
                type="category" 
                dataKey="name" 
                tick={{ fill: '#c3d1e3', fontSize: 12 }} 
                width={100} 
                axisLine={false} 
                tickLine={false}
             />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
            <Bar dataKey="count" barSize={16} radius={[0, 4, 4, 0]}>
                {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={severityColors[entry.name as ThreatSeverity]} />
                ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div>
        <h3 className="text-base font-semibold mb-2 text-white">Top 5 Attack Vectors</h3>
        <ResponsiveContainer width="100%" height={150}>
        <BarChart data={typeData} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis 
                type="category" 
                dataKey="name" 
                tick={{ fill: '#c3d1e3', fontSize: 12 }} 
                width={140} 
                axisLine={false} 
                tickLine={false}
                />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }} />
            <Bar dataKey="count" fill="#3b82f6" barSize={16} radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TopThreatsChart;
