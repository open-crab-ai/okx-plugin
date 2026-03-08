import { Command } from 'commander';
import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerTradeCommands(program) {
  const trade = program.command('trade').description('Order book trading operations');

  trade.command('order')
    .description('Place an order')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--tdMode <mode>', 'Trade mode: cash, cross, isolated')
    .requiredOption('--side <side>', 'Side: buy, sell')
    .requiredOption('--ordType <type>', 'Order type: market, limit, post_only, fok, ioc, optimal_limit_ioc, mmp, mmp_and_post_only')
    .requiredOption('--sz <size>', 'Size')
    .option('--ccy <ccy>', 'Currency')
    .option('--clOrdId <id>', 'Client order ID')
    .option('--tag <tag>', 'Order tag')
    .option('--posSide <side>', 'Position side: long, short, net')
    .option('--px <price>', 'Price')
    .option('--pxUsd <price>', 'Price in USD')
    .option('--pxVol <vol>', 'Price in volatility')
    .option('--reduceOnly', 'Reduce only')
    .option('--tgtCcy <ccy>', 'Target currency: base_ccy, quote_ccy')
    .option('--banAmend', 'Ban amend')
    .option('--quickMgnType <type>', 'Quick margin type')
    .option('--stpId <id>', 'Self-trade prevention ID')
    .option('--stpMode <mode>', 'STP mode')
    .option('--tpTriggerPx <px>', 'TP trigger price')
    .option('--tpOrdPx <px>', 'TP order price')
    .option('--slTriggerPx <px>', 'SL trigger price')
    .option('--slOrdPx <px>', 'SL order price')
    .option('--tpTriggerPxType <type>', 'TP trigger price type')
    .option('--slTriggerPxType <type>', 'SL trigger price type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/order', opts));
    });

  trade.command('batch-orders')
    .description('Place multiple orders (JSON array)')
    .requiredOption('--data <json>', 'JSON array of orders')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      const orders = JSON.parse(opts.data);
      output(await post(cfg, '/api/v5/trade/batch-orders', orders));
    });

  trade.command('cancel-order')
    .description('Cancel an order')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--ordId <id>', 'Order ID')
    .option('--clOrdId <id>', 'Client order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/cancel-order', opts));
    });

  trade.command('cancel-batch-orders')
    .description('Cancel multiple orders (JSON array)')
    .requiredOption('--data <json>', 'JSON array of cancel requests')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/cancel-batch-orders', JSON.parse(opts.data)));
    });

  trade.command('amend-order')
    .description('Amend an order')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--ordId <id>', 'Order ID')
    .option('--clOrdId <id>', 'Client order ID')
    .option('--reqId <id>', 'Request ID')
    .option('--newSz <size>', 'New size')
    .option('--newPx <price>', 'New price')
    .option('--newTpTriggerPx <px>', 'New TP trigger price')
    .option('--newTpOrdPx <px>', 'New TP order price')
    .option('--newSlTriggerPx <px>', 'New SL trigger price')
    .option('--newSlOrdPx <px>', 'New SL order price')
    .option('--newTpTriggerPxType <type>', 'New TP trigger price type')
    .option('--newSlTriggerPxType <type>', 'New SL trigger price type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/amend-order', opts));
    });

  trade.command('amend-batch-orders')
    .description('Amend multiple orders (JSON array)')
    .requiredOption('--data <json>', 'JSON array of amend requests')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/amend-batch-orders', JSON.parse(opts.data)));
    });

  trade.command('close-position')
    .description('Close position')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--mgnMode <mode>', 'Margin mode')
    .option('--posSide <side>', 'Position side')
    .option('--ccy <ccy>', 'Currency')
    .option('--autoCxl', 'Auto cancel')
    .option('--clOrdId <id>', 'Client order ID')
    .option('--tag <tag>', 'Tag')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/close-position', opts));
    });

  trade.command('get-order')
    .description('Get order details')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--ordId <id>', 'Order ID')
    .option('--clOrdId <id>', 'Client order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/order', opts));
    });

  trade.command('orders-pending')
    .description('Get pending orders')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--instFamily <family>', 'Instrument family')
    .option('--ordType <type>', 'Order type')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/orders-pending', opts));
    });

  trade.command('orders-history')
    .description('Get order history (7 days)')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--instFamily <family>', 'Instrument family')
    .option('--ordType <type>', 'Order type')
    .option('--state <state>', 'State')
    .option('--category <cat>', 'Category')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--begin <ts>', 'Begin timestamp')
    .option('--end <ts>', 'End timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/orders-history', opts));
    });

  trade.command('orders-history-archive')
    .description('Get order history (3 months)')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--instFamily <family>', 'Instrument family')
    .option('--ordType <type>', 'Order type')
    .option('--state <state>', 'State')
    .option('--category <cat>', 'Category')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--begin <ts>', 'Begin timestamp')
    .option('--end <ts>', 'End timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/orders-history-archive', opts));
    });

  trade.command('fills')
    .description('Get transaction details (3 days)')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--instFamily <family>', 'Instrument family')
    .option('--ordId <id>', 'Order ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--begin <ts>', 'Begin timestamp')
    .option('--end <ts>', 'End timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/fills', opts));
    });

  trade.command('fills-history')
    .description('Get transaction details (3 months)')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--instFamily <family>', 'Instrument family')
    .option('--ordId <id>', 'Order ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--begin <ts>', 'Begin timestamp')
    .option('--end <ts>', 'End timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/fills-history', opts));
    });

  trade.command('easy-convert-list')
    .description('Get easy convert currency list')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/easy-convert-currency-list'));
    });

  trade.command('easy-convert')
    .description('Easy convert')
    .requiredOption('--fromCcy <ccy>', 'From currencies (comma-separated)')
    .requiredOption('--toCcy <ccy>', 'To currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/easy-convert', { fromCcy: opts.fromCcy.split(','), toCcy: opts.toCcy }));
    });

  trade.command('easy-convert-history')
    .description('Get easy convert history')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/easy-convert-history', opts));
    });

  trade.command('one-click-repay-list')
    .description('Get one-click repay currency list')
    .option('--debtType <type>', 'Debt type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/one-click-repay-currency-list', opts));
    });

  trade.command('one-click-repay')
    .description('One-click repay')
    .requiredOption('--debtCcy <ccy>', 'Debt currencies (comma-separated)')
    .requiredOption('--repayCcy <ccy>', 'Repay currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/one-click-repay', { debtCcy: opts.debtCcy.split(','), repayCcy: opts.repayCcy }));
    });

  trade.command('one-click-repay-history')
    .description('Get one-click repay history')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/one-click-repay-history', opts));
    });

  trade.command('mass-cancel')
    .description('Mass cancel orders')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/mass-cancel', opts));
    });

  trade.command('cancel-all-after')
    .description('Cancel all after countdown')
    .requiredOption('--timeOut <seconds>', 'Timeout in seconds (0 to cancel)')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/cancel-all-after', { timeOut: opts.timeOut }));
    });

  trade.command('account-rate-limit')
    .description('Get account rate limit')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/account-rate-limit'));
    });

  trade.command('order-precheck')
    .description('Pre-check order')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--tdMode <mode>', 'Trade mode')
    .requiredOption('--side <side>', 'Side')
    .requiredOption('--ordType <type>', 'Order type')
    .requiredOption('--sz <size>', 'Size')
    .option('--px <price>', 'Price')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/order-precheck', opts));
    });

  // Algo orders
  trade.command('order-algo')
    .description('Place algo order (TP/SL, trigger, trailing stop, TWAP)')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--tdMode <mode>', 'Trade mode')
    .requiredOption('--side <side>', 'Side')
    .requiredOption('--ordType <type>', 'Algo order type: conditional, oco, trigger, move_order_stop, twap')
    .requiredOption('--sz <size>', 'Size')
    .option('--ccy <ccy>', 'Currency')
    .option('--posSide <side>', 'Position side')
    .option('--tpTriggerPx <px>', 'TP trigger price')
    .option('--tpOrdPx <px>', 'TP order price')
    .option('--slTriggerPx <px>', 'SL trigger price')
    .option('--slOrdPx <px>', 'SL order price')
    .option('--triggerPx <px>', 'Trigger price')
    .option('--orderPx <px>', 'Order price')
    .option('--triggerPxType <type>', 'Trigger price type')
    .option('--callbackRatio <ratio>', 'Callback ratio (trailing stop)')
    .option('--callbackSpread <spread>', 'Callback spread (trailing stop)')
    .option('--activePx <px>', 'Active price (trailing stop)')
    .option('--pxVar <var>', 'Price variance (TWAP)')
    .option('--pxSpread <spread>', 'Price spread (TWAP)')
    .option('--szLimit <limit>', 'Size limit (TWAP)')
    .option('--pxLimit <limit>', 'Price limit (TWAP)')
    .option('--timeInterval <sec>', 'Time interval (TWAP)')
    .option('--closeFraction <frac>', 'Close fraction')
    .option('--reduceOnly', 'Reduce only')
    .option('--quickMgnType <type>', 'Quick margin type')
    .option('--tag <tag>', 'Tag')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/order-algo', opts));
    });

  trade.command('cancel-algos')
    .description('Cancel algo orders (JSON array)')
    .requiredOption('--data <json>', 'JSON array [{algoId, instId}]')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/cancel-algos', JSON.parse(opts.data)));
    });

  trade.command('amend-algos')
    .description('Amend algo orders')
    .requiredOption('--data <json>', 'JSON of amend request')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/trade/amend-algos', JSON.parse(opts.data)));
    });

  trade.command('get-algo-order')
    .description('Get algo order details')
    .requiredOption('--algoId <id>', 'Algo order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/order-algo', opts));
    });

  trade.command('algo-orders-pending')
    .description('Get pending algo orders')
    .requiredOption('--ordType <type>', 'Algo order type')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/orders-algo-pending', opts));
    });

  trade.command('algo-orders-history')
    .description('Get algo order history')
    .requiredOption('--ordType <type>', 'Algo order type')
    .option('--instType <type>', 'Instrument type')
    .option('--instId <id>', 'Instrument ID')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/trade/orders-algo-history', opts));
    });

  return trade;
}
