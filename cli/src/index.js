#!/usr/bin/env node

import { Command } from 'commander';
import { registerAccountCommands } from './commands/account.js';
import { registerTradeCommands } from './commands/trade.js';
import { registerMarketCommands } from './commands/market.js';
import { registerPublicCommands } from './commands/public.js';
import { registerAssetCommands } from './commands/asset.js';
import { registerTradingBotCommands } from './commands/trading-bot.js';
import { registerCopytradingCommands } from './commands/copy-trading.js';
import { registerRubikCommands } from './commands/rubik.js';
import { registerRfqCommands } from './commands/rfq.js';
import { registerSpreadCommands } from './commands/spread.js';
import { registerFinanceCommands } from './commands/finance.js';
import { registerSubaccountCommands } from './commands/subaccount.js';
import { registerSystemCommands } from './commands/system.js';

const program = new Command();

program
  .name('okx')
  .description('OKX V5 REST API CLI — Full trading API for AI coding assistants')
  .version('1.0.0')
  .option('--apiKey <key>', 'OKX API Key (or set OKX_API_KEY env)')
  .option('--secretKey <key>', 'OKX Secret Key (or set OKX_SECRET_KEY env)')
  .option('--passphrase <pass>', 'OKX Passphrase (or set OKX_PASSPHRASE env)')
  .option('--baseUrl <url>', 'Base URL (default: https://www.okx.com)')
  .option('--simulated', 'Use simulated trading environment');

registerAccountCommands(program);
registerTradeCommands(program);
registerMarketCommands(program);
registerPublicCommands(program);
registerAssetCommands(program);
registerTradingBotCommands(program);
registerCopytradingCommands(program);
registerRubikCommands(program);
registerRfqCommands(program);
registerSpreadCommands(program);
registerFinanceCommands(program);
registerSubaccountCommands(program);
registerSystemCommands(program);

program.parseAsync(process.argv).catch((err) => {
  console.error(JSON.stringify({ error: err.message }));
  process.exit(1);
});
