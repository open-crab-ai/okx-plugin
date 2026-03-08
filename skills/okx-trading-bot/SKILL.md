---
name: okx-trading-bot
description: "Use this skill when users want to manage automated trading strategies: grid trading (spot/contract), signal-based trading, and recurring buy (DCA). Covers creating, stopping, modifying strategies, viewing sub-orders, positions, and AI parameters. For manual order placement, use okx-trade."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#order-book-trading-algo-trading"
---

# OKX Trading Bot CLI

40+ commands for automated trading: grid trading, signal trading, and recurring buy (DCA).

## Pre-flight Checks

1. **Confirm installed**: Run `which okx`. If not found: `npm install -g okx-trader-cli`
2. **API credentials required**: Set in `.env`

## Skill Routing

- For manual orders → use `okx-trade`
- For account info → use `okx-account`
- For market data → use `okx-market`

## Grid Trading Commands

### Place Grid Order
```bash
okx trading-bot grid order-algo --data '{"instId":"BTC-USDT","algoOrdType":"grid","maxPx":"70000","minPx":"60000","gridNum":"20","runType":"1","sz":"1000","direction":"long","lever":"5"}'
```

### Stop Grid
```bash
okx trading-bot grid stop --data '[{"algoId":"123","instId":"BTC-USDT","algoOrdType":"grid","stopType":"1"}]'
```

### Get Pending Grid Orders
```bash
okx trading-bot grid orders-pending --algoOrdType grid
okx trading-bot grid orders-pending --algoOrdType contract_grid
```

### Get Grid Order History
```bash
okx trading-bot grid orders-history --algoOrdType grid
```

### Get Grid Order Details
```bash
okx trading-bot grid order-details --algoOrdType grid --algoId 123
```

### Get Grid Sub-Orders
```bash
okx trading-bot grid sub-orders --algoId 123 --algoOrdType grid
```

### Get Grid Positions (Contract)
```bash
okx trading-bot grid positions --algoOrdType contract_grid
```

### Withdraw Grid Income
```bash
okx trading-bot grid withdraw-income --algoId 123
```

### Get Grid AI Parameters
```bash
okx trading-bot grid ai-param --algoOrdType grid --instId BTC-USDT
okx trading-bot grid ai-param --algoOrdType contract_grid --instId BTC-USDT-SWAP --direction long
```

### RSI Back Testing
```bash
okx trading-bot grid rsi-back-testing --instId BTC-USDT --timeframe 1H
```

## Signal Trading Commands

### Create Signal
```bash
okx trading-bot signal create --data '{"signalChanName":"my-signal","signalChanDesc":"My trading signal"}'
```

### Get Signals
```bash
okx trading-bot signal list
```

### Place Signal Algo Order
```bash
okx trading-bot signal order-algo --data '{"signalChanId":"123","lever":"10","investAmt":"1000","subOrdType":"1"}'
```

### Stop Signal
```bash
okx trading-bot signal stop --algoId 123
```

### Get Signal Orders
```bash
okx trading-bot signal orders-pending
okx trading-bot signal orders-history
okx trading-bot signal order-details --algoId 123
```

### Get Signal Positions
```bash
okx trading-bot signal positions --algoId 123
okx trading-bot signal positions-history --algoId 123
```

### Get Signal Sub-Orders
```bash
okx trading-bot signal sub-orders --algoId 123
```

### Get Signal Event History
```bash
okx trading-bot signal event-history --algoId 123
```

## Recurring Buy (DCA) Commands

### Place Recurring Buy
```bash
okx trading-bot recurring order-algo --data '{"stgyName":"BTC DCA","recurringList":[{"ccy":"BTC","ratio":"100"}],"investmentCcy":"USDT","investmentAmt":"100","period":"monthly","recurringDay":"1","recurringTime":"0"}'
```

### Amend Recurring Buy
```bash
okx trading-bot recurring amend --data '{"algoId":"123","stgyName":"Updated DCA"}'
```

### Stop Recurring Buy
```bash
okx trading-bot recurring stop --data '[{"algoId":"123"}]'
```

### Get Recurring Orders
```bash
okx trading-bot recurring orders-pending
okx trading-bot recurring orders-history
okx trading-bot recurring order-details --algoId 123
okx trading-bot recurring sub-orders --algoId 123
```
