import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

function loadEnvFile() {
  const envPaths = [
    resolve(process.cwd(), '.env'),
    resolve(process.env.HOME || '', '.okx', '.env'),
  ];
  for (const p of envPaths) {
    if (existsSync(p)) {
      const content = readFileSync(p, 'utf-8');
      for (const line of content.split('\n')) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx === -1) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (!process.env[key]) {
          process.env[key] = val;
        }
      }
      return;
    }
  }
}

export function getConfig(opts = {}) {
  loadEnvFile();
  return {
    apiKey: opts.apiKey || process.env.OKX_API_KEY || '',
    secretKey: opts.secretKey || process.env.OKX_SECRET_KEY || '',
    passphrase: opts.passphrase || process.env.OKX_PASSPHRASE || '',
    baseUrl: opts.baseUrl || process.env.OKX_BASE_URL || 'https://www.okx.com',
    simulated: opts.simulated || process.env.OKX_SIMULATED === '1' || false,
  };
}

export function requireAuth(config) {
  if (!config.apiKey || !config.secretKey || !config.passphrase) {
    console.error(JSON.stringify({
      error: 'Missing API credentials. Set OKX_API_KEY, OKX_SECRET_KEY, OKX_PASSPHRASE in .env or environment variables.',
    }));
    process.exit(1);
  }
}
