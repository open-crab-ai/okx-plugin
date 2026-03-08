# Claude Code Plugin — okx-plugin

## Overview

This directory contains the Claude Code plugin manifest for the OKX V5 API skills collection. When installed as a Claude Code plugin, all 13 skills are automatically discovered and available for use.

## Files

| File | Purpose |
|------|---------|
| `plugin.json` | Plugin manifest — declares skill directories, version, and keywords |
| `marketplace.json` | Marketplace listing metadata — used by `/plugin marketplace` for discovery |

## How It Works

1. Claude Code reads `plugin.json` on startup
2. The `"skills": ["./skills/"]` entry tells Claude Code to scan the `skills/` directory
3. Each subdirectory containing a `SKILL.md` is registered as an available skill
4. Claude Code uses the YAML frontmatter and content of each `SKILL.md` to understand when and how to invoke the skill

## Plugin Manifest (`plugin.json`)

The manifest follows the Claude Code plugin validator requirements:

- `version` — mandatory, semver format
- `skills` — array of directory paths to scan for `SKILL.md` files
- `keywords` — used for plugin search and discovery
- Component fields (`agents`, `commands`) must be arrays if present
- No `hooks` field — Claude Code auto-loads `hooks/hooks.json` by convention (not applicable here)

This plugin only declares `skills` since the project contains no agents, commands, or hooks.

## Marketplace Listing (`marketplace.json`)

The marketplace file follows the `https://anthropic.com/claude-code/marketplace.schema.json` schema and provides:

- Plugin name, description, and owner info
- Category and tags for marketplace browsing
- License and homepage links

## Installation

### Via Marketplace (recommended)

```
/plugin marketplace add open-crab-ai/okx-plugin
/plugin install okx-plugin
```

### Manual

```bash
git clone https://github.com/open-crab-ai/okx-plugin ~/okx-plugin
npm install -g okx-trader-cli
```

Then in Claude Code, add the project directory to your workspace. Skills are auto-discovered.

## Registered Skills

| Skill | Description |
|-------|-------------|
| `okx-account` | Trading account: balance, positions, leverage, margin, bills |
| `okx-trade` | Orders: place, cancel, amend, batch, algo (TP/SL, trigger, TWAP) |
| `okx-market` | Market data: tickers, candles, order book, trades, index |
| `okx-public` | Public data: instruments, funding rate, open interest, mark price |
| `okx-asset` | Funding: balance, transfer, deposit, withdrawal, flash swap |
| `okx-trading-bot` | Bots: grid (spot/contract), signal, recurring buy (DCA) |
| `okx-copy-trading` | Copy trading: lead/follow, profit sharing, public stats |
| `okx-rubik` | Analytics: OI, long/short ratios, taker volume |
| `okx-rfq` | Block trading: RFQ, quotes, counterparties |
| `okx-spread` | Spread trading: orders, instruments, order book |
| `okx-finance` | Financial products: staking, savings, loans |
| `okx-subaccount` | Sub-account management |
| `okx-system` | System status, announcements |
