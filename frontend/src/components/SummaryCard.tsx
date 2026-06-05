import React from 'react';
import { ThreatReport } from '../types';

interface Props {
  report: ThreatReport;
}

export const SummaryCard: React.FC<Props> = ({ report }) => {
  const getRiskColor = () => {
    switch (report.riskLevel) {
      case 'critical': return 'border-neon-red bg-neon-red/5';
      case 'high': return 'border-neon-orange bg-neon-orange/5';
      case 'medium': return 'border-yellow-500 bg-yellow-500/5';
      default: return 'border-neon-green bg-neon-green/5';
    }
  };

  return (
    <div className={`cyber-card rounded-xl p-6 border-2 ${getRiskColor()}`}>
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className="flex-shrink-0">
          {report.riskLevel === 'low' ? (
            <div className="w-12 h-12 rounded-full bg-neon-green/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-neon-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          ) : (
            <div className="w-12 h-12 rounded-full bg-neon-red/20 flex items-center justify-center">
              <svg className="w-6 h-6 text-neon-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="font-display font-bold text-lg text-white mb-2">
            Threat Assessment Summary
          </h3>
          <p className="text-gray-300 leading-relaxed">
            {report.summary}
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-cyber-600">
            <div className="text-sm">
              <span className="text-gray-400">Scanned: </span>
              <span className="text-white font-mono">
                {new Date(report.scanDate).toLocaleString()}
              </span>
            </div>
            <div className="text-sm">
              <span className="text-gray-400">URL: </span>
              <span className="text-neon-blue font-mono truncate max-w-xs inline-block align-bottom">
                {report.url}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

