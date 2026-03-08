---
name: okx-market
description: "Use this skill when users want market data: real-time prices/tickers, order book depth, candlestick/K-line charts, trade history, index prices, mark price candles, exchange rate, block trading tickers, spread tickers, or platform volume. No authentication required for most endpoints. For placing orders, use okx-trade. For public instrument data, use okx-public."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#order-book-trading-market-data"
---

# OKX Market Data CLI

25+ commands for market data: tickers, order books, candles, trades, index data, mark price, and more. Most commands do NOT require authentication.

## Pre-flight Checks

1. **Confirm installed**: Run `which okx`. If not found: `npm install -g okx-trader-cli`
2. **No auth needed** for most market data commands.

## Skill Routing

- For order placement → use `okx-trade`
- For account info → use `okx-account`
- For public instrument data / funding rate → use `okx-public`
- For trading big data analytics → use `okx-rubik`

## Commands

### Get All Tickers
```bash
okx market tickers --instType SPOT
okx market tickers --instType SWAP
okx market tickers --instType FUTURES --uly BTC-USD
okx market tickers --instType OPTION --instFamily BTC-USD
```

### Get Single Ticker
```bash
okx market ticker --instId BTC-USDT
okx market ticker --instId ETH-USDT-SWAP
```

### Get Order Book
```bash
okx market books --instId BTC-USDT
okx market books --instId BTC-USDT --sz 20
okx market books-full --instId BTC-USDT --sz 5000
```

### Get Candlestick Data (K-line)
```bash
okx market candles --instId BTC-USDT
okx market candles --instId BTC-USDT --bar 1H --limit 100
okx market candles --instId BTC-USDT-SWAP --bar 1D --limit 30

# Bar sizes: 1m, 3m, 5m, 15m, 30m, 1H, 2H, 4H, 6H, 12H, 1D, 1W, 1M, 3M
```

### Get Historical Candles
```bash
okx market history-candles --instId BTC-USDT --bar 1D --limit 100
```

### Get Recent Trades
```bash
okx market trades --instId BTC-USDT
okx market trades --instId BTC-USDT --limit 100
```

### Get Historical Trades
```bash
okx market history-trades --instId BTC-USDT --limit 100
```

### Get Platform 24h Volume
```bash
okx market platform-volume
```

### Get Block Tickers
```bash
okx market block-tickers --instType SWAP
okx market block-ticker --instId BTC-USDT-SWAP
```

### Get Index Tickers
```bash
okx market index-tickers --quoteCcy USD
okx market index-tickers --instId BTC-USD
```

### Get Index Candles
```bash
okx market index-candles --instId BTC-USD --bar 1H --limit 24
okx market history-index-candles --instId BTC-USD --bar 1D --limit 30
```

### Get Mark Price Candles
```bash
okx market mark-price-candles --instId BTC-USDT-SWAP --bar 1H --limit 24
okx market history-mark-price-candles --instId BTC-USDT-SWAP --bar 1D
```

### Get Exchange Rate
```bash
okx market exchange-rate
```

### Get Index Components
```bash
okx market index-components --index BTC-USDT
```

### Get Option Trades by Family
```bash
okx market option-trades --instFamily BTC-USD
```

### Get Spread Ticker
```bash
okx market sprd-ticker --sprdId BTC-USDT_SWAP-BTC-USDT_QUARTER
```

### Get Spread Candles
```bash
okx market sprd-candles --sprdId BTC-USDT_SWAP-BTC-USDT_QUARTER --bar 1H
okx market sprd-history-candles --sprdId BTC-USDT_SWAP-BTC-USDT_QUARTER --bar 1D
```

### Get Call Auction Details
```bash
okx market call-auction-details --instId BTC-USDT
```

## Candle Bar Sizes

| Bar | Description |
|-----|-------------|
| `1m` | 1 minute |
| `3m` | 3 minutes |
| `5m` | 5 minutes |
| `15m` | 15 minutes |
| `30m` | 30 minutes |
| `1H` | 1 hour |
| `2H` | 2 hours |
| `4H` | 4 hours |
| `6H` | 6 hours |
| `12H` | 12 hours |
| `1D` | 1 day |
| `1W` | 1 week |
| `1M` | 1 month |
| `3M` | 3 months |

## Response Format

All responses are JSON:
```json
{
  "code": "0",
  "msg": "",
  "data": [...]
}
```
