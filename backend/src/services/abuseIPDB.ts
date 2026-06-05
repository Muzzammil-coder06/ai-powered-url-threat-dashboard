import axios from 'axios';
import dns from 'dns';
import { promisify } from 'util';
import { AbuseIPDBResult } from '../types';

const ABUSEIPDB_API_BASE = 'https://api.abuseipdb.com/api/v2';
const dnsLookup = promisify(dns.lookup);

export async function analyzeWithAbuseIPDB(url: string): Promise<AbuseIPDBResult | null> {
  const apiKey = process.env.ABUSEIPDB_API_KEY;
  if (!apiKey) {
    console.warn('AbuseIPDB API key not configured');
    return null;
  }

  try {
    // Extract domain from URL
    const domain = new URL(url).hostname;
    
    // Resolve domain to IP
    let ipAddress: string;
    try {
      const result = await dnsLookup(domain);
      ipAddress = result.address;
    } catch (dnsError) {
      console.error('DNS resolution failed:', dnsError);
      return null;
    }

    // Check IP with AbuseIPDB
    const response = await axios.get(`${ABUSEIPDB_API_BASE}/check`, {
      params: {
        ipAddress,
        maxAgeInDays: 90,
        verbose: true
      },
      headers: {
        'Key': apiKey,
        'Accept': 'application/json'
      }
    });

    const data = response.data.data;

    return {
      ipAddress: data.ipAddress,
      domain,
      abuseConfidenceScore: data.abuseConfidenceScore || 0,
      totalReports: data.totalReports || 0,
      countryCode: data.countryCode || 'Unknown',
      isp: data.isp || 'Unknown',
      usageType: data.usageType || 'Unknown',
      isWhitelisted: data.isWhitelisted || false,
      lastReportedAt: data.lastReportedAt || ''
    };
  } catch (error: any) {
    console.error('AbuseIPDB API error:', error.message);
    return null;
  }
}

