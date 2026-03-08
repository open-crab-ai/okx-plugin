import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerRfqCommands(program) {
  const rfq = program.command('rfq').description('Block trading (RFQ) operations');

  rfq.command('counterparties')
    .description('Get counterparties')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/rfq/counterparties'));
    });

  rfq.command('create-rfq')
    .description('Create RFQ')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/create-rfq', JSON.parse(opts.data)));
    });

  rfq.command('cancel-rfq')
    .description('Cancel RFQ')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/cancel-rfq', JSON.parse(opts.data)));
    });

  rfq.command('cancel-all-rfqs')
    .description('Cancel all RFQs')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/cancel-all-rfqs', {}));
    });

  rfq.command('execute-quote')
    .description('Execute quote')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/execute-quote', JSON.parse(opts.data)));
    });

  rfq.command('create-quote')
    .description('Create quote')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/create-quote', JSON.parse(opts.data)));
    });

  rfq.command('cancel-quote')
    .description('Cancel quote')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/cancel-quote', JSON.parse(opts.data)));
    });

  rfq.command('cancel-all-quotes')
    .description('Cancel all quotes')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/rfq/cancel-all-quotes', {}));
    });

  rfq.command('rfqs')
    .description('Get RFQ list')
    .option('--rfqId <id>', 'RFQ ID')
    .option('--clRfqId <id>', 'Client RFQ ID')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/rfq/rfqs', opts));
    });

  rfq.command('quotes')
    .description('Get quote list')
    .option('--rfqId <id>', 'RFQ ID')
    .option('--clRfqId <id>', 'Client RFQ ID')
    .option('--quoteId <id>', 'Quote ID')
    .option('--clQuoteId <id>', 'Client quote ID')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/rfq/quotes', opts));
    });

  rfq.command('trades')
    .description('Get RFQ trades')
    .option('--rfqId <id>', 'RFQ ID')
    .option('--clRfqId <id>', 'Client RFQ ID')
    .option('--quoteId <id>', 'Quote ID')
    .option('--clQuoteId <id>', 'Client quote ID')
    .option('--state <state>', 'State')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/rfq/trades', opts));
    });

  rfq.command('public-trades')
    .description('Get public block trades')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/rfq/public-trades', opts));
    });

  return rfq;
}
