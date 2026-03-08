---
name: okx-asset
description: "Use this skill when users need funding account operations: check funding balance, transfer funds between accounts, deposit/withdrawal management, deposit addresses, withdrawal history, flash swap (convert), exchange list, or asset valuation. For trading account balance, use okx-account."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#funding-account"
---

# OKX Funding Account (Asset) CLI

25+ commands for funding account: balances, transfers, deposits, withdrawals, flash swap, and asset valuation.

## Pre-flight Checks

1. **Confirm installed**: Run `which okx`. If not found: `npm install -g okx-trader-cli`
2. **API credentials required**: Set `OKX_API_KEY`, `OKX_SECRET_KEY`, `OKX_PASSPHRASE` in `.env`

## Skill Routing

- For trading account balance → use `okx-account`
- For order placement → use `okx-trade`
- For sub-account management → use `okx-subaccount`

## Commands

### Get Currency List
```bash
okx asset currencies
okx asset currencies --ccy BTC
```

### Get Funding Balance
```bash
okx asset balances
okx asset balances --ccy BTC,ETH,USDT
```

### Get Non-Tradable Assets
```bash
okx asset non-tradable-assets
```

### Get Asset Valuation
```bash
okx asset asset-valuation
okx asset asset-valuation --ccy USD
```

### Transfer Funds
```bash
# From funding to trading account
okx asset transfer --ccy USDT --amt 1000 --from 6 --to 18

# From trading to funding account
okx asset transfer --ccy USDT --amt 1000 --from 18 --to 6
```

Account types: `6` = Funding, `18` = Trading

### Get Transfer State
```bash
okx asset transfer-state --transId 123456
```

### Get Funding Bills
```bash
okx asset bills
okx asset bills --ccy USDT --type 1
```

### Get Deposit Address
```bash
okx asset deposit-address --ccy BTC
okx asset deposit-address --ccy USDT
```

### Get Deposit History
```bash
okx asset deposit-history
okx asset deposit-history --ccy BTC --state 2
```

### Withdraw
```bash
# On-chain withdrawal
okx asset withdrawal --ccy USDT --amt 100 --dest 4 --toAddr 0x1234... --fee 1 --chain USDT-TRC20

# Internal transfer
okx asset withdrawal --ccy USDT --amt 100 --dest 3 --toAddr user@email.com --fee 0
```

### Cancel Withdrawal
```bash
okx asset cancel-withdrawal --wdId 123456
```

### Get Withdrawal History
```bash
okx asset withdrawal-history
okx asset withdrawal-history --ccy USDT --state 2
```

### Get Deposit/Withdrawal Status
```bash
okx asset deposit-withdraw-status --wdId 123456
okx asset deposit-withdraw-status --txId 0xabc...
```

### Get Exchange List
```bash
okx asset exchange-list
```

### Flash Swap (Convert)
```bash
# Get available currencies
okx asset convert-currencies

# Get currency pair info
okx asset convert-currency-pair --fromCcy BTC --toCcy USDT

# Get estimate quote
okx asset convert-estimate-quote --baseCcy BTC --quoteCcy USDT --side sell --rfqSz 0.1 --rfqSzCcy BTC

# Execute trade
okx asset convert-trade --quoteId quote123 --baseCcy BTC --quoteCcy USDT --side sell --sz 0.1 --szCcy BTC

# Get history
okx asset convert-history
```
