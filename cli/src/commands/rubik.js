import { getConfig } from '../utils/config.js';
import { get, output } from '../utils/client.js';

export function registerRubikCommands(program) {
  const rubik = program.command('rubik').description('Trading big data analytics');

  rubik.command('support-coin')
    .description('Get supported coins')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/trading-data/support-coin'));
    });

  rubik.command('open-interest-history')
    .description('Get contracts open interest history')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--period <period>', 'Period: 5m, 1H, 1D')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/contracts/open-interest-history', opts));
    });

  rubik.command('taker-volume')
    .description('Get taker volume (spot)')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--instType <type>', 'SPOT')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/taker-volume', opts));
    });

  rubik.command('taker-volume-contract')
    .description('Get taker volume (contract)')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--period <period>', 'Period')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/taker-volume-contract', opts));
    });

  rubik.command('margin-loan-ratio')
    .description('Get margin lending ratio')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/margin/loan-ratio', opts));
    });

  rubik.command('long-short-account-ratio-top')
    .description('Get top trader long/short account ratio')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--period <period>', 'Period')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/contracts/long-short-account-ratio-contract-top-trader', opts));
    });

  rubik.command('long-short-position-ratio-top')
    .description('Get top trader long/short position ratio')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--period <period>', 'Period')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/contracts/long-short-position-ratio-contract-top-trader', opts));
    });

  rubik.command('long-short-account-ratio')
    .description('Get long/short account ratio')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--period <period>', 'Period')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/contracts/long-short-account-ratio-contract', opts));
    });

  rubik.command('open-interest-volume')
    .description('Get contracts open interest and volume')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--begin <ts>', 'Begin')
    .option('--end <ts>', 'End')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/contracts/open-interest-volume', opts));
    });

  rubik.command('option-open-interest-volume')
    .description('Get option open interest and volume')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/option/open-interest-volume', opts));
    });

  rubik.command('option-oi-volume-ratio')
    .description('Get put/call open interest volume ratio')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/option/open-interest-volume-ratio', opts));
    });

  rubik.command('option-oi-volume-expiry')
    .description('Get open interest and volume by expiry')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/option/open-interest-volume-expiry', opts));
    });

  rubik.command('option-oi-volume-strike')
    .description('Get open interest and volume by strike')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--expTime <time>', 'Expiry time')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/option/open-interest-volume-strike', opts));
    });

  rubik.command('option-taker-block-volume')
    .description('Get put/call taker block volume')
    .requiredOption('--ccy <ccy>', 'Currency')
    .option('--period <period>', 'Period')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rubik/stat/option/taker-block-volume', opts));
    });

  return rubik;
}
