// Which headless browser renders the Reels. Remotion normally downloads its own from remotion.media, but the cloud
// sandbox the scheduled runs use can't reach that host (tested 2026-11-29). It does ship Playwright's
// chrome-headless-shell under /opt/pw-browsers, which renders correctly, so use that when it is there.
// Override with REMOTION_BROWSER_EXECUTABLE=<path>.
import {Config} from '@remotion/cli/config';
import fs from 'node:fs';
import path from 'node:path';

const findPlaywrightShell = (): string | null => {
  const root = '/opt/pw-browsers';
  if (!fs.existsSync(root)) return null;
  for (const dir of fs.readdirSync(root).filter(d => d.startsWith('chromium_headless_shell')).sort().reverse()) {
    const exe = path.join(root, dir, 'chrome-headless-shell-linux64', 'chrome-headless-shell');
    if (fs.existsSync(exe)) return exe;
  }
  return null;
};

const browser = process.env.REMOTION_BROWSER_EXECUTABLE || findPlaywrightShell();
if (browser) Config.setBrowserExecutable(browser);
