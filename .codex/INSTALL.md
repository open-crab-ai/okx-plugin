# Installing OKX V5 Skills for Codex CLI

Enable OKX V5 API skills in Codex via native skill discovery. Clone, install the CLI, and symlink.

## Prerequisites

- Git
- Node.js >= 18
- OKX API credentials from [OKX Account](https://www.okx.com/account/my-api)

## Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/open-crab-ai/okx-plugin ~/.codex/okx-plugin
   ```

2. **Install the CLI:**

   ```bash
   npm install -g okx-trader-cli
   ```

3. **Create the skills symlink:**

   Codex discovers skills from `~/.agents/skills/`. Create a symlink so it finds the OKX skills:

   ```bash
   mkdir -p ~/.agents/skills
   ln -s ~/.codex/okx-plugin/skills ~/.agents/skills/okx-plugin
   ```

   **Windows (PowerShell):**

   ```powershell
   New-Item -ItemType Directory -Force -Path "$env:USERPROFILE\.agents\skills"
   cmd /c mklink /J "$env:USERPROFILE\.agents\skills\okx-plugin" "$env:USERPROFILE\.codex\okx-plugin\skills"
   ```

4. **Configure API credentials:**

   Create `~/.codex/okx-plugin/.env`:

   ```
   OKX_API_KEY=your-api-key
   OKX_SECRET_KEY=your-secret-key
   OKX_PASSPHRASE=your-passphrase
   ```

   Alternatively, export them as environment variables before launching Codex.

5. **Restart Codex** (quit and relaunch the CLI) to discover the skills.

## Verify

```bash
# Check symlink
ls -la ~/.agents/skills/okx-plugin

# Test CLI (no auth needed)
okx system status
okx market ticker --instId BTC-USDT
```

You should see 13 skill directories and get valid API responses.

## Available Skills

| Skill | When to Use |
|-------|-------------|
| `okx-account` | Trading account: balance, positions, leverage, margin, bills, risk |
| `okx-trade` | Order placement, cancellation, amendment, batch ops, algo orders (TP/SL, trigger, trailing, TWAP) |
| `okx-market` | Tickers, order book depth, K-line/candles, trades, index data |
| `okx-public` | Instruments, funding rate, open interest, mark price, position tiers |
| `okx-asset` | Funding balance, transfers, deposits, withdrawals, flash swap |
| `okx-trading-bot` | Grid trading (spot/contract), signal trading, recurring buy (DCA) |
| `okx-copy-trading` | Copy trading: lead/follow, profit sharing, public stats |
| `okx-rubik` | Trading analytics: OI history, long/short ratios, taker volume |
| `okx-rfq` | Block trading: RFQ creation, quotes, counterparties |
| `okx-spread` | Spread trading: orders, instruments, order book |
| `okx-finance` | Staking (ETH/SOL/DeFi), savings/earn, flexible loans |
| `okx-subaccount` | Sub-account creation, API keys, permissions, transfers |
| `okx-system` | System status, maintenance schedule, announcements |

## Usage Tips

- All CLI option names match the OKX V5 API parameter names exactly (e.g. `--instId`, `--tdMode`, `--ordType`)
- Public endpoints (market, public, system) work without API credentials
- Add `--simulated` flag for simulated/demo trading
- Each skill's `SKILL.md` contains the full command reference with all parameters

## Updating

```bash
cd ~/.codex/okx-plugin && git pull
npm install -g okx-trader-cli
```

Skills update instantly through the symlink — no need to restart Codex.

## Uninstalling

```bash
rm ~/.agents/skills/okx-plugin
npm unlink -g okx-trader-cli
```

Optionally delete the clone:

```bash
rm -rf ~/.codex/okx-plugin
```
