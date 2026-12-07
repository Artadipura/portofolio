import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const contentDir = join(process.cwd(), 'src/content');
const files = [
  ...readdirSync(contentDir).filter((name) => name.endsWith('.json')),
  ...readdirSync(join(contentDir, 'projects')).map((name) => `projects/${name}`),
];
const urls = new Set();
for (const file of files) {
  const text = readFileSync(join(contentDir, file), 'utf8');
  for (const match of text.matchAll(/https?:\/\/[^\s"]+/g)) urls.add(match[0]);
}

let failed = 0;
for (const url of urls) {
  try {
    const response = await fetch(url, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(20000) });
    const ok = response.status < 400 || response.status === 999;
    if (!ok) failed += 1;
    console.log(`${ok ? 'OK  ' : 'FAIL'} ${response.status} ${url}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL ---  ${url} (${error.name})`);
  }
}
console.log(`${urls.size} link(s), ${failed} failed`);
process.exit(failed ? 1 : 0);
