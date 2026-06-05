import React, { useState } from 'react';
import { StaticAnalysis } from '../types';
import { ThreatCard } from './ThreatCard';

interface Props {
  data: StaticAnalysis;
}

export const StaticAnalysisCard: React.FC<Props> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'dns' | 'ssl' | 'headers'>('dns');

  const tabs = [
    { id: 'dns' as const, label: 'DNS Records', count: data.dnsRecords.length },
    { id: 'ssl' as const, label: 'SSL Info', count: data.sslInfo ? 1 : 0 },
    { id: 'headers' as const, label: 'Headers', count: Object.keys(data.headers).length },
  ];

  return (
    <ThreatCard
      title="Static Analysis"
      icon={<CodeIcon />}
      color="blue"
    >
      {/* Tabs */}
      <div className="flex gap-1 mb-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${activeTab === tab.id 
                ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' 
                : 'bg-cyber-700 text-gray-400 hover:text-white'
              }
            `}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* DNS Records */}
      {activeTab === 'dns' && (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {data.dnsRecords.length > 0 ? (
            data.dnsRecords.map((record, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-cyber-700 rounded">
                <span className="px-2 py-0.5 bg-neon-blue/20 text-neon-blue text-xs rounded font-mono">
                  {record.type}
                </span>
                <span className="text-sm text-gray-300 font-mono truncate">
                  {record.value}
                </span>
              </div>
            ))
          ) : (
            <div className="text-gray-500 text-sm italic">No DNS records found</div>
          )}
        </div>
      )}

      {/* SSL Info */}
      {activeTab === 'ssl' && (
        <div>
          {data.sslInfo ? (
            <div className="space-y-2">
              <div className="flex justify-between py-1">
                <span className="text-gray-400 text-sm">Issuer</span>
                <span className="text-white font-mono text-sm">{data.sslInfo.issuer}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400 text-sm">Protocol</span>
                <span className="text-neon-green font-mono text-sm">{data.sslInfo.protocol}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400 text-sm">Valid From</span>
                <span className="text-white font-mono text-sm">{data.sslInfo.validFrom}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-gray-400 text-sm">Valid To</span>
                <span className="text-white font-mono text-sm">{data.sslInfo.validTo}</span>
              </div>
            </div>
          ) : (
            <div className="text-gray-500 text-sm italic">No SSL certificate (HTTP only)</div>
          )}
        </div>
      )}

      {/* Headers */}
      {activeTab === 'headers' && (
        <div className="space-y-1 max-h-48 overflow-y-auto">
          {Object.keys(data.headers).length > 0 ? (
            Object.entries(data.headers).slice(0, 10).map(([key, value]) => (
              <div key={key} className="p-2 bg-cyber-700 rounded">
                <div className="text-neon-blue text-xs font-mono">{key}</div>
                <div className="text-gray-300 text-xs font-mono truncate">{value}</div>
              </div>
            ))
          ) : (
            <div className="text-gray-500 text-sm italic">No headers retrieved</div>
          )}
        </div>
      )}
    </ThreatCard>
  );
};

const CodeIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
);

