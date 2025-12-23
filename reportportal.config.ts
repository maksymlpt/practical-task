import type { ReporterDescription } from '@playwright/test';

const rpEnabled =
  !!(process.env['RP_ENDPOINT'] && process.env['RP_API_KEY'] && process.env['RP_PROJECT']);

export const RPconfig: ReporterDescription[] = rpEnabled
  ? [[
      '@reportportal/agent-js-playwright',
      {
        endpoint: process.env['RP_ENDPOINT']!,
        apiKey: process.env['RP_API_KEY']!,
        project: process.env['RP_PROJECT']!,
        launchName: process.env['RP_LAUNCH'] || 'Playwright CI',
        description: 'E2E tests via Playwright',
        attributes: [{ key: 'service', value: 'web' }],
      },
    ]]
  : [];
