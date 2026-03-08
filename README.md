# okx-skills

> OKX V5 REST API CLI — crypto trading (spot, futures, options) for AI coding assistants. 220+ endpoints.

**OKX trading API** · **Grid trading** · **Copy trading** · **DCA** · Claude Code, Cursor, OpenClaw, GitHub Copilot

One command to check prices, place orders, manage funds, run grid bots. Works with 9+ AI assistants out of the box.

---

## Why This Exists

AI coding assistants (Claude Code, Cursor, OpenClaw, Codex, OpenCode, GitHub Copilot) are powerful, but they can't trade crypto natively.

This project wraps **220+ OKX REST API endpoints** into a single CLI tool `okx`, with a `SKILL.md` skill descriptor for each module. Once an AI reads these files, it knows which commands to call and what parameters to pass.

**Tell the AI what you want in plain English. It handles the rest.**

---

## Get Started in 30 Seconds

```bash
# 1. Install
npm install -g okx-trader-cli

# 2. Try it (no API key needed)
okx system status
okx market ticker --instId BTC-USDT
okx market candles --instId ETH-USDT --bar 4H --limit 10

# 3. Unlock everything with your API key
cat > .env << 'EOF'
OKX_API_KEY="your-key"
OKX_SECRET_KEY="your-secret"
OKX_PASSPHRASE="your-passphrase"
EOF

okx account balance
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType market --sz 100 --tgtCcy quote_ccy
```

---

## 13 Skill Modules

```
┌─────────────────────────────────────────────────────────────┐
│                        okx CLI                              │
├──────────────┬──────────────┬───────────────┬───────────────┤
│  Trading     │  Market      │  Funds        │  Advanced     │
├──────────────┼──────────────┼───────────────┼───────────────┤
│  account     │  market      │  asset        │  trading-bot  │
│  trade       │  public      │  subaccount   │  copy-trading │
│              │  rubik       │  finance      │  rfq          │
│              │              │               │  spread       │
│              │              │               │  system       │
└──────────────┴──────────────┴───────────────┴───────────────┘
```

**Click to expand module details**

### Trading


| Module      | Description                                                               | Example                                       |
| ----------- | ------------------------------------------------------------------------- | --------------------------------------------- |
| **account** | Balance, positions, leverage, margin, bills, risk                         | `okx account balance` `okx account positions` |
| **trade**   | Place/cancel/amend orders, batch ops, algo orders (TP/SL, trailing, TWAP) | `okx trade order --instId BTC-USDT ...`       |


### Market Data


| Module     | Description                                                             | Example                                                     |
| ---------- | ----------------------------------------------------------------------- | ----------------------------------------------------------- |
| **market** | Real-time tickers, order book depth, candlesticks, trades, index prices | `okx market candles --instId BTC-USDT --bar 1H`             |
| **public** | Instruments, funding rates, open interest, mark price, price limits     | `okx public funding-rate --instId BTC-USDT-SWAP`            |
| **rubik**  | Big data analytics: long/short ratios, taker volume, margin changes     | `okx rubik long-short-account-ratio --instId BTC-USDT-SWAP` |


### Fund Management


| Module         | Description                                                   | Example                                       |
| -------------- | ------------------------------------------------------------- | --------------------------------------------- |
| **asset**      | Funding balance, transfers, deposits, withdrawals, flash swap | `okx asset balances` `okx asset transfer ...` |
| **subaccount** | Create sub-accounts, manage API keys, permissions, transfers  | `okx subaccount list`                         |
| **finance**    | Staking (ETH/SOL/DeFi), savings, flexible loans               | `okx finance staking offers`                  |


### Advanced


| Module           | Description                                                       | Example                                 |
| ---------------- | ----------------------------------------------------------------- | --------------------------------------- |
| **trading-bot**  | Grid trading (spot/contract), signal trading, recurring buy (DCA) | `okx trading-bot grid order-algo ...`   |
| **copy-trading** | Lead/follow traders, profit sharing, public stats                 | `okx copy-trading current-subpositions` |
| **rfq**          | Block trading: RFQ creation, quotes, counterparty management      | `okx rfq create-rfq ...`                |
| **spread**       | Spread trading: orders, instruments, order book                   | `okx spread place-order ...`            |
| **system**       | System status, maintenance announcements                          | `okx system status`                     |




---

## Command Format

```
okx <module> <command> [options]
```

