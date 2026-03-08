import { getConfig } from '../utils/config.js';
import { get, output } from '../utils/client.js';

export function registerSystemCommands(program) {
  const sys = program.command('system').description('System status and announcements');

  sys.command('status')
    .description('Get system status')
    .option('--state <state>', 'State: scheduled, ongoing, pre_open, completed, canceled')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/system/status', opts));
    });

  sys.command('announcements')
    .description('Get announcements')
    .option('--annType <type>', 'Announcement type')
    .option('--page <n>', 'Page')
    .action(async (opts) => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/support/announcements', opts));
    });

  sys.command('announcement-types')
    .description('Get announcement types')
    .action(async () => {
      const cfg = getConfig(program.opts());
      output(await get(cfg, '/api/v5/support/announcement-types'));
    });

  return sys;
}
