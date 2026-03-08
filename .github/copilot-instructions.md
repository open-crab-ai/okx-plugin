# GitHub Copilot Instructions — OKX V5 API Skills

This repository provides the `okx` CLI tool wrapping the complete OKX V5 REST API (220+ endpoints). Use it to execute trading operations, query market data, manage funds, and run automated strategies.

## Command Format

```
okx <module> <command> [options]
```

All option names match the OKX V5 API parameter names exactly (e.g. `--instId`, `--tdMode`, `--ordType`). No extra mapping needed.

## Modules

| Module | Purpose | Auth |
|--------|---------|------|
| account | Balance, positions, leverage, margin, bills, risk | Yes |
| trade | Place/cancel/amend orders, batch ops, algo orders (TP/SL, trailing, TWAP) | Yes |
| market | Tickers, order book, K-line/candles, trades, index prices | No |
| public | Instruments, funding rates, open interest, mark price, position tiers | No |
| asset | Funding balance, transfers, deposits, withdrawals, flash swap | Yes |
| trading-bot | Grid trading (spot/contract), signal trading, recurring buy (DCA) | Yes |
| copy-trading | Lead/follow traders, profit sharing, public stats | Yes |
| rubik | Analytics: long/short ratios, taker volume, OI history | No |
| rfq | Block trading: RFQ, quotes, counterparties | Yes |
| spread | Spread trading: orders, instruments, order book | Yes |
| finance | Staking (ETH/SOL/DeFi), savings, flexible loans | Yes |
| subaccount | Sub-account management, API keys, permissions | Yes |
| system | System status, maintenance announcements | No |

## Common Commands

```bash
# Market data
okx market ticker --instId BTC-USDT
okx market candles --instId BTC-USDT --bar 1H --limit 24
okx public funding-rate --instId BTC-USDT-SWAP
okx rubik long-short-account-ratio --instId BTC-USDT-SWAP --period 1D

# Trading
okx account balance
okx account positions
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType market --sz 100 --tgtCcy quote_ccy
okx trade algo-order --instId BTC-USDT-SWAP --tdMode cross --side sell --ordType conditional --sz 1 --tpTriggerPx 75000 --tpOrdPx -1

# Fund management
okx asset balances
okx asset transfer --ccy USDT --amt 1000 --from 6 --to 18

# Grid bot
okx trading-bot grid ai-param --algoOrdType grid --instId BTC-USDT
okx trading-bot grid order-algo --data '{"instId":"BTC-USDT","algoOrdType":"grid","maxPx":"70000","minPx":"60000","gridNum":"20","runType":"1","sz":"1000"}'
```

## Authentication

Credentials are loaded from `.env` file or environment variables:
- `OKX_API_KEY`
- `OKX_SECRET_KEY`
- `OKX_PASSPHRASE`

Add `--simulated` flag for demo/simulated trading.

## Detailed References

Each module has a detailed skill file at `skills/okx-<module>/SKILL.md` with full parameter documentation. Consult these files for complete command references.
