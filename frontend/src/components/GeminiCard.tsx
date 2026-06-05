import React from "react";
import { GeminiAnalysis } from "../types";
import { ThreatCard, Badge } from "./ThreatCard";

interface Props {
  data: GeminiAnalysis | null;
}

export const GeminiCard: React.FC<Props> = ({ data }) => {
  if (!data) {
    return (
      <ThreatCard
        title="AI Analysis (Gemini)"
        icon={<AIIcon />}
        color="purple"
        status="unavailable"
      >
        <></>
      </ThreatCard>
    );
  }

  const getCategoryVariant = (
    category: string
  ): "success" | "warning" | "danger" | "info" => {
    switch (category.toLowerCase()) {
      case "safe":
        return "success";
      case "suspicious":
        return "warning";
      case "phishing":
      case "malware":
      case "scam":
      case "defacement":
        return "danger";
      default:
        return "info";
    }
  };

  return (
    <ThreatCard title="AI Analysis (Gemini)" icon={<AIIcon />} color="purple">
      {/* Risk Score & Category */}
      <div className="flex items-center justify-between p-3 bg-gradient-to-r from-neon-purple/10 to-transparent rounded-lg mb-3">
        <div>
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">
            AI Risk Score
          </div>
          <div className="text-3xl font-display font-bold text-neon-purple">
            {data.riskScore}/100
          </div>
        </div>
        <div className="text-right">
          <Badge
            text={data.threatCategory}
            variant={getCategoryVariant(data.threatCategory)}
          />
          <div className="text-xs text-gray-400 mt-1">
            {data.confidence}% confidence
          </div>
        </div>
      </div>

      {/* AI Summary */}
      {data.summary && (
        <div className="p-3 bg-cyber-700 rounded-lg mb-3">
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-1">
            AI Summary
          </div>
          <p className="text-gray-200 text-sm leading-relaxed">
            {data.summary}
          </p>
        </div>
      )}

      {/* Brand Impersonation Warning */}
      {data.brandImpersonation && (
        <div className="flex items-center gap-2 p-2 bg-neon-red/10 border border-neon-red/30 rounded-lg mb-3">
          <svg
            className="w-5 h-5 text-neon-red flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
          <span className="text-neon-red text-sm font-medium">
            Brand Impersonation Detected!
          </span>
        </div>
      )}

      {/* Findings */}
      {data.findings.length > 0 && (
        <div className="mb-3">
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">
            Key Findings
          </div>
          <ul className="space-y-1">
            {data.findings.slice(0, 4).map((finding, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-neon-purple mt-1">•</span>
                <span className="text-gray-300">{finding}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Suspicious Elements */}
      {data.suspiciousElements.length > 0 && (
        <div className="mb-3 pt-3 border-t border-cyber-600">
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">
            Suspicious Elements
          </div>
          <div className="flex flex-wrap gap-1">
            {data.suspiciousElements.slice(0, 5).map((el, i) => (
              <Badge key={i} text={el} variant="warning" />
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {data.recommendations.length > 0 && (
        <div className="pt-3 border-t border-cyber-600">
          <div className="text-gray-400 text-xs uppercase tracking-wider mb-2">
            Recommendations
          </div>
          <ul className="space-y-1">
            {data.recommendations.slice(0, 3).map((rec, i) => (
              <li key={i} className="flex items-start gap-2 text-sm">
                <span className="text-neon-green mt-1">→</span>
                <span className="text-gray-300">{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ThreatCard>
  );
};

const AIIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  </svg>
);
