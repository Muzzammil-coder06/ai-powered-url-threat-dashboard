import dns from 'dns';
import https from 'https';
import http from 'http';
import { promisify } from 'util';
import { StaticAnalysis, DNSRecord } from '../types';

const dnsResolve4 = promisify(dns.resolve4);
const dnsResolve6 = promisify(dns.resolve6);
const dnsResolveMx = promisify(dns.resolveMx);
const dnsResolveTxt = promisify(dns.resolveTxt);
const dnsResolveNs = promisify(dns.resolveNs);

export async function performStaticAnalysis(url: string): Promise<StaticAnalysis> {
  const urlObj = new URL(url);
  const hostname = urlObj.hostname;

  const [dnsRecords, headers, sslInfo] = await Promise.all([
    getDNSRecords(hostname),
    getHTTPHeaders(url),
    getSSLInfo(url)
  ]);

  return {
    dnsRecords,
    whoisData: null, // Would require external WHOIS API
    sslInfo,
    headers
  };
}

async function getDNSRecords(hostname: string): Promise<DNSRecord[]> {
  const records: DNSRecord[] = [];

  try {
    const ipv4 = await dnsResolve4(hostname).catch(() => []);
    ipv4.forEach(ip => records.push({ type: 'A', value: ip }));

    const ipv6 = await dnsResolve6(hostname).catch(() => []);
    ipv6.forEach(ip => records.push({ type: 'AAAA', value: ip }));

    const mx = await dnsResolveMx(hostname).catch(() => []);
    mx.forEach(record => records.push({ type: 'MX', value: `${record.priority} ${record.exchange}` }));

    const txt = await dnsResolveTxt(hostname).catch(() => []);
    txt.forEach(record => records.push({ type: 'TXT', value: record.join(' ') }));

    const ns = await dnsResolveNs(hostname).catch(() => []);
    ns.forEach(record => records.push({ type: 'NS', value: record }));
  } catch (error) {
    console.error('DNS resolution error:', error);
  }

  return records;
}

async function getHTTPHeaders(url: string): Promise<Record<string, string>> {
  return new Promise((resolve) => {
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.request(url, { method: 'HEAD', timeout: 10000 }, (res) => {
      const headers: Record<string, string> = {};
      for (const [key, value] of Object.entries(res.headers)) {
        if (typeof value === 'string') {
          headers[key] = value;
        } else if (Array.isArray(value)) {
          headers[key] = value.join(', ');
        }
      }
      resolve(headers);
    });

    req.on('error', () => resolve({}));
    req.on('timeout', () => {
      req.destroy();
      resolve({});
    });
    req.end();
  });
}

async function getSSLInfo(url: string): Promise<{ issuer: string; validFrom: string; validTo: string; protocol: string } | null> {
  if (!url.startsWith('https')) return null;

  return new Promise((resolve) => {
    const urlObj = new URL(url);
    
    const req = https.request({
      hostname: urlObj.hostname,
      port: 443,
      method: 'HEAD',
      timeout: 10000
    }, (res) => {
      const socket = res.socket as any;
      if (socket.getPeerCertificate) {
        const cert = socket.getPeerCertificate();
        if (cert && cert.issuer) {
          resolve({
            issuer: cert.issuer.O || cert.issuer.CN || 'Unknown',
            validFrom: cert.valid_from || '',
            validTo: cert.valid_to || '',
            protocol: socket.getProtocol?.() || 'TLS'
          });
          return;
        }
      }
      resolve(null);
    });

    req.on('error', () => resolve(null));
    req.on('timeout', () => {
      req.destroy();
      resolve(null);
    });
    req.end();
  });
}

