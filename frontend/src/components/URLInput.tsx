import React, { useState, useEffect } from "react";

interface URLInputProps {
  onScan: (url: string) => void;
  isLoading: boolean;
  onClearRef?: React.MutableRefObject<() => void>;
}

export const URLInput: React.FC<URLInputProps> = ({
  onScan,
  isLoading,
  onClearRef,
}) => {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (onClearRef) {
      onClearRef.current = () => {
        setUrl("");
        setError("");
      };
    }
  }, [onClearRef]);

  const validateURL = (input: string): boolean => {
    try {
      new URL(input);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!url.trim()) {
      setError("Please enter a URL");
      return;
    }

    let processedUrl = url.trim();
    if (
      !processedUrl.startsWith("http://") &&
      !processedUrl.startsWith("https://")
    ) {
      processedUrl = "https://" + processedUrl;
    }

    if (!validateURL(processedUrl)) {
      setError("Please enter a valid URL");
      return;
    }

    onScan(processedUrl);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="cyber-card rounded-2xl p-2 glow-blue">
          <div className="flex items-center gap-3">
            {/* Shield Icon */}
            <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br from-neon-green/20 to-neon-blue/20 flex items-center justify-center border border-neon-green/30">
              <svg
                className="w-7 h-7 text-neon-green"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>

            {/* Input Field */}
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Enter URL to analyze (e.g., https://example.com)"
              className="flex-1 bg-transparent text-lg text-white placeholder-gray-500 outline-none font-mono"
              disabled={isLoading}
            />

            {/* Scan Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`
                flex-shrink-0 px-8 py-3 rounded-xl font-display font-bold text-sm uppercase tracking-wider
                transition-all duration-300 ease-out
                ${
                  isLoading
                    ? "bg-cyber-600 text-gray-400 cursor-not-allowed"
                    : "bg-gradient-to-r from-neon-green to-neon-blue text-cyber-900 hover:shadow-lg hover:shadow-neon-green/30 hover:scale-105"
                }
              `}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  <span>Scanning...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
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
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <span>Analyze</span>
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-3 text-neon-red text-sm flex items-center gap-2">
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
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            {error}
          </div>
        )}
      </form>

      {/* Loading Progress */}
      {isLoading && (
        <div className="mt-6 cyber-card rounded-xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-sm text-gray-400">
              Analyzing URL across multiple threat intelligence sources...
            </span>
          </div>
          <div className="h-1 bg-cyber-700 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-neon-green to-neon-blue scanning-effect" />
          </div>
        </div>
      )}
    </div>
  );
};
