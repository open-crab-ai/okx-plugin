---
name: okx-copy-trading
description: "Use this skill when users want to manage copy trading: view lead trader positions, configure copy settings, view profit sharing, browse public lead traders and their stats. For manual trading, use okx-trade."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#order-book-trading-copy-trading"
---

# OKX Copy Trading CLI

20+ commands for copy trading management.

## Commands

### Lead Trader Commands
```bash
okx copy-trading current-subpositions
okx copy-trading subpositions-history
okx copy-trading instruments
okx copy-trading set-instruments --data '{"instId":"BTC-USDT-SWAP"}'
okx copy-trading profit-sharing-details
okx copy-trading total-profit-sharing
```

### Copy Trader Commands
```bash
okx copy-trading config
okx copy-trading first-copy-settings --data '{"uniqueCode":"xxx","copyMgnMode":"cross","copyInstIdType":"copy"}'
okx copy-trading amend-copy-settings --data '{"uniqueCode":"xxx","copyMgnMode":"cross"}'
okx copy-trading stop --data '{"uniqueCode":"xxx"}'
okx copy-trading copy-settings
```

### Public Data (No Auth)
```bash
okx copy-trading public-lead-traders
okx copy-trading public-weekly-pnl --uniqueCode xxx
okx copy-trading public-pnl --uniqueCode xxx
okx copy-trading public-stats --uniqueCode xxx
okx copy-trading public-current-subpositions --uniqueCode xxx
okx copy-trading public-subpositions-history --uniqueCode xxx
```
