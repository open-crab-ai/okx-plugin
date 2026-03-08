# OKX Skills for OpenClaw — ClawHub Marketplace

## Install from ClawHub

In OpenClaw, search for `okx-plugin` in the ClawHub marketplace, or install directly:

```bash
# Install all 13 OKX skills from ClawHub
openclaw skills install okx-plugin
```

After installation, configure your API credentials:

```bash
export OKX_API_KEY="your-api-key"
export OKX_SECRET_KEY="your-secret-key"
export OKX_PASSPHRASE="your-passphrase"
```

Then start chatting:

```
> What's the current BTC price?
> Check my account balance
> Place a limit buy order for 0.01 BTC at 60000
```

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

## Manual Installation (Alternative)

If you prefer to install from source:

```bash
# Clone
git clone https://github.com/open-crab-ai/okx-plugin ~/.openclaw/skills/okx-plugin

# Install CLI
npm install -g okx-trader-cli

# Configure credentials
cat > ~/.openclaw/skills/okx-plugin/.env << 'EOF'
OKX_API_KEY=your-api-key
OKX_SECRET_KEY=your-secret-key
OKX_PASSPHRASE=your-passphrase
EOF
```

Restart OpenClaw to discover the skills.

## Usage Tips

- All CLI option names match the OKX V5 API parameter names exactly (e.g. `--instId`, `--tdMode`, `--ordType`)
- Public endpoints (market, public, rubik, system) work without API credentials
- Add `--simulated` flag for simulated/demo trading
- Each skill's `SKILL.md` contains the full command reference with all parameters

## Updating

```bash
openclaw skills update okx-plugin
```

Or if installed from source:

```bash
cd ~/.openclaw/skills/okx-plugin && git pull
npm install -g okx-trader-cli
```

## Uninstalling

```bash
openclaw skills remove okx-plugin
```

Or if installed manually:

```bash
npm unlink -g okx-trader-cli
rm -rf ~/.openclaw/skills/okx-plugin
```
