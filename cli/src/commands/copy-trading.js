import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerCopytradingCommands(program) {
  const ct = program.command('copy-trading').description('Copy trading operations');

  ct.command('current-subpositions')
    .description('Get current lead trader subpositions')
    .option('--instId <id>', 'Instrument ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/current-subpositions', opts));
    });

  ct.command('subpositions-history')
    .description('Get lead trader subpositions history')
    .option('--instId <id>', 'Instrument ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/subpositions-history', opts));
    });

  ct.command('algo-order')
    .description('Place copy trading algo order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/copytrading/algo-order', JSON.parse(opts.data)));
    });

  ct.command('close-subposition')
    .description('Close subposition')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/copytrading/close-subposition', JSON.parse(opts.data)));
    });

  ct.command('instruments')
    .description('Get copy trading instruments')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/instruments'));
    });

  ct.command('set-instruments')
    .description('Set copy trading instruments')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/copytrading/set-instruments', JSON.parse(opts.data)));
    });

  ct.command('profit-sharing-details')
    .description('Get profit sharing details')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/profit-sharing-details', opts));
    });

  ct.command('total-profit-sharing')
    .description('Get total profit sharing')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/total-profit-sharing'));
    });

  ct.command('config')
    .description('Get copy trading config')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/config'));
    });

  ct.command('first-copy-settings')
    .description('First copy settings')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/copytrading/first-copy-settings', JSON.parse(opts.data)));
    });

  ct.command('amend-copy-settings')
    .description('Amend copy settings')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/copytrading/amend-copy-settings', JSON.parse(opts.data)));
    });

  ct.command('stop')
    .description('Stop copy trading')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/copytrading/stop-copy-trading', JSON.parse(opts.data)));
    });

  ct.command('copy-settings')
    .description('Get copy settings')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/copytrading/copy-settings'));
    });

  ct.command('public-lead-traders')
    .description('Get public lead traders')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/copytrading/public-lead-traders', opts));
    });

  ct.command('public-weekly-pnl')
    .description('Get public weekly PnL')
    .requiredOption('--uniqueCode <code>', 'Unique code')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/copytrading/public-weekly-pnl', opts));
    });

  ct.command('public-pnl')
    .description('Get public PnL')
    .requiredOption('--uniqueCode <code>', 'Unique code')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/copytrading/public-pnl', opts));
    });

  ct.command('public-stats')
    .description('Get public stats')
    .requiredOption('--uniqueCode <code>', 'Unique code')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/copytrading/public-stats', opts));
    });

  ct.command('public-current-subpositions')
    .description('Get public current subpositions')
    .requiredOption('--uniqueCode <code>', 'Unique code')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/copytrading/public-current-subpositions', opts));
    });

  ct.command('public-subpositions-history')
    .description('Get public subpositions history')
    .requiredOption('--uniqueCode <code>', 'Unique code')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/copytrading/public-subpositions-history', opts));
    });

  return ct;
}
