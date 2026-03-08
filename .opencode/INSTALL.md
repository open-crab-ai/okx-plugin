# Installing OKX V5 Skills for OpenCode

## Prerequisites

- [OpenCode.ai](https://opencode.ai) installed
- Git installed
- Node.js >= 18
- OKX API credentials from [OKX Account](https://www.okx.com/account/my-api)

## Installation Steps

### 1. Clone the Repository

```bash
git clone https://github.com/open-crab-ai/okx-skills ~/.config/opencode/okx-skills
```

### 2. Install the CLI

```bash
npm install -g okx-trader-cli
```

### 3. Register the Plugin

Create a symlink so OpenCode discovers the plugin on startup:

```bash
mkdir -p ~/.config/opencode/plugins
rm -f ~/.config/opencode/plugins/okx-skills.js
ln -s ~/.config/opencode/okx-skills/.opencode/plugins/okx-skills.js ~/.config/opencode/plugins/okx-skills.js
```

The plugin injects skill context into OpenCode's system prompt, enabling automatic skill routing.

### 4. Symlink Skills

Create a symlink so OpenCode's native `skill` tool discovers the skills:

```bash
mkdir -p ~/.config/opencode/skills
rm -rf ~/.config/opencode/skills/okx-skills
ln -s ~/.config/opencode/okx-skills/skills ~/.config/opencode/skills/okx-skills
```

### 5. Configure API Credentials

Create `~/.config/opencode/okx-skills/.env`:

```
OKX_API_KEY=your-api-key
OKX_SECRET_KEY=your-secret-key
OKX_PASSPHRASE=your-passphrase
```

Alternatively, export them as environment variables before launching OpenCode.

### 6. Restart OpenCode

Restart OpenCode. The plugin will automatically inject skill context into the system prompt.

Verify by asking:

```
> What's the current BTC price?
> Check my account balance
> Show me ETH 1h candles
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

## Loading a Skill Manually

Use OpenCode's native `skill` tool to load a specific skill:

```
use skill tool to load okx-skills/okx-market
use skill tool to load okx-skills/okx-trade
```

## Usage Tips

- All CLI option names match the OKX V5 API parameter names exactly (e.g. `--instId`, `--tdMode`, `--ordType`)
- Public endpoints (market, public, system) work without API credentials
- Add `--simulated` flag for simulated/demo trading
- Each skill's `SKILL.md` contains the full command reference with all parameters

## Updating

```bash
cd ~/.config/opencode/okx-skills && git pull
npm install -g okx-trader-cli
```

Skills update instantly through the symlinks.

## Troubleshooting

### Plugin not loading

1. Check plugin symlink: `ls -l ~/.config/opencode/plugins/okx-skills.js`
2. Check source exists: `ls ~/.config/opencode/okx-skills/.opencode/plugins/okx-skills.js`
3. Check OpenCode logs for errors
4. Make sure you restarted OpenCode after creating the symlink

### Skills not found

1. Check skills symlink: `ls -l ~/.config/opencode/skills/okx-skills`
2. Verify it points to: `~/.config/opencode/okx-skills/skills`
3. Use `skill` tool in OpenCode to list discovered skills

### CLI not found

1. Verify install: `which okx`
2. Re-install: `npm install -g okx-trader-cli`
3. Make sure `~/.local/bin` or npm global bin is in your `PATH`

### Authentication errors

1. Verify `.env` file exists: `cat ~/.config/opencode/okx-skills/.env`
2. Check credentials are correct at [OKX API Management](https://www.okx.com/account/my-api)
3. Ensure API key has the required permissions (Trade, Read) for the endpoint you're calling

## Uninstalling

```bash
rm ~/.config/opencode/plugins/okx-skills.js
rm ~/.config/opencode/skills/okx-skills
npm unlink -g okx-trader-cli
```

Optionally delete the clone:

```bash
rm -rf ~/.config/opencode/okx-skills
```
