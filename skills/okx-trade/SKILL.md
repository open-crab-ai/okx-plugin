---
name: okx-trade
description: "Use this skill when users want to place, cancel, or modify orders on OKX. Covers market/limit orders, batch orders, algo orders (TP/SL, trigger, trailing stop, TWAP), order history, fill details, easy convert, one-click repay, and order pre-check. For account balance/positions, use okx-account. For market data, use okx-market."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#order-book-trading-trade"
---

# OKX Trade CLI

30+ commands for order management: place/cancel/amend orders, batch operations, algo orders, fills, easy convert, and one-click repay.

## Pre-flight Checks

1. **Confirm installed**: Run `which okx`. If not found: `npm install -g okx-trader-cli`
2. **API credentials**: Set `OKX_API_KEY`, `OKX_SECRET_KEY`, `OKX_PASSPHRASE` in `.env`

## Skill Routing

- For account balance/positions/config → use `okx-account`
- For market data (prices, candles) → use `okx-market`
- For public data (instruments, funding rate) → use `okx-public`
- For grid/signal/DCA bots → use `okx-trading-bot`

## Commands

### Place Order
```bash
# Spot market buy
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType market --sz 100 --tgtCcy quote_ccy

# Spot limit buy
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType limit --sz 0.01 --px 60000

# Swap (perpetual) with leverage
okx trade order --instId BTC-USDT-SWAP --tdMode cross --side buy --ordType market --sz 1

# With TP/SL
okx trade order --instId BTC-USDT-SWAP --tdMode cross --side buy --ordType limit --sz 1 --px 60000 --tpTriggerPx 65000 --tpOrdPx 64900 --slTriggerPx 58000 --slOrdPx 57900
```

### Batch Place Orders
```bash
okx trade batch-orders --data '[{"instId":"BTC-USDT","tdMode":"cash","side":"buy","ordType":"limit","sz":"0.01","px":"60000"},{"instId":"ETH-USDT","tdMode":"cash","side":"buy","ordType":"limit","sz":"0.1","px":"3000"}]'
```

### Cancel Order
```bash
okx trade cancel-order --instId BTC-USDT --ordId 123456789
okx trade cancel-order --instId BTC-USDT --clOrdId myOrder001
```

### Batch Cancel Orders
```bash
okx trade cancel-batch-orders --data '[{"instId":"BTC-USDT","ordId":"123"},{"instId":"ETH-USDT","ordId":"456"}]'
```

### Amend Order
```bash
okx trade amend-order --instId BTC-USDT --ordId 123456789 --newSz 0.02
okx trade amend-order --instId BTC-USDT --ordId 123456789 --newPx 61000
```

### Close Position
```bash
okx trade close-position --instId BTC-USDT-SWAP --mgnMode cross
okx trade close-position --instId BTC-USDT-SWAP --mgnMode cross --posSide long
```

### Get Order Details
```bash
okx trade get-order --instId BTC-USDT --ordId 123456789
```

### Get Pending Orders
```bash
okx trade orders-pending
okx trade orders-pending --instType SPOT
okx trade orders-pending --instId BTC-USDT
```

### Get Order History (7 days)
```bash
okx trade orders-history --instType SPOT
okx trade orders-history --instType SWAP --state filled
```

### Get Order History (3 months)
```bash
okx trade orders-history-archive --instType SPOT
```

### Get Fills (3 days)
```bash
okx trade fills
okx trade fills --instType SPOT --instId BTC-USDT
```

### Get Fills History (3 months)
```bash
okx trade fills-history --instType SPOT
```

### Mass Cancel
```bash
okx trade mass-cancel --instType SPOT
okx trade mass-cancel --instType SWAP --instFamily BTC-USDT
```

### Cancel All After (Dead Man's Switch)
```bash
okx trade cancel-all-after --timeOut 30
okx trade cancel-all-after --timeOut 0  # cancel the timer
```

### Get Account Rate Limit
```bash
okx trade account-rate-limit
```

### Order Pre-check
```bash
okx trade order-precheck --instId BTC-USDT --tdMode cash --side buy --ordType limit --sz 0.01 --px 60000
```

### Place Algo Order (TP/SL, Trigger, Trailing Stop, TWAP)
```bash
# Stop-loss / Take-profit
okx trade order-algo --instId BTC-USDT-SWAP --tdMode cross --side buy --ordType conditional --sz 1 --tpTriggerPx 70000 --tpOrdPx 69900 --slTriggerPx 58000 --slOrdPx 57900

# Trigger order
okx trade order-algo --instId BTC-USDT-SWAP --tdMode cross --side buy --ordType trigger --sz 1 --triggerPx 65000 --orderPx 65100

# Trailing stop
okx trade order-algo --instId BTC-USDT-SWAP --tdMode cross --side sell --ordType move_order_stop --sz 1 --callbackRatio 0.05

# TWAP
okx trade order-algo --instId BTC-USDT-SWAP --tdMode cross --side buy --ordType twap --sz 10 --pxLimit 65000 --szLimit 1 --timeInterval 60
```

### Cancel Algo Orders
```bash
okx trade cancel-algos --data '[{"algoId":"123","instId":"BTC-USDT-SWAP"}]'
```

### Get Algo Order Details
```bash
okx trade get-algo-order --algoId 123456
```

### Get Pending Algo Orders
```bash
okx trade algo-orders-pending --ordType trigger
okx trade algo-orders-pending --ordType conditional --instType SWAP
```

### Get Algo Order History
```bash
okx trade algo-orders-history --ordType trigger --state effective
```

### Easy Convert
```bash
okx trade easy-convert-list
okx trade easy-convert --fromCcy USDC,DAI --toCcy USDT
okx trade easy-convert-history
```

### One-Click Repay
```bash
okx trade one-click-repay-list
okx trade one-click-repay --debtCcy USDT --repayCcy BTC
okx trade one-click-repay-history
```

## Key Parameters

| Parameter | Description |
|-----------|-------------|
| `--instId` | Instrument ID, e.g. `BTC-USDT`, `BTC-USDT-SWAP` |
| `--tdMode` | Trade mode: `cash` (spot), `cross` (cross margin), `isolated` |
| `--side` | `buy` or `sell` |
| `--ordType` | `market`, `limit`, `post_only`, `fok`, `ioc` |
| `--sz` | Order size (contracts for derivatives, base currency for spot) |
| `--px` | Price (required for limit orders) |
| `--tgtCcy` | `base_ccy` or `quote_ccy` (spot market orders) |
| `--posSide` | `long`, `short`, `net` (for long/short mode) |

## Response Format

```json
{
  "code": "0",
  "msg": "",
  "data": [{ "ordId": "...", "clOrdId": "...", "sCode": "0", "sMsg": "" }]
}
```
Check `sCode` per order in batch operations.
