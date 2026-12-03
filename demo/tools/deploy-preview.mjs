// Private preview deploy (D17). Hard rule 1: NMBOC content never on a public URL.
//   node tools/deploy-preview.mjs            stage + check the Access gate + deploy
//   node tools/deploy-preview.mjs --stage    stage only (.work/deploy)
// Refuses to upload unless an anonymous request to the preview URL is bounced to a Cloudflare Access login.
// Setup (once, see HANDOFF "D17"): Zero Trust free plan on, Pages project created, Access app on
// PROJECT.pages.dev and *.PROJECT.pages.dev allowing only the owner, `npx wrangler login`.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const PROJECT = process.env.PREVIEW_PROJECT || 'am-concept-d15';
const root = path.resolve(import.meta.dirname, '..');
const out = path.resolve(root, '../.work/deploy');
const skip = /^(tour-dev\.html|js[\\/]tour-dev\.js)$/;

fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), out, {
  recursive: true,
  filter: (src) => !skip.test(path.relative(path.join(root, 'public'), src)),
});
console.log('staged', out);
if (process.argv.includes('--stage')) process.exit(0);

export async function gated(url) {
  const r = await fetch(url, { redirect: 'manual' });
  const loc = r.headers.get('location') || '';
  return (r.status === 302 || r.status === 303) && /\.cloudflareaccess\.com\//.test(loc);
}

for (const host of [`https://${PROJECT}.pages.dev/`, `https://preview.${PROJECT}.pages.dev/`]) {
  if (!(await gated(host))) {
    console.error(`STOP: ${host} is not behind Cloudflare Access. Nothing uploaded.`);
    process.exit(1);
  }
}
execFileSync('npx', ['--yes', 'wrangler@4', 'pages', 'deploy', out, '--project-name', PROJECT, '--branch', 'main', '--commit-dirty=true'],
  { stdio: 'inherit', shell: process.platform === 'win32' });
console.log(`done: https://${PROJECT}.pages.dev/ (owner login required)`);
