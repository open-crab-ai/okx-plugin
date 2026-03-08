import { Command } from 'commander';
import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerAccountCommands(program) {
  const account = program.command('account').description('Trading account operations');

  account.command('instruments')
    .description('Get instruments for trading account')
    .requiredOption('--instType <type>', 'Instrument type: SPOT, MARGIN, SWAP, FUTURES, OPTION')
    .option('--instFamily <family>', 'Instrument family')
    .option('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/instruments', opts));
    });

  account.command('balance')
    .description('Get account balance')
    .option('--ccy <currencies>', 'Currencies, comma-separated')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/balance', opts));
    });

  account.command('positions')
    .description('Get positions')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--posId <id>', 'Position ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/positions', opts));
    });

  account.command('positions-history')
    .description('Get historical positions')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--mgnMode <mode>', 'Margin mode: cross, isolated')
    .option('--type <type>', 'Close type')
    .option('--posId <id>', 'Position ID')
    .option('--after <ts>', 'Pagination: before this timestamp')
    .option('--before <ts>', 'Pagination: after this timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/positions-history', opts));
    });

  account.command('position-risk')
    .description('Get account position risk')
    .option('--instType <type>', 'Instrument type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/account-position-risk', opts));
    });

  account.command('bills')
    .description('Get bills (recent 7 days)')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--ccy <ccy>', 'Currency')
    .option('--mgnMode <mode>', 'Margin mode')
    .option('--ctType <type>', 'Contract type')
    .option('--type <type>', 'Bill type')
    .option('--subType <type>', 'Bill sub-type')
    .option('--after <id>', 'Pagination after')
    .option('--before <id>', 'Pagination before')
    .option('--begin <ts>', 'Start timestamp')
    .option('--end <ts>', 'End timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/bills', opts));
    });

  account.command('bills-archive')
    .description('Get bills (recent 3 months)')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--ccy <ccy>', 'Currency')
    .option('--mgnMode <mode>', 'Margin mode')
    .option('--ctType <type>', 'Contract type')
    .option('--type <type>', 'Bill type')
    .option('--subType <type>', 'Bill sub-type')
    .option('--after <id>', 'Pagination after')
    .option('--before <id>', 'Pagination before')
    .option('--begin <ts>', 'Start timestamp')
    .option('--end <ts>', 'End timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/bills-archive', opts));
    });

  account.command('config')
    .description('Get account configuration')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/config'));
    });

  account.command('set-position-mode')
    .description('Set position mode')
    .requiredOption('--posMode <mode>', 'Position mode: long_short_mode, net_mode')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-position-mode', { posMode: opts.posMode }));
    });

  account.command('set-leverage')
    .description('Set leverage')
    .requiredOption('--lever <lever>', 'Leverage')
    .requiredOption('--mgnMode <mode>', 'Margin mode: cross, isolated')
    .option('--instId <id>', 'Instrument ID')
    .option('--ccy <ccy>', 'Currency')
    .option('--posSide <side>', 'Position side')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-leverage', opts));
    });

  account.command('max-size')
    .description('Get maximum order size')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--tdMode <mode>', 'Trade mode: cash, cross, isolated')
    .option('--ccy <ccy>', 'Currency')
    .option('--px <price>', 'Price')
    .option('--leverage <n>', 'Leverage')
    .option('--unSpotOffset', 'Unhedged spot offset')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/max-size', opts));
    });

  account.command('max-avail-size')
    .description('Get maximum available tradable amount')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--tdMode <mode>', 'Trade mode')
    .option('--ccy <ccy>', 'Currency')
    .option('--reduceOnly', 'Reduce only')
    .option('--unSpotOffset', 'Unhedged spot offset')
    .option('--quickMgnType <type>', 'Quick margin type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/max-avail-size', opts));
    });

  account.command('adjust-margin')
    .description('Increase/decrease margin for isolated position')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--posSide <side>', 'Position side')
    .requiredOption('--type <type>', 'add or reduce')
    .requiredOption('--amt <amount>', 'Amount')
    .option('--ccy <ccy>', 'Currency')
    .option('--auto', 'Auto')
    .option('--loanTrans', 'Loan transfer')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/position/margin-balance', opts));
    });

  account.command('leverage-info')
    .description('Get leverage info')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--mgnMode <mode>', 'Margin mode')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/leverage-info', opts));
    });

  account.command('adjust-leverage-info')
    .description('Get leverage estimation info')
    .requiredOption('--instType <type>', 'Instrument type')
    .requiredOption('--mgnMode <mode>', 'Margin mode')
    .requiredOption('--lever <lever>', 'Leverage')
    .option('--instId <id>', 'Instrument ID')
    .option('--ccy <ccy>', 'Currency')
    .option('--posSide <side>', 'Position side')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/adjust-leverage-info', opts));
    });

  account.command('max-loan')
    .description('Get max loan of instrument')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--mgnMode <mode>', 'Margin mode')
    .option('--mgnCcy <ccy>', 'Margin currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/max-loan', opts));
    });

  account.command('trade-fee')
    .description('Get fee rates')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/trade-fee', opts));
    });

  account.command('interest-accrued')
    .description('Get interest accrued data')
    .option('--type <type>', 'Type')
    .option('--ccy <ccy>', 'Currency')
    .option('--instId <id>', 'Instrument ID')
    .option('--mgnMode <mode>', 'Margin mode')
    .option('--after <id>', 'Pagination after')
    .option('--before <id>', 'Pagination before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/interest-accrued', opts));
    });

  account.command('interest-rate')
    .description('Get user current interest rate')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/interest-rate', opts));
    });

  account.command('set-greeks')
    .description('Set greeks display type (PA/BS)')
    .requiredOption('--greeksType <type>', 'Greeks type: PA or BS')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-greeks', { greeksType: opts.greeksType }));
    });

  account.command('set-isolated-mode')
    .description('Set isolated margin trading mode')
    .requiredOption('--isoMode <mode>', 'Isolated mode: automatic, autonomy')
    .requiredOption('--type <type>', 'Type: MARGIN, CONTRACTS')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-isolated-mode', opts));
    });

  account.command('max-withdrawal')
    .description('Get max withdrawal')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/max-withdrawal', opts));
    });

  account.command('risk-state')
    .description('Get account risk state')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/risk-state'));
    });

  account.command('interest-limits')
    .description('Get borrow interest and limit')
    .option('--type <type>', 'Type')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/interest-limits', opts));
    });

  account.command('spot-borrow-repay')
    .description('Manual borrow or repay')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--side <side>', 'borrow or repay')
    .requiredOption('--amt <amount>', 'Amount')
    .option('--ordId <id>', 'Order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/spot-manual-borrow-repay', opts));
    });

  account.command('set-auto-repay')
    .description('Set auto repay')
    .requiredOption('--autoRepay', 'Enable auto repay')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-auto-repay', { autoRepay: opts.autoRepay ? true : false }));
    });

  account.command('spot-borrow-repay-history')
    .description('Get borrow/repay history')
    .option('--ccy <ccy>', 'Currency')
    .option('--type <type>', 'Type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/spot-borrow-repay-history', opts));
    });

  account.command('greeks')
    .description('Get account greeks')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/greeks', opts));
    });

  account.command('position-tiers')
    .description('Get position tiers (portfolio margin)')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/position-tiers', opts));
    });

  account.command('set-account-level')
    .description('Set account mode')
    .requiredOption('--acctLv <level>', 'Account level: 1=simple, 2=single-ccy margin, 3=multi-ccy margin, 4=portfolio margin')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-account-level', { acctLv: opts.acctLv }));
    });

  account.command('activate-option')
    .description('Activate option trading')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/activate-option', {}));
    });

  account.command('set-auto-loan')
    .description('Set auto loan')
    .requiredOption('--autoLoan', 'Enable auto loan')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-auto-loan', { autoLoan: opts.autoLoan ? true : false }));
    });

  account.command('set-collateral-assets')
    .description('Set collateral assets')
    .requiredOption('--ccy <currencies>', 'Currencies, comma-separated')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/set-collateral-assets', { ccy: opts.ccy }));
    });

  account.command('collateral-assets')
    .description('Get collateral assets')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/collateral-assets', opts));
    });

  account.command('mmp-reset')
    .description('Reset MMP status')
    .requiredOption('--instFamily <family>', 'Instrument family')
    .requiredOption('--instType <type>', 'Instrument type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/mmp-reset', opts));
    });

  account.command('set-mmp')
    .description('Set MMP config')
    .requiredOption('--instFamily <family>', 'Instrument family')
    .requiredOption('--timeInterval <ms>', 'Time interval in ms')
    .requiredOption('--frozenInterval <ms>', 'Frozen interval in ms')
    .requiredOption('--qtyLimit <n>', 'Quantity limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/account/mmp-config', opts));
    });

  account.command('mmp-config')
    .description('Get MMP config')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/mmp-config', opts));
    });

  return account;
}
