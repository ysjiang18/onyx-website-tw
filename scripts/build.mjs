// Copies the site into _site for Netlify.
// While NOINDEX is "true" (or on any preview that isn't the main site), every page tells Google not to list it.
// Delete the NOINDEX setting in Netlify on launch day.
import fs from 'node:fs';
fs.rmSync('_site', { recursive: true, force: true });
fs.cpSync('site', '_site', { recursive: true });
const hide = process.env.NOINDEX === 'true' || (process.env.CONTEXT && process.env.CONTEXT !== 'production');
if (hide) fs.writeFileSync('_site/_headers', '/*\n  X-Robots-Tag: noindex\n');
console.log(hide ? 'Built with noindex (hidden from Google).' : 'Built for search engines.');
