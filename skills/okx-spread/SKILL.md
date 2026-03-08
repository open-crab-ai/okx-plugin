---
name: okx-spread
description: "Use this skill when users want spread trading: place/cancel/amend spread orders, view spread instruments, order book, pending/historical orders, and public trades. For regular trading, use okx-trade."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#spread-trading"
---

# OKX Spread Trading CLI

13 commands for spread trading operations.

## Commands

```bash
# Place spread order
okx spread order --data '{"sprdId":"BTC-USDT_SWAP-BTC-USDT_QUARTER","side":"buy","ordType":"limit","sz":"1","px":"100"}'

# Cancel/amend
okx spread cancel-order --ordId 123
okx spread mass-cancel --sprdId BTC-USDT_SWAP-BTC-USDT_QUARTER
okx spread amend-order --data '{"ordId":"123","newPx":"110"}'

# View orders
okx spread get-order --ordId 123
okx spread orders-pending
okx spread orders-history
okx spread orders-history-archive
okx spread trades

# Public data (no auth)
okx spread spreads
okx spread books --sprdId BTC-USDT_SWAP-BTC-USDT_QUARTER
okx spread public-trades --sprdId BTC-USDT_SWAP-BTC-USDT_QUARTER
```
