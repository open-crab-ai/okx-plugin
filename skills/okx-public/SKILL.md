---
name: okx-public
description: "Use this skill when users need public reference data: instrument listings, funding rates, open interest, price limits, mark prices, delivery/exercise history, option summaries, position tiers, insurance fund, contract-coin conversion, tick bands, premium history, economic calendar, or system time. No authentication required. For real-time prices/candles, use okx-market."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#public-data"
---

# OKX Public Data CLI

20+ commands for public reference data. No authentication required.

## Pre-flight Checks

1. **Confirm installed**: Run `which okx`. If not found: `npm install -g okx-trader-cli`
2. **No auth needed** for all public data commands.

## Skill Routing

- For real-time prices/candles/order book → use `okx-market`
- For account info → use `okx-account`
- For order placement → use `okx-trade`
- For trading analytics → use `okx-rubik`

## Commands

### Get Instruments
```bash
okx public instruments --instType SPOT
okx public instruments --instType SWAP --uly BTC-USDT
okx public instruments --instType OPTION --instFamily BTC-USD
okx public instruments --instType FUTURES --instId BTC-USDT-250808
```

### Get Funding Rate
```bash
okx public funding-rate --instId BTC-USDT-SWAP
okx public funding-rate --instId ETH-USDT-SWAP
```

### Get Funding Rate History
```bash
okx public funding-rate-history --instId BTC-USDT-SWAP --limit 100
```

### Get Open Interest
```bash
okx public open-interest --instType SWAP
okx public open-interest --instType SWAP --instId BTC-USDT-SWAP
okx public open-interest --instType OPTION --instFamily BTC-USD
```

### Get Price Limit
```bash
okx public price-limit --instId BTC-USDT-SWAP
```

### Get Mark Price
```bash
okx public mark-price --instType SWAP
okx public mark-price --instType SWAP --instId BTC-USDT-SWAP
```

### Get Estimated Delivery/Exercise Price
```bash
okx public estimated-price --instId BTC-USD-250808
```

### Get Delivery/Exercise History
```bash
okx public delivery-exercise-history --instType FUTURES --uly BTC-USD
```

### Get Option Summary
```bash
okx public opt-summary --instFamily BTC-USD
```

### Get Discount Rate & Interest-Free Quota
```bash
okx public discount-rate
okx public discount-rate --ccy BTC
```

### Get System Time
```bash
okx public time
```

### Get Position Tiers
```bash
okx public position-tiers --instType SWAP --tdMode cross --uly BTC-USDT
```

### Get Interest Rate & Loan Quota
```bash
okx public interest-rate-loan-quota
```

### Get Underlying
```bash
okx public underlying --instType SWAP
okx public underlying --instType FUTURES
```

### Get Insurance Fund
```bash
okx public insurance-fund --instType SWAP
okx public insurance-fund --instType SWAP --ccy BTC
```

### Convert Contract/Coin
```bash
okx public convert-contract-coin --instId BTC-USDT-SWAP --sz 100 --type 1
okx public convert-contract-coin --instId BTC-USDT-SWAP --sz 0.1 --type 2 --px 65000
```

### Get Instrument Tick Bands
```bash
okx public instrument-tick-bands --instType OPTION --instFamily BTC-USD
```

### Get Premium History
```bash
okx public premium-history --instId BTC-USDT-SWAP --limit 100
```

### Get Economic Calendar
```bash
okx public economic-calendar
okx public economic-calendar --importance 3
```

### Get Estimated Settlement Info
```bash
okx public estimated-settlement-info --instId BTC-USDT-SWAP
```

### Get Settlement History
```bash
okx public settlement-history --instId BTC-USDT-SWAP
```

## Instrument Types

| Type | Description |
|------|-------------|
| `SPOT` | Spot trading |
| `MARGIN` | Margin trading |
| `SWAP` | Perpetual swap |
| `FUTURES` | Futures (delivery) |
| `OPTION` | Options |
