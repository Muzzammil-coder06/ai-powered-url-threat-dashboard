// ============================================
// Type Definitions for Threat Intelligence
// ============================================

export interface VirusTotalResult {
  malicious: number;
  suspicious: number;
  harmless: number;
  undetected: number;
  categories: string[];
  lastAnalysisDate: string;
  reputation: number;
}

export interface URLScanResult {
  uuid: string;
  screenshotUrl: string;
  mainDomain: string;
  mainIP: string;
  country: string;
  city: string;
  contactedIPs: number;
  countries: string[];
  technologies: string[];
  certificates: CertificateInfo[];
}

export interface CertificateInfo {
  issuer: string;
  validFrom: string;
  validTo: string;
  subject: string;
}

export interface AbuseIPDBResult {
  ipAddress: string;
  domain: string;
  abuseConfidenceScore: number;
  totalReports: number;
  countryCode: string;
  isp: string;
  usageType: string;
  isWhitelisted: boolean;
  lastReportedAt: string;
}

export interface PicPurifyResult {
  isNSFW: boolean;
  isViolent: boolean;
  isHateful: boolean;
  confidence: number;
  categories: string[];
}

export interface GeminiAnalysis {
  riskScore: number;
  threatCategory: string;
  confidence: number;
  summary: string;
  findings: string[];
  recommendations: string[];
  brandImpersonation: boolean;
  suspiciousElements: string[];
}

export interface StaticAnalysis {
  dnsRecords: DNSRecord[];
  whoisData: WhoisData | null;
  sslInfo: SSLInfo | null;
  headers: Record<string, string>;
}

export interface DNSRecord {
  type: string;
  value: string;
}

export interface WhoisData {
  registrar: string;
  createdDate: string;
  expiresDate: string;
  registrant: string;
}

export interface SSLInfo {
  issuer: string;
  validFrom: string;
  validTo: string;
  protocol: string;
}

export interface ThreatReport {
  url: string;
  scanDate: string;
  overallRiskScore: number;
  riskLevel: "low" | "medium" | "high" | "critical";
  staticAnalysis: StaticAnalysis;
  virusTotal: VirusTotalResult | null;
  urlScan: URLScanResult | null;
  abuseIPDB: AbuseIPDBResult | null;
  picPurify: PicPurifyResult | null;
  geminiAnalysis: GeminiAnalysis | null;
  summary: string;
}

export interface APIError {
  service: string;
  message: string;
  code?: number;
}
