import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerAssetCommands(program) {
  const asset = program.command('asset').description('Funding account operations');

  asset.command('currencies')
    .description('Get currency list')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/currencies', opts));
    });

  asset.command('balances')
    .description('Get funding account balance')
    .option('--ccy <ccy>', 'Currencies, comma-separated')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/balances', opts));
    });

  asset.command('non-tradable-assets')
    .description('Get non-tradable assets')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/non-tradable-assets', opts));
    });

  asset.command('asset-valuation')
    .description('Get asset valuation')
    .option('--ccy <ccy>', 'Valuation currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/asset-valuation', opts));
    });

  asset.command('transfer')
    .description('Transfer funds between accounts')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--amt <amount>', 'Amount')
    .requiredOption('--from <acct>', 'From account: 6=funding, 18=trading')
    .requiredOption('--to <acct>', 'To account: 6=funding, 18=trading')
    .option('--type <type>', 'Transfer type')
    .option('--subAcct <name>', 'Sub-account name')
    .option('--loanTrans', 'Loan transfer')
    .option('--clientId <id>', 'Client ID')
    .option('--omitPosRisk', 'Omit position risk')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/asset/transfer', opts));
    });

  asset.command('transfer-state')
    .description('Get transfer state')
    .option('--transId <id>', 'Transfer ID')
    .option('--clientId <id>', 'Client ID')
    .option('--type <type>', 'Transfer type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/transfer-state', opts));
    });

  asset.command('bills')
    .description('Get funding account bills')
    .option('--ccy <ccy>', 'Currency')
    .option('--type <type>', 'Bill type')
    .option('--clientId <id>', 'Client ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/bills', opts));
    });

  asset.command('deposit-address')
    .description('Get deposit address')
    .requiredOption('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/deposit-address', opts));
    });

  asset.command('deposit-history')
    .description('Get deposit history')
    .option('--ccy <ccy>', 'Currency')
    .option('--depId <id>', 'Deposit ID')
    .option('--fromWdId <id>', 'From withdrawal ID')
    .option('--txId <id>', 'Transaction ID')
    .option('--type <type>', 'Deposit type')
    .option('--state <state>', 'State')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/deposit-history', opts));
    });

  asset.command('withdrawal')
    .description('Withdraw')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--amt <amount>', 'Amount')
    .requiredOption('--dest <dest>', 'Destination: 3=internal, 4=on-chain')
    .requiredOption('--toAddr <addr>', 'To address')
    .requiredOption('--fee <fee>', 'Fee')
    .option('--chain <chain>', 'Chain')
    .option('--areaCode <code>', 'Area code')
    .option('--clientId <id>', 'Client ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/asset/withdrawal', opts));
    });

  asset.command('cancel-withdrawal')
    .description('Cancel withdrawal')
    .requiredOption('--wdId <id>', 'Withdrawal ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/asset/cancel-withdrawal', { wdId: opts.wdId }));
    });

  asset.command('withdrawal-history')
    .description('Get withdrawal history')
    .option('--ccy <ccy>', 'Currency')
    .option('--wdId <id>', 'Withdrawal ID')
    .option('--clientId <id>', 'Client ID')
    .option('--txId <id>', 'Transaction ID')
    .option('--type <type>', 'Type')
    .option('--state <state>', 'State')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/withdrawal-history', opts));
    });

  asset.command('deposit-withdraw-status')
    .description('Get deposit/withdrawal status')
    .option('--wdId <id>', 'Withdrawal ID')
    .option('--txId <id>', 'Transaction ID')
    .option('--ccy <ccy>', 'Currency')
    .option('--to <addr>', 'To address')
    .option('--chain <chain>', 'Chain')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/deposit-withdraw-status', opts));
    });

  asset.command('exchange-list')
    .description('Get exchange list (for internal transfers)')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/exchange-list'));
    });

  asset.command('convert-currencies')
    .description('Get convert (flash swap) currencies')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/convert/currencies'));
    });

  asset.command('convert-currency-pair')
    .description('Get convert currency pair')
    .requiredOption('--fromCcy <ccy>', 'From currency')
    .requiredOption('--toCcy <ccy>', 'To currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/convert/currency-pair', opts));
    });

  asset.command('convert-estimate-quote')
    .description('Estimate convert quote')
    .requiredOption('--baseCcy <ccy>', 'Base currency')
    .requiredOption('--quoteCcy <ccy>', 'Quote currency')
    .requiredOption('--side <side>', 'Side: buy, sell')
    .requiredOption('--rfqSz <size>', 'RFQ size')
    .requiredOption('--rfqSzCcy <ccy>', 'RFQ size currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/asset/convert/estimate-quote', opts));
    });

  asset.command('convert-trade')
    .description('Execute convert trade')
    .requiredOption('--quoteId <id>', 'Quote ID')
    .requiredOption('--baseCcy <ccy>', 'Base currency')
    .requiredOption('--quoteCcy <ccy>', 'Quote currency')
    .requiredOption('--side <side>', 'Side')
    .requiredOption('--sz <size>', 'Size')
    .requiredOption('--szCcy <ccy>', 'Size currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/asset/convert/trade', opts));
    });

  asset.command('convert-history')
    .description('Get convert history')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .option('--tag <tag>', 'Tag')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/convert/history', opts));
    });

  return asset;
}
