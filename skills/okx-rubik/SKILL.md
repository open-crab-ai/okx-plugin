---
name: okx-rubik
description: "Use this skill when users want trading big data analytics: open interest history, taker buy/sell volume, margin loan ratio, long/short ratios (top traders and overall), contract OI and volume, option OI and volume, put/call ratios. No authentication required. For real-time market data, use okx-market."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#trading-statistics"
---

# OKX Trading Big Data (Rubik) CLI

15 commands for trading analytics and big data. No authentication required.

## Commands

### Get Supported Coins
```bash
okx rubik support-coin
```

### Get Open Interest History
```bash
okx rubik open-interest-history --instId BTC-USDT-SWAP --period 1D
```

### Get Taker Volume (Spot)
```bash
okx rubik taker-volume --ccy BTC --instType SPOT --period 1D
```

### Get Taker Volume (Contract)
```bash
okx rubik taker-volume-contract --instId BTC-USDT-SWAP --period 1D
```

### Get Margin Loan Ratio
```bash
okx rubik margin-loan-ratio --ccy BTC --period 1D
```

### Get Top Trader Long/Short Account Ratio
```bash
okx rubik long-short-account-ratio-top --instId BTC-USDT-SWAP --period 1D
```

### Get Top Trader Long/Short Position Ratio
```bash
okx rubik long-short-position-ratio-top --instId BTC-USDT-SWAP --period 1D
```

### Get Long/Short Account Ratio
```bash
okx rubik long-short-account-ratio --instId BTC-USDT-SWAP --period 1D
```

### Get Contracts OI and Volume
```bash
okx rubik open-interest-volume --ccy BTC --period 1D
```

### Get Option OI and Volume
```bash
okx rubik option-open-interest-volume --ccy BTC
```

### Get Put/Call OI Volume Ratio
```bash
okx rubik option-oi-volume-ratio --ccy BTC
```

### Get OI and Volume by Expiry
```bash
okx rubik option-oi-volume-expiry --ccy BTC
```

### Get OI and Volume by Strike
```bash
okx rubik option-oi-volume-strike --ccy BTC --expTime 20250808
```

### Get Put/Call Taker Block Volume
```bash
okx rubik option-taker-block-volume --ccy BTC
```