Option names match the [OKX V5 API docs](https://www.okx.com/docs-v5/zh/) exactly — no extra mapping to memorize.

**Global options:**

```
--apiKey        API Key (or set via .env)
--secretKey     Secret Key
--passphrase    Passphrase
--baseUrl       Custom endpoint (default: https://www.okx.com)
--simulated     Enable simulated trading mode
```

---

## Real-World Scenarios

### Scenario 1 — Research, Then Trade

```bash
# Current BTC price
okx market ticker --instId BTC-USDT

# Last 24 hourly candles
okx market candles --instId BTC-USDT --bar 1H --limit 24

# Perpetual swap funding rate
okx public funding-rate --instId BTC-USDT-SWAP

# Long/short ratio
okx rubik long-short-account-ratio --instId BTC-USDT-SWAP --period 1D

# Place a limit buy
okx trade order --instId BTC-USDT --tdMode cash --side buy --ordType limit --sz 0.01 --px 60000
```

### Scenario 2 — Portfolio Overview

```bash
# Trading account balance
okx account balance

# Open positions
okx account positions

# Funding account
okx asset balances

# Transfer 1000 USDT from funding to trading
okx asset transfer --ccy USDT --amt 1000 --from 6 --to 18
```

### Scenario 3 — Grid Bot

```bash
# Get AI-recommended grid parameters
okx trading-bot grid ai-param --algoOrdType grid --instId BTC-USDT

# Launch a grid strategy
okx trading-bot grid order-algo --data '{"instId":"BTC-USDT","algoOrdType":"grid","maxPx":"70000","minPx":"60000","gridNum":"20","runType":"1","sz":"1000"}'

# Check running strategies
okx trading-bot grid orders-pending --algoOrdType grid
```

### Scenario 4 — Algo Orders

```bash
# TP/SL conditional order
okx trade algo-order --instId BTC-USDT-SWAP --tdMode cross --side sell --ordType conditional --sz 1 --tpTriggerPx 75000 --tpOrdPx -1 --slTriggerPx 55000 --slOrdPx -1

# List pending algo orders
okx trade orders-algo-pending --ordType conditional
```

---

## AI Assistant Integration

Out-of-the-box support for **9+ AI coding assistants**. Add the project to your workspace and start chatting:

```
> What's the current BTC price and recent candlestick trend?
> Buy 100 USDT worth of BTC at market price
> How much balance do I have left?
```


| Platform           | Config File                                                            | How It Works                                                                                        |
| ------------------ | ---------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Claude Code**    | `[CLAUDE.md](./CLAUDE.md)` + `[.claude-plugin/](./.claude-plugin/)`    | Auto-discovers skills on startup. Also supports marketplace install.                                |
| **OpenClaw**       | `[.openclaw/](./.openclaw/)`                                           | Publish to ClawHub marketplace or install from source. See [install guide](./.openclaw/INSTALL.md). |
| **Cursor**         | `[.cursor-plugin/](./.cursor-plugin/)`                                 | Reads `SKILL.md` files from `[skills/](./skills/)` directory automatically.                         |
| **GitHub Copilot** | `[.github/copilot-instructions.md](./.github/copilot-instructions.md)` | Copilot reads instructions file for project context.                                                |
| **Windsurf**       | `[.windsurf/rules/](./.windsurf/rules/)`                               | Rules are loaded automatically with `trigger: always`.                                              |
| **Cline**          | `[.clinerules](./.clinerules)`                                         | Cline reads the rules file on session start.                                                        |
| **Continue.dev**   | `[.continue/config.yaml](./.continue/config.yaml)`                     | Context and rules injected via config.                                                              |
| **Codex CLI**      | `[.codex/](./.codex/)` + `[AGENTS.md](./AGENTS.md)`                    | Clone + symlink for native skill discovery. See [install guide](./.codex/INSTALL.md).               |
| **OpenCode**       | `[.opencode/](./.opencode/)` + `[AGENTS.md](./AGENTS.md)`              | Plugin + symlink for skill injection. See [install guide](./.opencode/INSTALL.md).                  |
| **Aider**          | `[CONVENTIONS.md](./CONVENTIONS.md)`                                   | Aider reads conventions file for project context.                                                   |


---

## Security

- API credentials are stored **locally only** — in `.env` files or environment variables, never sent to third-party servers
- All API requests are signed with HMAC-SHA256; your secret key never appears in any request
- `.env` is included in `.gitignore` by default
- Recommended: use a **read-only** API key for market queries, and a separate key with IP whitelist for trading

---

## How Authentication Works

OKX V5 API uses HMAC-SHA256 signature authentication:

```
prehash  = timestamp + method + requestPath + body
signature = Base64(HMAC-SHA256(prehash, secretKey))
```

Each request automatically includes these headers:

```
OK-ACCESS-KEY:        Your API Key
OK-ACCESS-SIGN:       Computed signature
OK-ACCESS-TIMESTAMP:  ISO format timestamp
OK-ACCESS-PASSPHRASE: Your passphrase
```

The CLI handles all of this internally. Just configure `.env` and go.

---

## Keywords

OKX API, OKX trading CLI, crypto trading API, spot trading, futures trading, grid trading, copy trading, DCA, AI coding assistant, Claude Code, Cursor, OpenClaw, GitHub Copilot, REST API, Node.js CLI.

## Links

- [okx-trader-cli on npm](https://www.npmjs.com/package/okx-trader-cli)
- [OKX V5 API Documentation](https://www.okx.com/docs-v5/zh/)
- [Apply for API Key](https://www.okx.com/account/my-api)
- [Simulated Trading Guide](https://www.okx.com/docs-v5/zh/#overview-demo-trading-services)

## License

Apache-2.0

