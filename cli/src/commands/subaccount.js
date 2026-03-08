import { getConfig, requireAuth } from '../utils/config.js';
import { get, post, output } from '../utils/client.js';

export function registerSubaccountCommands(program) {
  const sub = program.command('subaccount').description('Sub-account management');

  sub.command('list')
    .description('Get sub-account list')
    .option('--enable', 'Enable status')
    .option('--subAcct <name>', 'Sub-account name')
    .option('--after <ts>', 'After')
    .option('--before <ts>', 'Before')
    .option('--limit <n>', 'Limit')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/users/subaccount/list', opts));
    });

  sub.command('create')
    .description('Create sub-account')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .requiredOption('--label <label>', 'Label')
    .option('--acctLv <level>', 'Account level')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/users/subaccount/create-subaccount', opts));
    });

  sub.command('create-apikey')
    .description('Create sub-account API key')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .requiredOption('--label <label>', 'Label')
    .requiredOption('--passphrase <pass>', 'Passphrase')
    .option('--perm <perm>', 'Permissions')
    .option('--ip <ip>', 'IP whitelist')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/users/subaccount/apikey', opts));
    });

  sub.command('get-apikey')
    .description('Get sub-account API key')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .option('--apiKey <key>', 'API key')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/users/subaccount/apikey', opts));
    });

  sub.command('modify-apikey')
    .description('Modify sub-account API key')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .requiredOption('--apiKey <key>', 'API key')
    .option('--label <label>', 'Label')
    .option('--perm <perm>', 'Permissions')
    .option('--ip <ip>', 'IP whitelist')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/users/subaccount/modify-apikey', opts));
    });

  sub.command('delete-apikey')
    .description('Delete sub-account API key')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .requiredOption('--apiKey <key>', 'API key')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/users/subaccount/delete-apikey', opts));
    });

  sub.command('set-transfer-out')
    .description('Set sub-account transfer out permission')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .requiredOption('--canTransOut', 'Can transfer out')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/users/subaccount/set-transfer-out', opts));
    });

  sub.command('entrust-list')
    .description('Get entrusted sub-account list')
    .option('--subAcct <name>', 'Sub-account name')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/users/entrust-subaccount-list', opts));
    });

  sub.command('trading-balance')
    .description('Get sub-account trading balance')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/account/subaccount/balances', opts));
    });

  sub.command('funding-balance')
    .description('Get sub-account funding balance')
    .requiredOption('--subAcct <name>', 'Sub-account name')
    .option('--ccy <ccy>', 'Currency')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await get(cfg, '/api/v5/asset/subaccount/balances', opts));
    });

  sub.command('transfer')
    .description('Transfer between sub-accounts')
    .requiredOption('--ccy <ccy>', 'Currency')
    .requiredOption('--amt <amount>', 'Amount')
    .requiredOption('--from <acct>', 'From account')
    .requiredOption('--to <acct>', 'To account')
    .requiredOption('--fromSubAccount <name>', 'From sub-account')
    .requiredOption('--toSubAccount <name>', 'To sub-account')
    .option('--type <type>', 'Transfer type')
    .option('--loanTrans', 'Loan transfer')
    .action(async (opts) => {
      const cfg = getConfig(program.opts()); requireAuth(cfg);
      output(await post(cfg, '/api/v5/asset/subaccount/transfer', opts));
    });

  return sub;
}
