import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

/**
 * Substrate API Route
 * Exposes the shared filesystem substrate to the browser client.
 * Projects latest result values into a single JSON feed.
 */

const SUBSTRATE_DIR = '/Users/moe/Documents/nirholas/data/intents/results';
const AUDIT_DIR = '/Users/moe/Documents/nirholas/data/intents/audit';

export async function GET() {
  try {
    const results: Record<string, any> = {};
    const audit: any[] = [];

    // 1. Current Price Substrate
    if (fs.existsSync(SUBSTRATE_DIR)) {
      const files = fs.readdirSync(SUBSTRATE_DIR);
      const sortedFiles = files
        .filter(f => f.endsWith('.json'))
        .map(name => ({
          name,
          time: fs.statSync(path.join(SUBSTRATE_DIR, name)).mtime.getTime()
        }))
        .sort((a, b) => b.time - a.time)
        .slice(0, 50);

      for (const file of sortedFiles) {
        try {
          const content = fs.readFileSync(path.join(SUBSTRATE_DIR, file.name), 'utf8');
          const data = JSON.parse(content);
          if (data.success && data.value) {
            if (typeof data.value === 'object') {
              Object.entries(data.value).forEach(([coinId, priceInfo]: [string, any]) => {
                results[coinId] = {
                  price: priceInfo.usd || priceInfo,
                  lastUpdate: data.epochalTimestamp
                };
              });
            }
          }
        } catch (e) {}
      }
    }

    // 2. Strategic Audit Substrate
    if (fs.existsSync(AUDIT_DIR)) {
      const auditFiles = fs.readdirSync(AUDIT_DIR);
      const sortedAudit = auditFiles
        .filter(f => f.endsWith('.json'))
        .map(name => ({
          name,
          time: fs.statSync(path.join(AUDIT_DIR, name)).mtime.getTime()
        }))
        .sort((a, b) => b.time - a.time)
        .slice(0, 50);

      for (const file of sortedAudit) {
        try {
          const content = fs.readFileSync(path.join(AUDIT_DIR, file.name), 'utf8');
          const data = JSON.parse(content);
          audit.push(data);
        } catch (e) {}
      }
    }

    return NextResponse.json({ 
        prices: results,
        audit: audit
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
