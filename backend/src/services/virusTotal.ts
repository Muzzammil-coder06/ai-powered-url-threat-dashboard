import axios from 'axios';
import { VirusTotalResult } from '../types';

const VT_API_BASE = 'https://www.virustotal.com/api/v3';

export async function analyzeWithVirusTotal(url: string): Promise<VirusTotalResult | null> {
  const apiKey = process.env.VIRUSTOTAL_API_KEY;
  if (!apiKey) {
    console.warn('VirusTotal API key not configured');
    return null;
  }

  try {
    // First, submit URL for scanning
    const encodedUrl = Buffer.from(url).toString('base64').replace(/=/g, '');
    
    // Get URL report
    const response = await axios.get(`${VT_API_BASE}/urls/${encodedUrl}`, {
      headers: { 'x-apikey': apiKey }
    });

    const data = response.data.data;
    const stats = data.attributes.last_analysis_stats;
    const results = data.attributes.last_analysis_results;

    // Extract categories from engines that detected threats
    const categories: string[] = [];
    for (const engine of Object.values(results) as any[]) {
      if (engine.category === 'malicious' || engine.category === 'suspicious') {
        if (engine.result && !categories.includes(engine.result)) {
          categories.push(engine.result);
        }
      }
    }

    return {
      malicious: stats.malicious || 0,
      suspicious: stats.suspicious || 0,
      harmless: stats.harmless || 0,
      undetected: stats.undetected || 0,
      categories: categories.slice(0, 10), // Top 10 categories
      lastAnalysisDate: data.attributes.last_analysis_date 
        ? new Date(data.attributes.last_analysis_date * 1000).toISOString()
        : new Date().toISOString(),
      reputation: data.attributes.reputation || 0
    };
  } catch (error: any) {
    // If URL not found, submit for scanning
    if (error.response?.status === 404) {
      try {
        await axios.post(`${VT_API_BASE}/urls`, 
          `url=${encodeURIComponent(url)}`,
          {
            headers: {
              'x-apikey': apiKey,
              'Content-Type': 'application/x-www-form-urlencoded'
            }
          }
        );
        // Return pending status
        return {
          malicious: 0,
          suspicious: 0,
          harmless: 0,
          undetected: 0,
          categories: ['Scan pending...'],
          lastAnalysisDate: new Date().toISOString(),
          reputation: 0
        };
      } catch (submitError) {
        console.error('VirusTotal submit error:', submitError);
      }
    }
    console.error('VirusTotal API error:', error.message);
    return null;
  }
}

