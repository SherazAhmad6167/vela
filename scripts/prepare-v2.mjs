// Builds the folder for the version 2 site (velaie-v2.web.app): a copy of dist
// where the home page is version 2, and "See version 1" points at the main site.
import fs from 'node:fs';

fs.rmSync('dist-v2', { recursive: true, force: true });
fs.cpSync('dist', 'dist-v2', { recursive: true });
const html = fs
  .readFileSync('dist/v2/index.html', 'utf8')
  .replace(/href="\/"([^>]*)>See version 1</, 'href="https://velaie.web.app/"$1>See version 1<');
fs.writeFileSync('dist-v2/index.html', html);
fs.rmSync('dist-v2/v2', { recursive: true, force: true });
console.log('dist-v2 ready: version 2 is the home page');
