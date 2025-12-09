import React from 'react';

interface PillarCardProps {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  accentColor?: 'red' | 'blue' | 'amber' | 'emerald';
  className?: string;
}

const PillarCard: React.FC<PillarCardProps> = ({ title, icon, children, accentColor = 'blue', className = '' }) => {
  const borderColors = {
    red: 'border-red-500/30 hover:border-red-500/50',
    blue: 'border-blue-500/30 hover:border-blue-500/50',
    amber: 'border-amber-500/30 hover:border-amber-500/50',
    emerald: 'border-emerald-500/30 hover:border-emerald-500/50'
  };

  const bgColors = {
    red: 'bg-red-500/5',
    blue: 'bg-blue-500/5',
    amber: 'bg-amber-500/5',
    emerald: 'bg-emerald-500/5'
  };

  return (
    <div className={`rounded-xl border bg-slate-800/50 backdrop-blur-sm p-5 transition-all duration-300 ${borderColors[accentColor]} ${className}`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${bgColors[accentColor]}`}>
          {icon}
        </div>
        <h3 className="text-lg font-semibold text-slate-100">{title}</h3>
      </div>
      <div className="text-slate-300">
        {children}
      </div>
    </div>
  );
};

export default PillarCard;
