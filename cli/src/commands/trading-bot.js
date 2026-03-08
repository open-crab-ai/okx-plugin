import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerTradingBotCommands(program) {
  const bot = program.command('trading-bot').description('Trading bot / algo strategy operations');

  // Grid trading
  const grid = bot.command('grid').description('Grid trading');

  grid.command('order-algo')
    .description('Place grid algo order')
    .requiredOption('--data <json>', 'JSON body for grid order')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/order-algo', JSON.parse(opts.data)));
    });

  grid.command('amend-basic')
    .description('Amend grid algo basic params')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/amend-algo-basic-param', JSON.parse(opts.data)));
    });

  grid.command('amend-order')
    .description('Amend grid algo order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/amend-order-algo', JSON.parse(opts.data)));
    });

  grid.command('stop')
    .description('Stop grid algo')
    .requiredOption('--data <json>', 'JSON array [{algoId, instId, algoOrdType, stopType}]')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/stop-order-algo', JSON.parse(opts.data)));
    });

  grid.command('close-position')
    .description('Close grid contract position')
    .requiredOption('--algoId <id>', 'Algo order ID')
    .requiredOption('--mktClose', 'Market close')
    .option('--sz <size>', 'Size')
    .option('--px <price>', 'Price')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/close-position', opts));
    });

  grid.command('cancel-close-order')
    .description('Cancel grid close order')
    .requiredOption('--algoId <id>', 'Algo order ID')
    .requiredOption('--ordId <id>', 'Order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/cancel-close-order', opts));
    });

  grid.command('instant-trigger')
    .description('Trigger grid order instantly')
    .requiredOption('--algoId <id>', 'Algo order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/order-instant-trigger', opts));
    });

  grid.command('orders-pending')
    .description('Get pending grid orders')
    .requiredOption('--algoOrdType <type>', 'grid, contract_grid')
    .option('--algoId <id>', 'Algo ID')
    .option('--instId <id>', 'Instrument ID')
    .option('--instType <type>', 'Instrument type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/grid/orders-algo-pending', opts));
    });

  grid.command('orders-history')
    .description('Get grid order history')
    .requiredOption('--algoOrdType <type>', 'grid, contract_grid')
    .option('--algoId <id>', 'Algo ID')
    .option('--instId <id>', 'Instrument ID')
    .option('--instType <type>', 'Instrument type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/grid/orders-algo-history', opts));
    });

  grid.command('order-details')
    .description('Get grid order details')
    .requiredOption('--algoOrdType <type>', 'grid, contract_grid')
    .requiredOption('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/grid/orders-algo-details', opts));
    });

  grid.command('sub-orders')
    .description('Get grid sub-orders')
    .requiredOption('--algoId <id>', 'Algo ID')
    .requiredOption('--algoOrdType <type>', 'grid, contract_grid')
    .option('--type <type>', 'Sub-order type')
    .option('--groupId <id>', 'Group ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/grid/sub-orders', opts));
    });

  grid.command('positions')
    .description('Get grid contract positions')
    .requiredOption('--algoOrdType <type>', 'contract_grid')
    .option('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/grid/positions', opts));
    });

  grid.command('withdraw-income')
    .description('Withdraw grid income')
    .requiredOption('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/grid/withdraw-income', opts));
    });

  grid.command('ai-param')
    .description('Get grid AI parameters')
    .requiredOption('--algoOrdType <type>', 'grid, contract_grid')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--direction <dir>', 'Direction')
    .option('--duration <dur>', 'Duration')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/grid/ai-param', opts));
    });

  grid.command('rsi-back-testing')
    .description('RSI back testing')
    .requiredOption('--instId <id>', 'Instrument ID')
    .requiredOption('--timeframe <tf>', 'Timeframe')
    .option('--thold <n>', 'Threshold')
    .option('--timePeriod <n>', 'Time period')
    .option('--triggerCond <cond>', 'Trigger condition')
    .option('--duration <dur>', 'Duration')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/tradingBot/public/rsi-back-testing', opts));
    });

  // Signal trading
  const signal = bot.command('signal').description('Signal trading');

  signal.command('create')
    .description('Create signal')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/signal/create-signal', JSON.parse(opts.data)));
    });

  signal.command('list')
    .description('Get signals')
    .option('--signalSourceType <type>', 'Signal source type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/signals', opts));
    });

  signal.command('order-algo')
    .description('Place signal algo order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/signal/order-algo', JSON.parse(opts.data)));
    });

  signal.command('stop')
    .description('Stop signal algo')
    .requiredOption('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/signal/stop-order-algo', opts));
    });

  signal.command('orders-pending')
    .description('Get pending signal orders')
    .option('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/orders-algo-pending', opts));
    });

  signal.command('orders-history')
    .description('Get signal order history')
    .option('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/orders-algo-history', opts));
    });

  signal.command('order-details')
    .description('Get signal order details')
    .requiredOption('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/orders-algo-details', opts));
    });

  signal.command('positions')
    .description('Get signal positions')
    .requiredOption('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/positions', opts));
    });

  signal.command('positions-history')
    .description('Get signal positions history')
    .requiredOption('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/positions-history', opts));
    });

  signal.command('sub-orders')
    .description('Get signal sub-orders')
    .requiredOption('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/sub-orders', opts));
    });

  signal.command('event-history')
    .description('Get signal event history')
    .requiredOption('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/signal/event-history', opts));
    });

  // Recurring buy
  const recurring = bot.command('recurring').description('Recurring buy (DCA)');

  recurring.command('order-algo')
    .description('Place recurring buy order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/recurring/order-algo', JSON.parse(opts.data)));
    });

  recurring.command('amend')
    .description('Amend recurring buy order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/recurring/amend-order-algo', JSON.parse(opts.data)));
    });

  recurring.command('stop')
    .description('Stop recurring buy')
    .requiredOption('--data <json>', 'JSON array [{algoId}]')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/tradingBot/recurring/stop-order-algo', JSON.parse(opts.data)));
    });

  recurring.command('orders-pending')
    .description('Get pending recurring orders')
    .option('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/recurring/orders-algo-pending', opts));
    });

  recurring.command('orders-history')
    .description('Get recurring order history')
    .option('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/recurring/orders-algo-history', opts));
    });

  recurring.command('order-details')
    .description('Get recurring order details')
    .requiredOption('--algoId <id>', 'Algo ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/recurring/orders-algo-details', opts));
    });

  recurring.command('sub-orders')
    .description('Get recurring sub-orders')
    .requiredOption('--algoId <id>', 'Algo ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/tradingBot/recurring/sub-orders', opts));
    });

  return bot;
}
