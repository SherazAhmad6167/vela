// Builds the folder for the version 2 site (velaie-v2.web.app): a copy of dist
// where the home page is version 2, and "See version 1" points at the version 1 site
// (velaie.web.app, or the address in VELA_V1_URL).
import fs from 'node:fs';

const v1 = process.env.VELA_V1_URL || 'https://velaie.web.app/';

fs.rmSync('dist-v2', { recursive: true, force: true });
fs.cpSync('dist', 'dist-v2', { recursive: true });
const html = fs
  .readFileSync('dist/v2/index.html', 'utf8')
  .replace(/href="[^"]*"([^>]*)>See version 1</, `href="${v1}"$1>See version 1<`);
fs.writeFileSync('dist-v2/index.html', html);
fs.rmSync('dist-v2/v2', { recursive: true, force: true });
console.log('dist-v2 ready: version 2 is the home page');
