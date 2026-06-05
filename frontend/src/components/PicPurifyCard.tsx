import React from 'react';
import { PicPurifyResult } from '../types';
import { ThreatCard, Badge } from './ThreatCard';

interface Props {
  data: PicPurifyResult | null;
}

export const PicPurifyCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <ThreatCard
        title="Image Analysis"
        icon={<ImageIcon />}
        color="red"
        status="unavailable"
      >
        <></>
      </ThreatCard>
    );
  }

  const hasIssues = data.isNSFW || data.isViolent || data.isHateful;

  return (
    <ThreatCard
      title="Image Analysis"
      icon={<ImageIcon />}
      color="red"
    >
      {/* Status Indicators */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <StatusIndicator label="NSFW" active={data.isNSFW} />
        <StatusIndicator label="Violent" active={data.isViolent} />
        <StatusIndicator label="Hateful" active={data.isHateful} />
      </div>

      {/* Overall Status */}
      <div className={`p-3 rounded-lg mb-3 ${hasIssues ? 'bg-neon-red/10 border border-neon-red/30' : 'bg-neon-green/10 border border-neon-green/30'}`}>
        <div className="flex items-center gap-2">
          {hasIssues ? (
            <>
              <svg className="w-5 h-5 text-neon-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span className="text-neon-red font-medium">Harmful content detected</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5 text-neon-green" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-neon-green font-medium">Images appear safe</span>
            </>
          )}
        </div>
      </div>

      {/* Confidence */}
      <div className="flex justify-between items-center py-2">
        <span className="text-gray-400 text-sm">Analysis Confidence</span>
        <span className="font-mono text-white">{(data.confidence * 100).toFixed(1)}%</span>
      </div>

      {/* Categories */}
      <div className="pt-3 border-t border-cyber-600">
        <span className="text-gray-400 text-xs uppercase tracking-wider block mb-2">Categories</span>
        <div className="flex flex-wrap gap-1">
          {data.categories.map((cat, i) => (
            <Badge 
              key={i} 
              text={cat} 
              variant={cat === 'Clean' ? 'success' : 'danger'} 
            />
          ))}
        </div>
      </div>
    </ThreatCard>
  );
};

const StatusIndicator: React.FC<{ label: string; active: boolean }> = ({ label, active }) => (
  <div className={`p-2 rounded-lg text-center ${active ? 'bg-neon-red/20' : 'bg-cyber-700'}`}>
    <div className={`text-lg font-bold ${active ? 'text-neon-red' : 'text-neon-green'}`}>
      {active ? '⚠' : '✓'}
    </div>
    <div className="text-xs text-gray-400">{label}</div>
  </div>
);

const ImageIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

