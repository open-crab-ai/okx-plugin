import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerSpreadCommands(program) {
  const sprd = program.command('spread').description('Spread trading operations');

  sprd.command('order')
    .description('Place spread order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/sprd/order', JSON.parse(opts.data)));
    });

  sprd.command('cancel-order')
    .description('Cancel spread order')
    .requiredOption('--ordId <id>', 'Order ID')
    .option('--clOrdId <id>', 'Client order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/sprd/cancel-order', opts));
    });

  sprd.command('mass-cancel')
    .description('Cancel all spread orders')
    .requiredOption('--sprdId <id>', 'Spread ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/sprd/mass-cancel', opts));
    });

  sprd.command('amend-order')
    .description('Amend spread order')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/sprd/amend-order', JSON.parse(opts.data)));
    });

  sprd.command('get-order')
    .description('Get spread order')
    .option('--ordId <id>', 'Order ID')
    .option('--clOrdId <id>', 'Client order ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/sprd/order', opts));
    });

  sprd.command('orders-pending')
    .description('Get pending spread orders')
    .option('--sprdId <id>', 'Spread ID')
    .option('--ordType <type>', 'Order type')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/sprd/orders-pending', opts));
    });

  sprd.command('orders-history')
    .description('Get spread order history (21 days)')
    .option('--sprdId <id>', 'Spread ID')
    .option('--ordType <type>', 'Order type')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/sprd/orders-history', opts));
    });

  sprd.command('orders-history-archive')
    .description('Get spread order history (3 months)')
    .option('--sprdId <id>', 'Spread ID')
    .option('--ordType <type>', 'Order type')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/sprd/orders-history-archive', opts));
    });

  sprd.command('trades')
    .description('Get spread trades (7 days)')
    .option('--sprdId <id>', 'Spread ID')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/sprd/trades', opts));
    });

  sprd.command('spreads')
    .description('Get available spread instruments')
    .option('--baseCcy <ccy>', 'Base currency')
    .option('--instId <id>', 'Instrument ID')
    .option('--sprdId <id>', 'Spread ID')
    .option('--state <state>', 'State')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/sprd/spreads', opts));
    });

  sprd.command('books')
    .description('Get spread order book')
    .requiredOption('--sprdId <id>', 'Spread ID')
    .option('--sz <size>', 'Size')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/sprd/books', opts));
    });

  sprd.command('public-trades')
    .description('Get spread public trades')
    .requiredOption('--sprdId <id>', 'Spread ID')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/sprd/public-trades', opts));
    });

  return sprd;
}
