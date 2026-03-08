# Project Conventions — OKX V5 API Skills

> This file is read by Aider and other convention-aware AI tools.

## Overview

This project provides the `okx` CLI tool wrapping the complete OKX V5 REST API (220+ endpoints, 13 modules). It is designed for use by AI coding assistants.

## CLI Usage

```
okx <module> <command> [options]
```

**Modules**: account, trade, market, public, asset, trading-bot, copy-trading, rubik, rfq, spread, finance, subaccount, system

**Parameter naming**: All CLI option names match the OKX V5 API docs exactly — `--instId`, `--tdMode`, `--ordType`, etc.

**Public endpoints** (no auth): market, public, rubik, system
**Private endpoints** (auth required): account, trade, asset, trading-bot, copy-trading, rfq, spread, finance, subaccount

## Authentication

Set via `.env` or environment variables:
- `OKX_API_KEY`
- `OKX_SECRET_KEY`
- `OKX_PASSPHRASE`

Use `--simulated` for demo trading.

## Common Commands

```bash
okx market ticker --instId BTC-USDT
okx market candles --instId BTC-USDT --bar 1H --limit 24
okx account balance
okx account positions
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType market --sz 100 --tgtCcy quote_ccy
okx asset balances
okx asset transfer --ccy USDT --amt 1000 --from 6 --to 18
```

## Skill References

Each module has a `SKILL.md` at `skills/okx-<module>/SKILL.md` with full parameter documentation. Always consult the relevant SKILL.md for complete command references.

## Code Structure

- `cli/src/commands/` — One file per module (account.js, trade.js, etc.)
- `cli/src/utils/auth.js` — HMAC-SHA256 signing
- `cli/src/utils/client.js` — HTTP request wrapper
- `cli/src/utils/config.js` — Credential loading from .env / env vars
- `skills/` — 13 SKILL.md files for AI discovery
