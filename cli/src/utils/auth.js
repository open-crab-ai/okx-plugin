import crypto from 'node:crypto';

export function createSignature(timestamp, method, requestPath, body, secretKey) {
  const prehash = timestamp + method.toUpperCase() + requestPath + (body || '');
  const hmac = crypto.createHmac('sha256', secretKey);
  hmac.update(prehash);
  return hmac.digest('base64');
}

export function getTimestamp() {
  return new Date().toISOString();
}

export function buildHeaders(method, requestPath, body, config) {
  const timestamp = getTimestamp();
  const sign = createSignature(timestamp, method, requestPath, body, config.secretKey);
  const headers = {
    'OK-ACCESS-KEY': config.apiKey,
    'OK-ACCESS-SIGN': sign,
    'OK-ACCESS-TIMESTAMP': timestamp,
    'OK-ACCESS-PASSPHRASE': config.passphrase,
    'Content-Type': 'application/json',
  };
  if (config.simulated) {
    headers['x-simulated-trading'] = '1';
  }
  return headers;
}
