import React from 'react';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend }) => {
  return (
    <div className="bg-brand-surface border border-brand-border rounded-lg p-5 flex items-center gap-5">
      <div className="flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <p className="text-sm text-brand-text-alt">{title}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
      <p className="text-xs text-green-400 font-medium">{trend}</p>
    </div>
  );
};

export default StatCard;
