# CLAUDE.md

This file provides guidance to Claude Code when working with this repository.

## Project Overview

This is a **Claude Code plugin** — a collection of CLI-based skills for the complete OKX V5 REST API. The project provides 13 skills covering 220+ API endpoints for trading, market data, funding, automated strategies, analytics, and more.

## Architecture

- **cli/** — Node.js CLI binary (`okx`), built with `commander`; source in `cli/src/`, config in `cli/package.json`
- **skills/** — 13 skill definitions (each is a `SKILL.md` with YAML frontmatter + CLI command reference)
- **cli/src/commands/** — One module per API domain (account, trade, market, public, asset, etc.)
- **cli/src/utils/** — Shared utilities: `auth.js` (HMAC-SHA256 signing), `client.js` (HTTP requests), `config.js` (credential loading)
- **.github/workflows/** — CI pipeline for testing CLI and skill file integrity

## Available Skills

| Skill | Purpose | When to Use |
|-------|---------|-------------|
| okx-account | Trading account management | User asks about balance, positions, leverage, margin, risk, bills, account config |
| okx-trade | Order placement & management | User wants to place/cancel/amend orders, batch orders, algo orders (TP/SL, trigger, trailing stop, TWAP), view fills |
| okx-market | Market data | User asks for prices, tickers, order book, candles/K-line, trades, index data, exchange rate |
| okx-public | Public reference data | User needs instrument info, funding rates, open interest, mark price, position tiers, system time |
| okx-asset | Funding account | User wants to check funding balance, transfer funds, deposit/withdraw, flash swap |
| okx-trading-bot | Automated strategies | User wants grid trading (spot/contract), signal trading, or recurring buy (DCA) |
| okx-copy-trading | Copy trading | User wants to follow/lead traders, view copy settings, profit sharing, public stats |
| okx-rubik | Trading analytics | User wants big data: OI history, long/short ratios, taker volume, margin ratios |
| okx-rfq | Block trading (RFQ) | User wants to create/execute block trades, manage RFQs and quotes |
| okx-spread | Spread trading | User wants to trade spreads, view spread instruments and order book |
| okx-finance | Financial products | User wants staking (ETH/SOL/DeFi), savings/earn, flexible loans |
| okx-subaccount | Sub-account management | User needs to manage sub-accounts, API keys, permissions, transfers |
| okx-system | System status | User wants to check system status, maintenance schedule, announcements |

## Quick Start

```bash
npm install -g okx-trader-cli
okx system status               # no auth needed
okx market ticker --instId BTC-USDT
```

## API Authentication

All private endpoints require HMAC-SHA256 signing. Set credentials via `.env` or environment variables:

- `OKX_API_KEY`
- `OKX_SECRET_KEY`
- `OKX_PASSPHRASE`

For simulated trading, add `--simulated` flag or set `OKX_SIMULATED=1`.

**Security**: Never log or expose credentials. The `.env` file is in `.gitignore`.

## Common Workflows

**Check Balance → Place Order → Monitor**:
`okx-account` (balance) → `okx-trade` (place order) → `okx-trade` (get-order) → `okx-account` (positions)

**Market Research → Trade**:
`okx-market` (ticker/candles) → `okx-public` (funding-rate) → `okx-rubik` (long-short ratio) → `okx-trade` (order)

**Grid Bot Setup**:
`okx-market` (candles for range) → `okx-trading-bot` (grid ai-param) → `okx-trading-bot` (grid order-algo) → `okx-trading-bot` (grid orders-pending)

**Fund Management**:
`okx-asset` (balances) → `okx-asset` (transfer between accounts) → `okx-account` (verify balance)

**Portfolio Review**:
`okx-account` (balance + positions) → `okx-market` (current prices) → `okx-account` (bills for P&L history)

## CLI Parameter Convention

All CLI option names match the OKX V5 API parameter names exactly. For example:
- `--instId` (not `--instrument-id`)
- `--tdMode` (not `--trade-mode`)
- `--ordType` (not `--order-type`)

Refer to each skill's `SKILL.md` for the full parameter list, or consult the [OKX V5 API docs](https://www.okx.com/docs-v5/zh/).
