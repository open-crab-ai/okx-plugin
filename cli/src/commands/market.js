import { Command } from 'commander';
import { getConfig } from '../utils/config.js';
import { get, output } from '../utils/client.js';

export function registerMarketCommands(program) {
  const market = program.command('market').description('Market data operations');

  market.command('tickers')
    .description('Get tickers for all instruments')
    .requiredOption('--instType <type>', 'Instrument type: SPOT, SWAP, FUTURES, OPTION')
    .option('--instFamily <family>', 'Instrument family')
    .option('--uly <uly>', 'Underlying')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/tickers', opts));
    });

  market.command('ticker')
    .description('Get ticker for a single instrument')
    .requiredOption('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/ticker', opts));
    });

  market.command('books')
    .description('Get order book')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--sz <size>', 'Depth size, max 400')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/books', opts));
    });

  market.command('books-full')
    .description('Get full order book')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--sz <size>', 'Depth size, max 5000')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/books-full', opts));
    });

  market.command('candles')
    .description('Get candlestick data')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--bar <bar>', 'Bar size: 1m,3m,5m,15m,30m,1H,2H,4H,6H,12H,1D,1W,1M,3M')
    .option('--after <ts>', 'After timestamp')
    .option('--before <ts>', 'Before timestamp')
    .option('--limit <n>', 'Limit, max 300')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/candles', opts));
    });

  market.command('history-candles')
    .description('Get historical candlestick data')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After timestamp')
    .option('--before <ts>', 'Before timestamp')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/history-candles', opts));
    });

  market.command('trades')
    .description('Get recent trades')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--limit <n>', 'Limit, max 500')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/trades', opts));
    });

  market.command('history-trades')
    .description('Get historical trades')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--type <type>', 'Pagination type')
    .option('--after <id>', 'After')
    .option('--before <id>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/history-trades', opts));
    });

  market.command('platform-volume')
    .description('Get 24h total platform volume')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/platform-24-volume'));
    });

  market.command('call-auction-details')
    .description('Get call auction details')
    .requiredOption('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/call-auction-details', opts));
    });

  market.command('block-tickers')
    .description('Get block tickers')
    .requiredOption('--instType <type>', 'Instrument type')
    .option('--uly <uly>', 'Underlying')
    .option('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/block-tickers', opts));
    });

  market.command('block-ticker')
    .description('Get single block ticker')
    .requiredOption('--instId <id>', 'Instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/block-ticker', opts));
    });

  market.command('index-tickers')
    .description('Get index tickers')
    .option('--quoteCcy <ccy>', 'Quote currency')
    .option('--instId <id>', 'Index instrument ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/index-tickers', opts));
    });

  market.command('index-candles')
    .description('Get index candlestick data')
    .requiredOption('--instId <id>', 'Index instrument ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/index-candles', opts));
    });

  market.command('history-index-candles')
    .description('Get historical index candles')
    .requiredOption('--instId <id>', 'Index instrument ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/history-index-candles', opts));
    });

  market.command('mark-price-candles')
    .description('Get mark price candlestick data')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/mark-price-candles', opts));
    });

  market.command('history-mark-price-candles')
    .description('Get historical mark price candles')
    .requiredOption('--instId <id>', 'Instrument ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/history-mark-price-candles', opts));
    });

  market.command('exchange-rate')
    .description('Get fiat exchange rate')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/exchange-rate'));
    });

  market.command('index-components')
    .description('Get index components')
    .requiredOption('--index <index>', 'Index name, e.g. BTC-USDT')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/index-components', opts));
    });

  market.command('option-trades')
    .description('Get option trades by instrument family')
    .requiredOption('--instFamily <family>', 'Instrument family')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/option/instrument-family-trades', opts));
    });

  market.command('sprd-ticker')
    .description('Get spread ticker')
    .requiredOption('--sprdId <id>', 'Spread ID')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/sprd-ticker', opts));
    });

  market.command('sprd-candles')
    .description('Get spread candles')
    .requiredOption('--sprdId <id>', 'Spread ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/sprd-candles', opts));
    });

  market.command('sprd-history-candles')
    .description('Get spread historical candles')
    .requiredOption('--sprdId <id>', 'Spread ID')
    .option('--bar <bar>', 'Bar size')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/market/sprd-history-candles', opts));
    });

  return market;
}
