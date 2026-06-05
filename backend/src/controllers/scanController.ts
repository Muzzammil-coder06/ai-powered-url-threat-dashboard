import { Request, Response } from "express";
import { analyzeWithVirusTotal } from "../services/virusTotal";
import { analyzeWithURLScan } from "../services/urlScan";
import { analyzeWithAbuseIPDB } from "../services/abuseIPDB";
import { analyzeWithPicPurify } from "../services/picPurify";
import { analyzeWithGemini } from "../services/geminiAI";
import { performStaticAnalysis } from "../services/staticAnalysis";
import {
  ThreatReport,
  GeminiAnalysis,
  VirusTotalResult,
  URLScanResult,
  AbuseIPDBResult,
  PicPurifyResult,
  StaticAnalysis,
} from "../types";

interface FallbackContext {
  url: string;
  virusTotal: VirusTotalResult | null;
  urlScan: URLScanResult | null;
  abuseIPDB: AbuseIPDBResult | null;
  picPurify: PicPurifyResult | null;
  staticAnalysis: StaticAnalysis;
  riskScore: number;
}

function generateFallbackAnalysis(context: FallbackContext): GeminiAnalysis {
  const {
    url,
    virusTotal,
    urlScan,
    abuseIPDB,
    picPurify,
    staticAnalysis,
    riskScore,
  } = context;
  const findings: string[] = [];
  const recommendations: string[] = [];
  const suspiciousElements: string[] = [];
  let threatCategory = "unknown";
  let summary = "";

  // Determine threat category based on available data
  if (virusTotal && virusTotal.malicious > 0) {
    threatCategory = "malware";
    findings.push(
      `${virusTotal.malicious} antivirus engines flagged this URL as malicious`
    );
    suspiciousElements.push("Malicious detections from VirusTotal");
  } else if (virusTotal && virusTotal.suspicious > 0) {
    threatCategory = "suspicious";
    findings.push(
      `${virusTotal.suspicious} engines flagged this as suspicious`
    );
    suspiciousElements.push("Suspicious activity detected");
  }

  if (abuseIPDB && abuseIPDB.abuseConfidenceScore > 50) {
    threatCategory =
      threatCategory === "unknown" ? "suspicious" : threatCategory;
    findings.push(
      `IP address has ${abuseIPDB.abuseConfidenceScore}% abuse confidence with ${abuseIPDB.totalReports} reports`
    );
    suspiciousElements.push("High abuse confidence score");
  }

  if (
    picPurify &&
    (picPurify.isNSFW || picPurify.isViolent || picPurify.isHateful)
  ) {
    findings.push("Inappropriate or harmful content detected in images");
    if (picPurify.isNSFW) suspiciousElements.push("NSFW content");
    if (picPurify.isViolent) suspiciousElements.push("Violent content");
    if (picPurify.isHateful) suspiciousElements.push("Hateful content");
  }

  // Check SSL certificate
  if (staticAnalysis.sslInfo) {
    const validTo = new Date(staticAnalysis.sslInfo.validTo);
    const now = new Date();
    if (validTo < now) {
      findings.push("SSL certificate has expired");
      suspiciousElements.push("Expired SSL certificate");
    } else if (validTo.getTime() - now.getTime() < 30 * 24 * 60 * 60 * 1000) {
      findings.push("SSL certificate expires soon");
    }
  } else {
    findings.push("No SSL certificate found (HTTP only)");
    suspiciousElements.push("No HTTPS encryption");
  }

  // Check DNS records
  if (staticAnalysis.dnsRecords.length === 0) {
    findings.push("No DNS records found");
    suspiciousElements.push("DNS resolution issues");
  }

  // Generate summary based on risk score
  if (riskScore < 20) {
    summary = `Based on analysis from multiple security sources, this URL appears relatively safe to visit. The risk score of ${riskScore}/100 indicates low threat levels. However, always exercise caution when visiting unfamiliar websites.`;
    recommendations.push("You can visit this URL, but remain cautious");
    recommendations.push(
      "Verify the website is legitimate before entering any credentials"
    );
    recommendations.push(
      "Check for HTTPS encryption before submitting sensitive information"
    );
  } else {
    summary = `⚠️ WARNING: This URL has been flagged with a risk score of ${riskScore}/100, indicating potential security threats. It is NOT recommended to visit this URL without proper security measures.`;

    if (virusTotal && virusTotal.malicious > 0) {
      summary += ` VirusTotal detected ${virusTotal.malicious} malicious flags from antivirus engines.`;
    }

    if (abuseIPDB && abuseIPDB.abuseConfidenceScore > 0) {
      summary += ` The IP address has ${abuseIPDB.totalReports} abuse reports with ${abuseIPDB.abuseConfidenceScore}% confidence.`;
    }

    if (urlScan) {
      summary += ` The website is hosted in ${urlScan.country} and contacted ${urlScan.contactedIPs} different IP addresses.`;
    }

    recommendations.push(
      "⚠️ DO NOT visit this URL without proper security measures"
    );
    recommendations.push(
      "Avoid entering any personal information or credentials"
    );
    recommendations.push(
      "Use a virtual machine or isolated browser if you must access it"
    );
    recommendations.push("Report suspicious activity to relevant authorities");

    if (virusTotal && virusTotal.malicious > 0) {
      recommendations.push(
        "Multiple antivirus engines flagged this as malicious - avoid at all costs"
      );
    }
  }

  // Add general recommendations
  if (findings.length === 0) {
    findings.push("Limited threat intelligence data available");
  }

  return {
    riskScore: riskScore,
    threatCategory: threatCategory,
    confidence: 70, // Medium confidence for fallback analysis
    summary: summary,
    findings: findings,
    recommendations: recommendations,
    brandImpersonation: false,
    suspiciousElements:
      suspiciousElements.length > 0
        ? suspiciousElements
        : ["No specific suspicious elements detected"],
  };
}

