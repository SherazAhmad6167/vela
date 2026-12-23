// Builds version 1 and version 2 to be hosted inside folders of another website.
//
//   npm run build:demo
//
// makes demo-build/vela-v1 for https://technoverse.ie/demo/vela/v1/
// and   demo-build/vela-v2 for https://technoverse.ie/demo/vela/v2/
// Upload what is inside each folder to that folder on the server.
//
// Other addresses:  npm run build:demo -- --site https://example.com --v1 /vela/one/ --v2 /vela/two/
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const slashes = (p) => `/${p.replace(/^\/+|\/+$/g, '')}/`;
const site = arg('site', 'https://technoverse.ie').replace(/\/+$/, '');
const v1Base = slashes(arg('v1', '/demo/vela/v1/'));
const v2Base = slashes(arg('v2', '/demo/vela/v2/'));
const out = 'demo-build';

const run = (cmd, env = {}) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, ...env } });
const remove = (dir, test) => {
  for (const f of fs.readdirSync(dir)) if (test(f)) fs.rmSync(path.join(dir, f), { recursive: true, force: true });
};

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);

// Version 1: the main page only, without version 2's page, styles and fonts
console.log(`\nBuilding version 1 for ${site}${v1Base}`);
run('npx astro build', { VELA_BASE: v1Base });
const v1 = path.join(out, 'vela-v1');
fs.cpSync('dist', v1, { recursive: true });
fs.rmSync(path.join(v1, 'v2'), { recursive: true, force: true });
remove(path.join(v1, '_astro'), (f) => /^v2\..*\.css$|^plus-jakarta-sans-/.test(f));

// Version 2: its page as the home page, without version 1's hero videos, styles and fonts
console.log(`\nBuilding version 2 for ${site}${v2Base}`);
run('npx astro build', { VELA_BASE: v2Base });
run('node scripts/prepare-v2.mjs', { VELA_V1_URL: `${site}${v1Base}` });
const v2 = path.join(out, 'vela-v2');
fs.cpSync('dist-v2', v2, { recursive: true });
fs.rmSync(path.join(v2, 'avatars', 'hero'), { recursive: true, force: true });
remove(path.join(v2, '_astro'), (f) => /^index\..*\.css$|^inter-|^poppins-/.test(f));

// Every file a page or stylesheet asks for must be in its folder
let missing = 0;
for (const [dir, base] of [[v1, v1Base], [v2, v2Base]]) {
  const texts = [path.join(dir, 'index.html'), ...fs.readdirSync(path.join(dir, '_astro')).filter((f) => /\.(css|js)$/.test(f)).map((f) => path.join(dir, '_astro', f))];
  const wanted = new Set();
  for (const t of texts) for (const m of fs.readFileSync(t, 'utf8').matchAll(new RegExp(`${base.replace(/[/.]/g, '\\$&')}[\\w./-]*`, 'g'))) wanted.add(m[0].slice(base.length));
  for (const w of wanted) {
    const f = path.join(dir, w.split(/[?#]/)[0]);
    if (!fs.existsSync(f)) {
      missing++;
      console.error(`Missing in ${dir}: ${w}`);
    }
  }
}
if (missing) process.exit(1);
console.log(`\nReady:\n  ${v1}  ->  upload to ${site}${v1Base}\n  ${v2}  ->  upload to ${site}${v2Base}`);
