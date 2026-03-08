---
name: okx-finance
description: "Use this skill when users want financial products: staking (DeFi, ETH, SOL), savings/earn (lending), flexible loans (borrow/collateral). For trading, use okx-trade. For funding transfers, use okx-asset."
license: Apache-2.0
metadata:
  author: open-crab-ai
  version: "1.0.0"
  homepage: "https://www.okx.com/docs-v5/zh/#financial-product"
---

# OKX Financial Products CLI

30+ commands for staking, savings, and flexible loans.

## Staking DeFi Commands

```bash
okx finance staking offers
okx finance staking offers --ccy ETH
okx finance staking purchase --productId 123 --investData '[{"ccy":"ETH","amt":"1"}]'
okx finance staking redeem --ordId 123 --protocolType defi
okx finance staking cancel --ordId 123 --protocolType defi
okx finance staking orders-active
okx finance staking orders-history
```

## ETH Staking Commands

```bash
okx finance eth-staking product-info
okx finance eth-staking purchase --amt 1
okx finance eth-staking redeem --amt 1
okx finance eth-staking balance
okx finance eth-staking history
okx finance eth-staking apy-history
```

## Savings / Earn Commands

```bash
okx finance savings balance
okx finance savings balance --ccy USDT
okx finance savings purchase-redempt --ccy USDT --amt 1000 --side purchase
okx finance savings purchase-redempt --ccy USDT --amt 1000 --side redempt
okx finance savings set-lending-rate --ccy USDT --rate 0.01
okx finance savings lending-history
okx finance savings lending-rate-summary
okx finance savings lending-rate-history
```

## Flexible Loan Commands

```bash
okx finance flexible-loan borrow-currencies
okx finance flexible-loan collateral-assets
okx finance flexible-loan max-loan --data '{"borrowCcy":"USDT","collateralCcy":"BTC"}'
okx finance flexible-loan adjust-collateral --data '{"type":"add","collateralCcy":"BTC","collateralAmt":"0.1"}'
okx finance flexible-loan loan-info
okx finance flexible-loan loan-history
okx finance flexible-loan interest-accrued
```
