import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ThreatEvent } from '../types';

interface ThreatsOverTimeChartProps {
  threats: ThreatEvent[];
}

const ThreatsOverTimeChart: React.FC<ThreatsOverTimeChartProps> = ({ threats }) => {
  const chartData = useMemo(() => {
    // Reverse the array to process from oldest to newest for the chart
    const sortedThreats = [...threats].reverse();
    return sortedThreats.map((threat, index) => ({
      name: new Date(threat.timestamp).toLocaleTimeString(),
      count: index + 1, // Simple cumulative count for demonstration
    }));
  }, [threats]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-brand-surface-alt p-2 border border-brand-border rounded-md shadow-lg">
          <p className="label text-sm text-white">{`Time : ${label}`}</p>
          <p className="intro text-xs text-brand-text">{`Cumulative Threats : ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart
        data={chartData}
        margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0,
        }}
      >
        <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#2a3659" />
        <XAxis dataKey="name" tick={{ fill: '#8f9eb2', fontSize: 12 }} tickLine={false} axisLine={{ stroke: '#2a3659' }} />
        <YAxis tick={{ fill: '#8f9eb2', fontSize: 12 }} tickLine={false} axisLine={{ stroke: '#2a3659' }}/>
        <Tooltip content={<CustomTooltip />} />
        <Area type="monotone" dataKey="count" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorUv)" />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default ThreatsOverTimeChart;
