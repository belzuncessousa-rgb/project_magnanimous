import { existsSync, readFileSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { build, preview } from 'vite';

const host = '127.0.0.1';
const port = 4267;
const url = 'http://' + host + ':' + port + '/';
if (!existsSync('dist/index.html')) await build();
const index = readFileSync('dist/index.html', 'utf8');
const existing = await fetch(url, { signal: AbortSignal.timeout(1800), redirect: 'error' })
  .then(response => response.text()).catch(() => null);

if (existing !== index) {
  if (existing !== null) throw new Error('Port 4267 is in use by another app or an older build. Close that server and try again.');
  await preview({ preview: { host, port, strictPort: true, open: false } });
  console.log('Keep this window open while playing. Press Ctrl+C to stop.');
}
console.log('Magnanimous is ready at ' + url);
execFile('rundll32.exe', ['url.dll,FileProtocolHandler', url], error => {
  if (error) console.error('Open this address in your browser: ' + url);
});
