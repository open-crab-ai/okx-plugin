import { getConfig } from '../utils/config.js';
import { get, output } from '../utils/client.js';

export function registerPublicCommands(program) {
  const pub = program.command('public').description('Public data (no auth required)');

  pub.command('instruments')
    .description('Get instruments')
    .requiredOption('--instType <type>', 'Instrument type: SPOT, MARGIN, SWAP, FUTURES, OPTION')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .option('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/instruments', opts));
    });

  pub.command('delivery-exercise-history')
    .description('Get delivery/exercise history')
    .requiredOption('--instType <type>', 'FUTURES or OPTION')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/delivery-exercise-history', opts));
    });

  pub.command('open-interest')
    .description('Get open interest')
    .requiredOption('--instType <type>', 'SWAP, FUTURES, OPTION')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .option('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/open-interest', opts));
    });

  pub.command('funding-rate')
    .description('Get funding rate')
    .requiredOption('--instId <id>', 'Instrument ID (SWAP)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/funding-rate', opts));
    });

  pub.command('funding-rate-history')
    .description('Get funding rate history')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/funding-rate-history', opts));
    });

  pub.command('price-limit')
    .description('Get price limit')
    .requiredOption('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/price-limit', opts));
    });

  pub.command('opt-summary')
    .description('Get option market data')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .option('--expTime <time>', 'Expiry time')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/opt-summary', opts));
    });

  pub.command('estimated-price')
    .description('Get estimated delivery/exercise price')
    .requiredOption('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/estimated-price', opts));
    });

  pub.command('discount-rate')
    .description('Get discount rate and interest-free quota')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/discount-rate-interest-free-quota', opts));
    });

  pub.command('time')
    .description('Get system time')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/time'));
    });

  pub.command('mark-price')
    .description('Get mark price')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/mark-price', opts));
    });

  pub.command('position-tiers')
    .description('Get position tiers')
    .requiredOption('--instType <type>', 'MARGIN, SWAP, FUTURES, OPTION')
    .requiredOption('--tdMode <mode>', 'Trade mode')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .option('--instId <id>', 'Instrument ID')
    .option('--tier <tier>', 'Tier')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/position-tiers', opts));
    });

  pub.command('interest-rate-loan-quota')
    .description('Get interest rate and loan quota')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/interest-rate-loan-quota'));
    });

  pub.command('underlying')
    .description('Get underlying')
    .requiredOption('--instType <type>', 'Instrument type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/underlying', opts));
    });

  pub.command('insurance-fund')
    .description('Get insurance fund')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--type <type>', 'Type')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .option('--ccy <ccy>', 'Currency')
    .option('--before <ts>', 'Before')
    .option('--after <ts>', 'After')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/insurance-fund', opts));
    });

  pub.command('convert-contract-coin')
    .description('Convert between contract and coin')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--sz <size>', 'Size')
    .option('--type <type>', 'Type: 1=coin to contract, 2=contract to coin')
    .option('--px <price>', 'Price')
    .option('--unit <unit>', 'Unit: coin or usds')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/convert-contract-coin', opts));
    });

  pub.command('instrument-tick-bands')
    .description('Get instrument tick bands')
    .requiredOption('--instType <type>', 'OPTION')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/instrument-tick-bands', opts));
    });

  pub.command('premium-history')
    .description('Get premium history')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/premium-history', opts));
    });

  pub.command('economic-calendar')
    .description('Get economic calendar')
    .option('--region <region>', 'Region')
    .option('--importance <level>', 'Importance')
    .option('--before <ts>', 'Before')
    .option('--after <ts>', 'After')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/economic-calendar', opts));
    });

  pub.command('estimated-settlement-info')
    .description('Get estimated settlement info')
    .requiredOption('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/estimated-settlement-info', opts));
    });

  pub.command('settlement-history')
    .description('Get settlement history')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/public/settlement-history', opts));
    });

  return pub;
}
