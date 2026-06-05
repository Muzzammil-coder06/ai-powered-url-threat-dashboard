import React from 'react';

interface RiskGaugeProps {
  score: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
}

export const RiskGauge: React.FC<RiskGaugeProps> = ({ score, riskLevel }) => {
  const getColor = () => {
    switch (riskLevel) {
      case 'critical': return { main: '#ff3366', glow: 'rgba(255, 51, 102, 0.4)' };
      case 'high': return { main: '#ff9500', glow: 'rgba(255, 149, 0, 0.4)' };
      case 'medium': return { main: '#fbbf24', glow: 'rgba(251, 191, 36, 0.4)' };
      default: return { main: '#00ff88', glow: 'rgba(0, 255, 136, 0.4)' };
    }
  };

  const color = getColor();
  const circumference = 2 * Math.PI * 80;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <svg width="200" height="200" className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke="#1a2332"
          strokeWidth="12"
        />
        {/* Progress circle */}
        <circle
          cx="100"
          cy="100"
          r="80"
          fill="none"
          stroke={color.main}
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          style={{
            filter: `drop-shadow(0 0 10px ${color.glow})`,
            transition: 'stroke-dashoffset 1s ease-out'
          }}
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span 
          className="text-5xl font-display font-bold"
          style={{ color: color.main }}
        >
          {score}
        </span>
        <span className="text-gray-400 text-sm uppercase tracking-wider mt-1">
          Risk Score
        </span>
      </div>

      {/* Risk Level Badge */}
      <div 
        className="mt-4 px-4 py-2 rounded-full font-display font-bold uppercase text-sm tracking-wider"
        style={{ 
          backgroundColor: `${color.main}20`,
          color: color.main,
          border: `1px solid ${color.main}40`
        }}
      >
        {riskLevel} Risk
      </div>
    </div>
  );
};

