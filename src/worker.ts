import astro from '@astrojs/cloudflare/entrypoints/server';
import { MEETUP_SYNC_CRON, REMINDER_CRON, sendReminders, syncMeetupCounts } from './lib/jobs';

export default {
  fetch: astro.fetch,
  async scheduled(controller, env, ctx) {
    const job = controller.cron === MEETUP_SYNC_CRON ? syncMeetupCounts(env) : controller.cron === REMINDER_CRON ? sendReminders(env) : undefined;
    if (!job) return;
    ctx.waitUntil(job.then((report) => console.log(report.job, report.lines.join(' | '))));
  },
} satisfies ExportedHandler<Env>;
