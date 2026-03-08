---
name: okx-subaccount
description: "Use this skill when users need sub-account management: list/create sub-accounts, manage API keys, check sub-account balances, transfer between sub-accounts, or manage permissions."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#sub-account"
---

# OKX Sub-Account Management CLI

12 commands for sub-account operations.

## Commands

```bash
# List sub-accounts
okx subaccount list

# Create sub-account
okx subaccount create --subAcct mySubAcct --label "Trading Bot"

# API key management
okx subaccount create-apikey --subAcct mySubAcct --label "Bot Key" --passphrase myPass123
okx subaccount get-apikey --subAcct mySubAcct
okx subaccount modify-apikey --subAcct mySubAcct --apiKey xxx --perm read_only
okx subaccount delete-apikey --subAcct mySubAcct --apiKey xxx

# Permissions
okx subaccount set-transfer-out --subAcct mySubAcct --canTransOut

# Balances
okx subaccount trading-balance --subAcct mySubAcct
okx subaccount funding-balance --subAcct mySubAcct

# Transfer
okx subaccount transfer --ccy USDT --amt 1000 --from 6 --to 6 --fromSubAccount main --toSubAccount mySubAcct

# Entrusted sub-accounts
okx subaccount entrust-list
```
