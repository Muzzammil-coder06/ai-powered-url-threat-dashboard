import React from 'react';

interface ThreatCardProps {
  title: string;
  icon: React.ReactNode;
  color: 'green' | 'blue' | 'purple' | 'orange' | 'red';
  children: React.ReactNode;
  status?: 'available' | 'unavailable' | 'loading';
}

export const ThreatCard: React.FC<ThreatCardProps> = ({ 
  title, 
  icon, 
  color, 
  children,
  status = 'available'
}) => {
  const colorClasses = {
    green: 'border-neon-green/30 hover:border-neon-green/50',
    blue: 'border-neon-blue/30 hover:border-neon-blue/50',
    purple: 'border-neon-purple/30 hover:border-neon-purple/50',
    orange: 'border-neon-orange/30 hover:border-neon-orange/50',
    red: 'border-neon-red/30 hover:border-neon-red/50',
  };

  const iconColors = {
    green: 'text-neon-green',
    blue: 'text-neon-blue',
    purple: 'text-neon-purple',
    orange: 'text-neon-orange',
    red: 'text-neon-red',
  };

  return (
    <div className={`cyber-card rounded-xl p-5 border transition-all duration-300 ${colorClasses[color]}`}>
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-lg bg-cyber-700 flex items-center justify-center ${iconColors[color]}`}>
          {icon}
        </div>
        <h3 className="font-display font-semibold text-white">{title}</h3>
        {status === 'unavailable' && (
          <span className="ml-auto text-xs text-gray-500 bg-cyber-700 px-2 py-1 rounded">
            No Data
          </span>
        )}
      </div>

      {/* Content */}
      {status === 'unavailable' ? (
        <div className="text-gray-500 text-sm italic">
          Data not available for this scan
        </div>
      ) : (
        <div className="space-y-3">
          {children}
        </div>
      )}
    </div>
  );
};

// Stat item component for consistent styling
interface StatItemProps {
  label: string;
  value: string | number;
  highlight?: boolean;
  color?: string;
}

export const StatItem: React.FC<StatItemProps> = ({ label, value, highlight, color }) => (
  <div className="flex justify-between items-center py-1">
    <span className="text-gray-400 text-sm">{label}</span>
    <span 
      className={`font-mono ${highlight ? 'font-bold' : ''}`}
      style={{ color: color || (highlight ? '#00ff88' : '#e2e8f0') }}
    >
      {value}
    </span>
  </div>
);

// Badge component
interface BadgeProps {
  text: string;
  variant: 'success' | 'warning' | 'danger' | 'info';
}

export const Badge: React.FC<BadgeProps> = ({ text, variant }) => {
  const variants = {
    success: 'bg-neon-green/20 text-neon-green border-neon-green/30',
    warning: 'bg-neon-orange/20 text-neon-orange border-neon-orange/30',
    danger: 'bg-neon-red/20 text-neon-red border-neon-red/30',
    info: 'bg-neon-blue/20 text-neon-blue border-neon-blue/30',
  };

  return (
    <span className={`inline-block px-2 py-1 rounded text-xs font-medium border ${variants[variant]}`}>
      {text}
    </span>
  );
};