export async function scanURL(req: Request, res: Response) {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  // Validate URL format
  try {
    new URL(url);
  } catch {
    return res.status(400).json({ error: "Invalid URL format" });
  }

  try {
    console.log(`Starting scan for: ${url}`);

    // Run all analyses in parallel for speed
    const [staticAnalysis, virusTotal, urlScan, abuseIPDB] = await Promise.all([
      performStaticAnalysis(url),
      analyzeWithVirusTotal(url),
      analyzeWithURLScan(url),
      analyzeWithAbuseIPDB(url),
    ]);

    // Analyze screenshot if available from URLScan
    let picPurify = null;
    if (urlScan?.screenshotUrl) {
      picPurify = await analyzeWithPicPurify(urlScan.screenshotUrl);
    }

    // Run AI analysis with all gathered data
    let geminiAnalysis = await analyzeWithGemini({
      url,
      virusTotal,
      urlScan,
      abuseIPDB,
      picPurify,
    });

    // Calculate preliminary risk score (without Gemini) for fallback
    const preliminaryRiskScore = calculateOverallRisk(
      virusTotal,
      urlScan,
      abuseIPDB,
      picPurify,
      null
    );

    // If Gemini fails, generate fallback analysis
    if (!geminiAnalysis) {
      geminiAnalysis = generateFallbackAnalysis({
        url,
        virusTotal,
        urlScan,
        abuseIPDB,
        picPurify,
        staticAnalysis,
        riskScore: preliminaryRiskScore,
      });
    }

    // Calculate overall risk score (now with Gemini or fallback)
    const overallRiskScore = calculateOverallRisk(
      virusTotal,
      urlScan,
      abuseIPDB,
      picPurify,
      geminiAnalysis
    );
    const riskLevel = getRiskLevel(overallRiskScore);

    // Generate summary
    const summary = generateSummary(
      url,
      overallRiskScore,
      riskLevel,
      virusTotal,
      abuseIPDB,
      geminiAnalysis
    );

    const report: ThreatReport = {
      url,
      scanDate: new Date().toISOString(),
      overallRiskScore,
      riskLevel,
      staticAnalysis,
      virusTotal,
      urlScan,
      abuseIPDB,
      picPurify,
      geminiAnalysis,
      summary,
    };

    console.log(
      `Scan completed for: ${url} - Risk: ${riskLevel} (${overallRiskScore})`
    );
    res.json(report);
  } catch (error: any) {
    console.error("Scan error:", error);
    res.status(500).json({ error: "Scan failed", message: error.message });
  }
}

function calculateOverallRisk(
  virusTotal: any,
  urlScan: any,
  abuseIPDB: any,
  picPurify: any,
  gemini: any
): number {
  let score = 0;
  let factors = 0;

  // VirusTotal contribution (0-100)
  if (virusTotal) {
    const vtScore = Math.min(
      100,
      virusTotal.malicious * 10 + virusTotal.suspicious * 5
    );
    score += vtScore;
    factors++;
  }

  // AbuseIPDB contribution
  if (abuseIPDB) {
    score += abuseIPDB.abuseConfidenceScore;
    factors++;
  }

  // PicPurify contribution
  if (picPurify) {
    let picScore = 0;
    if (picPurify.isNSFW) picScore += 30;
    if (picPurify.isViolent) picScore += 40;
    if (picPurify.isHateful) picScore += 50;
    score += Math.min(100, picScore);
    factors++;
  }

  // Gemini AI contribution (weighted higher)
  if (gemini) {
    score += gemini.riskScore * 1.5; // Weight AI analysis higher
    factors += 1.5;
  }

  return factors > 0 ? Math.round(score / factors) : 0;
}

function getRiskLevel(score: number): "low" | "medium" | "high" | "critical" {
  if (score >= 75) return "critical";
  if (score >= 50) return "high";
  if (score >= 25) return "medium";
  return "low";
}

function generateSummary(
  url: string,
  riskScore: number,
  riskLevel: string,
  virusTotal: any,
  abuseIPDB: any,
  gemini: any
): string {
  const parts: string[] = [];

  parts.push(
    `URL "${
      new URL(url).hostname
    }" has been analyzed with a ${riskLevel.toUpperCase()} risk score of ${riskScore}/100.`
  );

  if (virusTotal && virusTotal.malicious > 0) {
    parts.push(`VirusTotal detected ${virusTotal.malicious} malicious flags.`);
  }

  if (abuseIPDB && abuseIPDB.totalReports > 0) {
    parts.push(
      `The IP has ${abuseIPDB.totalReports} abuse reports with ${abuseIPDB.abuseConfidenceScore}% confidence.`
    );
  }

  if (gemini) {
    parts.push(
      `AI analysis categorizes this as "${gemini.threatCategory}" with ${gemini.confidence}% confidence.`
    );
    if (gemini.brandImpersonation) {
      parts.push("⚠️ Brand impersonation detected!");
    }
  }

  return parts.join(" ");
}

export async function getHealth(req: Request, res: Response) {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    services: {
      virusTotal: !!process.env.VIRUSTOTAL_API_KEY,
      urlScan: !!process.env.URLSCAN_API_KEY,
      abuseIPDB: !!process.env.ABUSEIPDB_API_KEY,
      picPurify: !!process.env.PICPURIFY_API_KEY,
      gemini: !!process.env.GEMINI_API_KEY,
    },
  });
}
