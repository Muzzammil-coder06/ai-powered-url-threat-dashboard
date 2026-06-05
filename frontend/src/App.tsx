import React, { useState, useRef } from "react";
import { ThreatReport } from "./types";
import { scanURL } from "./services/api";
import { URLInput } from "./components/URLInput";
import { RiskGauge } from "./components/RiskGauge";
import { SummaryCard } from "./components/SummaryCard";
import { VirusTotalCard } from "./components/VirusTotalCard";
import { URLScanCard } from "./components/URLScanCard";
import { AbuseIPDBCard } from "./components/AbuseIPDBCard";
import { GeminiCard } from "./components/GeminiCard";
import { StaticAnalysisCard } from "./components/StaticAnalysisCard";
import { PicPurifyCard } from "./components/PicPurifyCard";

function App() {
  const [report, setReport] = useState<ThreatReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const clearInputRef = useRef<() => void>(() => {});

  const handleScan = async (url: string) => {
    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const result = await scanURL(url);
      setReport(result);
    } catch (err: any) {
      setError(
        err.response?.data?.error || "Failed to scan URL. Please try again."
      );
      console.error("Scan error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-blue/5 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neon-purple/10 via-transparent to-transparent" />

        <div className="relative max-w-7xl mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4 pb-2">
              URL Threat Intelligence
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              AI-powered security analysis combining VirusTotal, URLScan.io,
              AbuseIPDB, PicPurify, and Gemini AI for comprehensive threat
              detection
            </p>
          </div>

          {/* URL Input */}
          <URLInput
            onScan={handleScan}
            isLoading={isLoading}
            onClearRef={clearInputRef}
          />

          {/* Error Message */}
          {error && (
            <div className="mt-6 max-w-4xl mx-auto p-4 bg-neon-red/10 border border-neon-red/30 rounded-xl">
              <div className="flex items-center gap-3">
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
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-neon-red">{error}</span>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Results */}
      {report && (
        <main className="max-w-7xl mx-auto px-6 mt-8 space-y-8 animate-fadeIn">
          {/* Risk Score & Summary Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Risk Gauge */}
            <div className="cyber-card rounded-xl p-6 flex items-center justify-center">
              <RiskGauge
                score={report.overallRiskScore}
                riskLevel={report.riskLevel}
              />
            </div>

            {/* Summary */}
            <div className="lg:col-span-2">
              <SummaryCard report={report} />
            </div>
          </div>

          {/* AI Analysis - Full Width */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GeminiCard data={report.geminiAnalysis} />
            <StaticAnalysisCard data={report.staticAnalysis} />
          </div>

          {/* API Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <VirusTotalCard data={report.virusTotal} />
            <URLScanCard data={report.urlScan} />
            <AbuseIPDBCard data={report.abuseIPDB} />
            <PicPurifyCard data={report.picPurify} />
          </div>

          {/* Export/Actions */}
          <div className="flex justify-center gap-4 pt-4">
            <button
              onClick={() => {
                const dataStr = JSON.stringify(report, null, 2);
                const blob = new Blob([dataStr], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `threat-report-${new Date()
                  .toISOString()
                  .slice(0, 10)}.json`;
                a.click();
              }}
              className="px-6 py-2 bg-cyber-700 hover:bg-cyber-600 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                />
              </svg>
              Export Report
            </button>
            <button
              onClick={() => {
                setReport(null);
                clearInputRef.current();
              }}
              className="px-6 py-2 border border-cyber-600 hover:border-cyber-500 text-gray-400 hover:text-white rounded-lg transition-colors"
            >
              New Scan
            </button>
          </div>
        </main>
      )}

      {/* Empty State */}
      {!report && !isLoading && (
        <div className="max-w-4xl mx-auto px-6 mt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                icon: "🔍",
                title: "VirusTotal",
                desc: "70+ antivirus engines",
              },
              {
                icon: "📸",
                title: "URLScan.io",
                desc: "Visual scanning & analysis",
              },
              {
                icon: "🛡️",
                title: "AbuseIPDB",
                desc: "IP reputation database",
              },
              { icon: "🤖", title: "Gemini AI", desc: "AI threat assessment" },
            ].map((item, i) => (
              <div key={i} className="cyber-card rounded-xl p-4 text-center">
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="font-display font-semibold text-white text-sm">
                  {item.title}
                </div>
                <div className="text-gray-500 text-xs mt-1">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-16 text-center text-gray-600 text-sm">
        <p>URL Threat Intelligence Dashboard • Powered by AI</p>
      </footer>
    </div>
  );
}

export default App;
