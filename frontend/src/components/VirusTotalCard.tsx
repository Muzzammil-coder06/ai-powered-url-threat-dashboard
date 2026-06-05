import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { VirusTotalResult } from "../types";
import { ThreatCard, Badge } from "./ThreatCard";

interface Props {
  data: VirusTotalResult | null;
}

export const VirusTotalCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <ThreatCard
        title="VirusTotal"
        icon={<VTIcon />}
        color="green"
        status="unavailable"
      >
        <></>
      </ThreatCard>
    );
  }

  const chartData = [
    { name: "Malicious", value: data.malicious, color: "#ff3366" },
    { name: "Suspicious", value: data.suspicious, color: "#ff9500" },
    { name: "Harmless", value: data.harmless, color: "#00ff88" },
    { name: "Undetected", value: data.undetected, color: "#334155" },
  ].filter((d) => d.value > 0);

  const total =
    data.malicious + data.suspicious + data.harmless + data.undetected;

  return (
    <ThreatCard title="VirusTotal" icon={<VTIcon />} color="green">
      <div className="flex flex-col gap-4">
        {/* Pie Chart */}
        <div className="w-24 h-24 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={25}
                outerRadius={40}
                paddingAngle={2}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#1a2332",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Stats */}
        <div className="flex-1 grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center justify-between p-2 bg-cyber-700 rounded">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-red" />
              <span className="text-gray-400">Malicious</span>
            </div>
            <span className="font-bold text-neon-red">{data.malicious}</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-cyber-700 rounded">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-orange" />
              <span className="text-gray-400">Suspicious</span>
            </div>
            <span className="font-bold text-neon-orange">
              {data.suspicious}
            </span>
          </div>
          <div className="flex items-center justify-between p-2 bg-cyber-700 rounded">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-neon-green" />
              <span className="text-gray-400">Clean</span>
            </div>
            <span className="font-bold text-neon-green">{data.harmless}</span>
          </div>
          <div className="flex items-center justify-between p-2 bg-cyber-700 rounded">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-gray-500" />
              <span className="text-gray-400">Unknown</span>
            </div>
            <span className="font-bold">{data.undetected}</span>
          </div>
        </div>
      </div>

      {/* Detection Rate */}
      <div className="mt-3 pt-3 border-t border-cyber-600">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-400">Detection Rate</span>
          <span className="font-mono">
            {data.malicious + data.suspicious}/{total}
          </span>
        </div>
        <div className="h-2 bg-cyber-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon-red to-neon-orange"
            style={{
              width: `${((data.malicious + data.suspicious) / total) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Categories */}
      {data.categories.length > 0 && (
        <div className="mt-3 pt-3 border-t border-cyber-600">
          <span className="text-gray-400 text-sm block mb-2">
            Detected Categories:
          </span>
          <div className="flex flex-wrap gap-2">
            {data.categories.slice(0, 5).map((cat, i) => (
              <Badge key={i} text={cat} variant="danger" />
            ))}
          </div>
        </div>
      )}
    </ThreatCard>
  );
};

const VTIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
  </svg>
);
