import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerFinanceCommands(program) {
  const finance = program.command('finance').description('Financial products (staking, savings, loans)');

  // Staking DeFi
  const staking = finance.command('staking').description('Staking DeFi');

  staking.command('offers')
    .description('Get staking offers')
    .option('--productId <id>', 'Product ID')
    .option('--protocolType <type>', 'Protocol type')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/offers', opts));
    });

  staking.command('purchase')
    .description('Purchase staking product')
    .requiredOption('--productId <id>', 'Product ID')
    .requiredOption('--investData <json>', 'Investment data JSON array')
    .option('--tag <tag>', 'Tag')
    .option('--term <term>', 'Term')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      const body = { productId: opts.productId, investData: JSON.parse(opts.investData) };
      if (opts.tag) body.tag = opts.tag;
      if (opts.term) body.term = opts.term;
      output(await post(cfg, '/api/v5/finance/staking-defi/purchase', body));
    });

  staking.command('redeem')
    .description('Redeem staking product')
    .requiredOption('--ordId <id>', 'Order ID')
    .requiredOption('--protocolType <type>', 'Protocol type')
    .option('--allowEarlyRedeem', 'Allow early redeem')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/staking-defi/redeem', opts));
    });

  staking.command('cancel')
    .description('Cancel staking redemption')
    .requiredOption('--ordId <id>', 'Order ID')
    .requiredOption('--protocolType <type>', 'Protocol type')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/staking-defi/cancel', opts));
    });

  staking.command('orders-active')
    .description('Get active staking orders')
    .option('--productId <id>', 'Product ID')
    .option('--protocolType <type>', 'Protocol type')
    .option('--ccy <ccy>', 'Currency')
    .option('--state <state>', 'State')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/orders-active', opts));
    });

  staking.command('orders-history')
    .description('Get staking order history')
    .option('--productId <id>', 'Product ID')
    .option('--protocolType <type>', 'Protocol type')
    .option('--ccy <ccy>', 'Currency')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/orders-history', opts));
    });

  // ETH Staking
  const eth = finance.command('eth-staking').description('ETH Staking');

  eth.command('product-info')
    .description('Get ETH staking product info')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/eth/product-info'));
    });

  eth.command('purchase')
    .description('Purchase ETH staking')
    .requiredOption('--amt <amount>', 'Amount')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/staking-defi/eth/purchase', { amt: opts.amt }));
    });

  eth.command('redeem')
    .description('Redeem ETH staking')
    .requiredOption('--amt <amount>', 'Amount')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/staking-defi/eth/redeem', { amt: opts.amt }));
    });

  eth.command('balance')
    .description('Get ETH staking balance')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/eth/balance'));
    });

  eth.command('history')
    .description('Get ETH staking purchase/redeem history')
    .option('--type <type>', 'Type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/eth/purchase-redeem-history', opts));
    });

  eth.command('apy-history')
    .description('Get ETH staking APY history')
    .option('--days <n>', 'Days')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/staking-defi/eth/apy-history', opts));
    });

  // Savings
  const savings = finance.command('savings').description('Savings / Earn');

  savings.command('balance')
    .description('Get savings balance')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/savings/balance', opts));
    });

  savings.command('purchase-redempt')
    .description('Purchase or redeem savings')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--amt <amount>', 'Amount')
    .requiredOption('--side <side>', 'purchase or redempt')
    .option('--rate <rate>', 'Lending rate')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/savings/purchase-redempt', opts));
    });

  savings.command('set-lending-rate')
    .description('Set lending rate')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--rate <rate>', 'Rate')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/savings/set-lending-rate', opts));
    });

  savings.command('lending-history')
    .description('Get lending history')
    .option('--ccy <ccy>', 'Currency')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/savings/lending-history', opts));
    });

  savings.command('lending-rate-summary')
    .description('Get lending rate summary')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/savings/lending-rate-summary', opts));
    });

  savings.command('lending-rate-history')
    .description('Get lending rate history')
    .option('--ccy <ccy>', 'Currency')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/savings/lending-rate-history', opts));
    });

  // Flexible Loan
  const loan = finance.command('flexible-loan').description('Flexible loan');

  loan.command('borrow-currencies')
    .description('Get borrow currencies')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/flexible-loan/borrow-currencies'));
    });

  loan.command('collateral-assets')
    .description('Get collateral assets')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/flexible-loan/collateral-assets'));
    });

  loan.command('max-loan')
    .description('Get max loan amount')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/flexible-loan/max-loan', JSON.parse(opts.data)));
    });

  loan.command('adjust-collateral')
    .description('Adjust collateral')
    .requiredOption('--data <json>', 'JSON body')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/finance/flexible-loan/adjust-collateral', JSON.parse(opts.data)));
    });

  loan.command('loan-info')
    .description('Get loan info')
    .action(async () => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/flexible-loan/loan-info'));
    });

  loan.command('loan-history')
    .description('Get loan history')
    .option('--type <type>', 'Type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/flexible-loan/loan-history', opts));
    });

  loan.command('interest-accrued')
    .description('Get loan interest accrued')
    .option('--ccy <ccy>', 'Currency')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/finance/flexible-loan/interest-accrued', opts));
    });

  return finance;
}
