import React from 'react';
import { URLScanResult } from '../types';
import { ThreatCard, StatItem, Badge } from './ThreatCard';

interface Props {
  data: URLScanResult | null;
}

export const URLScanCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <ThreatCard
        title="URLScan.io"
        icon={<ScanIcon />}
        color="blue"
        status="unavailable"
      >
        <></>
      </ThreatCard>
    );
  }

  return (
    <ThreatCard
      title="URLScan.io"
      icon={<ScanIcon />}
      color="blue"
    >
      {/* Screenshot Preview */}
      {data.screenshotUrl && (
        <div className="mb-3 rounded-lg overflow-hidden border border-cyber-600">
          <img 
            src={data.screenshotUrl} 
            alt="Website screenshot"
            className="w-full h-32 object-cover object-top"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
      )}

      {/* Main Info */}
      <StatItem label="Domain" value={data.mainDomain} highlight />
      <StatItem label="IP Address" value={data.mainIP} />
      <StatItem label="Location" value={`${data.city}, ${data.country}`} />
      <StatItem label="Contacted IPs" value={data.contactedIPs} />

      {/* Countries */}
      {data.countries.length > 0 && (
        <div className="pt-3 border-t border-cyber-600">
          <span className="text-gray-400 text-sm block mb-2">Countries Contacted:</span>
          <div className="flex flex-wrap gap-1">
            {data.countries.slice(0, 8).map((country, i) => (
              <span key={i} className="px-2 py-0.5 bg-cyber-700 rounded text-xs">
                {country}
              </span>
            ))}
            {data.countries.length > 8 && (
              <span className="px-2 py-0.5 bg-cyber-600 rounded text-xs text-gray-400">
                +{data.countries.length - 8} more
              </span>
            )}
          </div>
        </div>
      )}

      {/* Technologies */}
      {data.technologies.length > 0 && (
        <div className="pt-3 border-t border-cyber-600">
          <span className="text-gray-400 text-sm block mb-2">Technologies:</span>
          <div className="flex flex-wrap gap-1">
            {data.technologies.slice(0, 6).map((tech, i) => (
              <Badge key={i} text={tech} variant="info" />
            ))}
          </div>
        </div>
      )}
    </ThreatCard>
  );
};

const ScanIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

