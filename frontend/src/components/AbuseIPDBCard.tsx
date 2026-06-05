import React from 'react';
import { AbuseIPDBResult } from '../types';
import { ThreatCard, StatItem } from './ThreatCard';

interface Props {
  data: AbuseIPDBResult | null;
}

export const AbuseIPDBCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <ThreatCard
        title="AbuseIPDB"
        icon={<ShieldIcon />}
        color="orange"
        status="unavailable"
      >
        <></>
      </ThreatCard>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 75) return '#ff3366';
    if (score >= 50) return '#ff9500';
    if (score >= 25) return '#fbbf24';
    return '#00ff88';
  };

  return (
    <ThreatCard
      title="AbuseIPDB"
      icon={<ShieldIcon />}
      color="orange"
    >
      {/* Abuse Confidence Score */}
      <div className="flex items-center justify-between p-3 bg-cyber-700 rounded-lg mb-3">
        <div>
          <div className="text-gray-400 text-xs uppercase tracking-wider">Abuse Score</div>
          <div 
            className="text-3xl font-display font-bold"
            style={{ color: getScoreColor(data.abuseConfidenceScore) }}
          >
            {data.abuseConfidenceScore}%
          </div>
        </div>
        <div className="text-right">
          <div className="text-gray-400 text-xs uppercase tracking-wider">Reports</div>
          <div className="text-2xl font-display font-bold text-white">
            {data.totalReports}
          </div>
        </div>
      </div>

      {/* IP Info */}
      <StatItem label="IP Address" value={data.ipAddress} highlight />
      <StatItem label="Domain" value={data.domain} />
      <StatItem label="Country" value={data.countryCode} />
      <StatItem label="ISP" value={data.isp} />
      <StatItem label="Usage Type" value={data.usageType} />
      
      {/* Whitelisted Status */}
      <div className="flex justify-between items-center py-1">
        <span className="text-gray-400 text-sm">Whitelisted</span>
        <span className={`font-mono ${data.isWhitelisted ? 'text-neon-green' : 'text-gray-400'}`}>
          {data.isWhitelisted ? '✓ Yes' : '✗ No'}
        </span>
      </div>

      {/* Last Report */}
      {data.lastReportedAt && (
        <div className="pt-3 border-t border-cyber-600 text-sm text-gray-400">
          Last reported: {new Date(data.lastReportedAt).toLocaleDateString()}
        </div>
      )}
    </ThreatCard>
  );
};

const ShieldIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.618 5.984A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

