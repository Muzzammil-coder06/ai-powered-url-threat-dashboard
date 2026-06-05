import axios from "axios";
import {
  GeminiAnalysis,
  VirusTotalResult,
  URLScanResult,
  AbuseIPDBResult,
  PicPurifyResult,
} from "../types";

interface AnalysisContext {
  url: string;
  virusTotal: VirusTotalResult | null;
  urlScan: URLScanResult | null;
  abuseIPDB: AbuseIPDBResult | null;
  picPurify: PicPurifyResult | null;
}

export async function analyzeWithGemini(
  context: AnalysisContext
): Promise<GeminiAnalysis | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("Gemini API key not configured");
    return null;
  }

  try {
    const prompt = buildAnalysisPrompt(context);

    // Use direct API call with v1 endpoint
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-001:generateContent?key=${apiKey}`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
        timeout: 30000,
      }
    );

    const text = response.data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      console.error("No text in Gemini response");
      return null;
    }

    return parseGeminiResponse(text);
  } catch (error: any) {
    console.error("Gemini AI error:", error.response?.data || error.message);
    return null;
  }
}

function buildAnalysisPrompt(context: AnalysisContext): string {
  return `You are a cybersecurity expert analyzing a URL for potential threats. Analyze the following data and provide a comprehensive threat assessment.

URL: ${context.url}

=== VirusTotal Results ===
${
  context.virusTotal
    ? `
- Malicious detections: ${context.virusTotal.malicious}
- Suspicious detections: ${context.virusTotal.suspicious}
- Harmless: ${context.virusTotal.harmless}
- Categories detected: ${context.virusTotal.categories.join(", ") || "None"}
- Reputation score: ${context.virusTotal.reputation}
`
    : "Not available"
}

=== URLScan.io Results ===
${
  context.urlScan
    ? `
- Main domain: ${context.urlScan.mainDomain}
- Main IP: ${context.urlScan.mainIP}
- Country: ${context.urlScan.country}
- Contacted IPs: ${context.urlScan.contactedIPs}
- Countries involved: ${context.urlScan.countries.join(", ") || "None"}
- Technologies: ${context.urlScan.technologies.join(", ") || "Unknown"}
`
    : "Not available"
}

=== AbuseIPDB Results ===
${
  context.abuseIPDB
    ? `
- IP Address: ${context.abuseIPDB.ipAddress}
- Abuse Confidence Score: ${context.abuseIPDB.abuseConfidenceScore}%
- Total Reports: ${context.abuseIPDB.totalReports}
- ISP: ${context.abuseIPDB.isp}
- Usage Type: ${context.abuseIPDB.usageType}
- Is Whitelisted: ${context.abuseIPDB.isWhitelisted}
`
    : "Not available"
}

=== Image Content Analysis (PicPurify) ===
${
  context.picPurify
    ? `
- NSFW Content: ${context.picPurify.isNSFW}
- Violent Content: ${context.picPurify.isViolent}
- Hateful Content: ${context.picPurify.isHateful}
- Categories: ${context.picPurify.categories.join(", ")}
- Confidence: ${(context.picPurify.confidence * 100).toFixed(1)}%
`
    : "Not available"
}

Based on all available data, provide your analysis in EXACTLY this JSON format:
{
  "riskScore": <number 0-100>,
  "threatCategory": "<phishing|malware|defacement|scam|safe|suspicious|unknown>",
  "confidence": <number 0-100>,
  "summary": "<A 2-3 sentence comprehensive summary of the URL's safety, what was found, and the overall threat level>",
  "findings": ["<finding1>", "<finding2>", ...],
  "recommendations": ["<recommendation1>", "<recommendation2>", ...],
  "brandImpersonation": <true|false>,
  "suspiciousElements": ["<element1>", "<element2>", ...]
}

Consider:
1. Phishing indicators: suspicious domain, brand impersonation, login forms
2. Malware indicators: malicious detections, suspicious file downloads
3. Scam indicators: too-good-to-be-true offers, urgency tactics
4. Technical indicators: IP reputation, hosting location, SSL issues
5. Content indicators: inappropriate images, deceptive content

Respond ONLY with the JSON object, no additional text.`;
}

function parseGeminiResponse(text: string): GeminiAnalysis {
  try {
    // Try to extract JSON from the response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const parsed = JSON.parse(jsonMatch[0]);
      return {
        riskScore: Math.min(100, Math.max(0, parsed.riskScore || 50)),
        threatCategory: parsed.threatCategory || "unknown",
        confidence: Math.min(100, Math.max(0, parsed.confidence || 50)),
        summary: parsed.summary || "Analysis completed.",
        findings: Array.isArray(parsed.findings) ? parsed.findings : [],
        recommendations: Array.isArray(parsed.recommendations)
          ? parsed.recommendations
          : [],
        brandImpersonation: Boolean(parsed.brandImpersonation),
        suspiciousElements: Array.isArray(parsed.suspiciousElements)
          ? parsed.suspiciousElements
          : [],
      };
    }
  } catch (parseError) {
    console.error("Failed to parse Gemini response:", parseError);
  }

  // Return default analysis if parsing fails
  return {
    riskScore: 50,
    threatCategory: "unknown",
    confidence: 30,
    summary:
      "Unable to complete full AI analysis. Manual review is recommended.",
    findings: ["Unable to complete full AI analysis"],
    recommendations: ["Manual review recommended"],
    brandImpersonation: false,
    suspiciousElements: [],
  };
}
