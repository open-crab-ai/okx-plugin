---
name: okx-rfq
description: "Use this skill when users want block trading (RFQ): create/cancel RFQs, create/cancel quotes, execute quotes, view counterparties, manage MMP settings, or view block trade history. For regular order trading, use okx-trade."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#block-trading"
---

# OKX Block Trading (RFQ) CLI

15+ commands for block trading operations.

## Commands

```bash
# Get counterparties
okx rfq counterparties

# Create RFQ
okx rfq create-rfq --data '{"counterparties":["trader1"],"legs":[{"instId":"BTC-USDT-SWAP","sz":"100","side":"buy"}]}'

# Cancel RFQ
okx rfq cancel-rfq --data '{"rfqId":"123"}'
okx rfq cancel-all-rfqs

# Create/cancel quotes
okx rfq create-quote --data '{"rfqId":"123","legs":[{"instId":"BTC-USDT-SWAP","sz":"100","side":"sell","px":"65000"}]}'
okx rfq cancel-quote --data '{"quoteId":"456"}'
okx rfq cancel-all-quotes

# Execute quote
okx rfq execute-quote --data '{"rfqId":"123","quoteId":"456"}'

# View data
okx rfq rfqs
okx rfq quotes
okx rfq trades
okx rfq public-trades
```
