import axios from "axios";
import { URLScanResult } from "../types";

const URLSCAN_API_BASE = "https://urlscan.io/api/v1";

export async function analyzeWithURLScan(
  url: string
): Promise<URLScanResult | null> {
  const apiKey = process.env.URLSCAN_API_KEY;
  if (!apiKey) {
    console.warn("URLScan.io API key not configured");
    return null;
  }

  try {
    // Submit URL for scanning
    const submitResponse = await axios.post(
      `${URLSCAN_API_BASE}/scan/`,
      { url, visibility: "public" },
      {
        headers: {
          "API-Key": apiKey,
          "Content-Type": "application/json",
        },
      }
    );

    const uuid = submitResponse.data.uuid;

    // Wait for scan to complete (poll every 5 seconds, max 60 seconds)
    let result = null;
    for (let i = 0; i < 12; i++) {
      await new Promise((resolve) => setTimeout(resolve, 5000));

      try {
        const resultResponse = await axios.get(
          `${URLSCAN_API_BASE}/result/${uuid}/`
        );
        result = resultResponse.data;
        break;
      } catch (err: any) {
        if (err.response?.status !== 404) throw err;
        // Still processing, continue waiting
      }
    }

    if (!result) {
      return {
        uuid,
        screenshotUrl: `https://urlscan.io/screenshots/${uuid}.png`,
        mainDomain: new URL(url).hostname,
        mainIP: "Pending...",
        country: "Unknown",
        city: "Unknown",
        contactedIPs: 0,
        countries: [],
        technologies: [],
        certificates: [],
      };
    }

    // Extract data from result
    const page = result.page || {};
    const lists = result.lists || {};
    const meta = result.meta || {};

    const countries: string[] = [...new Set(lists.countries || [])] as string[];
    const ips = lists.ips || [];

    // Extract certificates
    const certificates = (result.lists?.certificates || []).map(
      (cert: any) => ({
        issuer: cert.issuer || "Unknown",
        validFrom: cert.validFrom || "",
        validTo: cert.validTo || "",
        subject: cert.subject || "",
      })
    );

    return {
      uuid,
      screenshotUrl: `https://urlscan.io/screenshots/${uuid}.png`,
      mainDomain: page.domain || new URL(url).hostname,
      mainIP: page.ip || "Unknown",
      country: page.country || "Unknown",
      city: page.city || "Unknown",
      contactedIPs: ips.length,
      countries,
      technologies: meta.processors?.technologies || [],
      certificates,
    };
  } catch (error: any) {
    console.error("URLScan.io API error:", error.message);
    return null;
  }
}
