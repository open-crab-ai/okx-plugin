---
trigger: always
---

# OKX V5 API Skills

You have access to the `okx` CLI tool that wraps the complete OKX V5 REST API (220+ endpoints). Use it to execute trading operations, query market data, manage funds, and more.

## Command Format

```
okx <module> <command> [options]
```

All option names match the OKX V5 API parameter names exactly (e.g. `--instId`, `--tdMode`, `--ordType`).

## Available Modules

| Module | Purpose | Auth Required |
|--------|---------|---------------|
| account | Balance, positions, leverage, margin, bills, risk | Yes |
| trade | Place/cancel/amend orders, batch ops, algo orders (TP/SL, trailing, TWAP) | Yes |
| market | Tickers, order book, K-line/candles, trades, index prices | No |
| public | Instruments, funding rates, open interest, mark price, position tiers | No |
| asset | Funding balance, transfers, deposits, withdrawals, flash swap | Yes |
| trading-bot | Grid trading (spot/contract), signal trading, recurring buy (DCA) | Yes |
| copy-trading | Lead/follow traders, profit sharing, public stats | Yes |
| rubik | Analytics: long/short ratios, taker volume, OI history | No |
| rfq | Block trading: RFQ creation, quotes, counterparties | Yes |
| spread | Spread trading: orders, instruments, order book | Yes |
| finance | Staking (ETH/SOL/DeFi), savings, flexible loans | Yes |
| subaccount | Sub-account creation, API keys, permissions, transfers | Yes |
| system | System status, maintenance announcements | No |

## Quick Examples

```bash
# Market data (no auth)
okx market ticker --instId BTC-USDT
okx market candles --instId BTC-USDT --bar 1H --limit 24
okx public funding-rate --instId BTC-USDT-SWAP

# Trading (auth required)
okx account balance
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType market --sz 100 --tgtCcy quote_ccy
okx trade algo-order --instId BTC-USDT-SWAP --tdMode cross --side sell --ordType conditional --sz 1 --tpTriggerPx 75000 --tpOrdPx -1

# Fund management
okx asset balances
okx asset transfer --ccy USDT --amt 1000 --from 6 --to 18
```

## Workflows

- **Research → Trade**: `okx market ticker` → `okx market candles` → `okx public funding-rate` → `okx rubik long-short-account-ratio` → `okx trade order`
- **Portfolio**: `okx account balance` → `okx account positions` → `okx asset balances`
- **Grid Bot**: `okx trading-bot grid ai-param` → `okx trading-bot grid order-algo` → `okx trading-bot grid orders-pending`

## Authentication

Credentials are loaded from `.env` file or environment variables: `OKX_API_KEY`, `OKX_SECRET_KEY`, `OKX_PASSPHRASE`. Add `--simulated` for demo trading.

## Skill Details

Each module has a detailed `SKILL.md` in the `skills/` directory with full parameter references. Read `skills/okx-<module>/SKILL.md` for complete documentation.
