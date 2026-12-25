#!/usr/bin/env node
/* Joins ride/src into the home page.

     node ride/build.mjs                 what the site serves: public/ride/<hash>/ (script, styles, three.js, pictures)
                                         and .ride/home.html, the page itself, which app/route.ts answers with
     node ride/build.mjs --out x.html    the same page in one file, to open from disk (stills.mjs uses it)
     node ride/build.mjs --place peru --out x.html
                                         a preview that opens at that place, with only that place loaded

   No dependencies besides three. `npm run dev` and `npm run build` run it first. */
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const src = path.join(here, 'src');
const args = process.argv.slice(2);
const option = name => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const fail = message => { console.error(`ride: ${message}`); process.exit(1); };

const THREE_VERSION = '0.160.1';
// place on the line -> file in src/places
const PLACES = { lake: 'lake', lakeNight: 'lake', miami: 'miami', peru: 'peru', utah: 'utah', madrid: 'madrid', andes: 'andes', cambridge: 'cambridge', caracas: 'caracas' };

const only = option('place');
const out = option('out');
if (only && !PLACES[only]) fail(`no such place: ${only}. Places: ${Object.keys(PLACES).join(', ')}`);
if (only && !out) fail('a preview needs --out <file>');

function read(file) {
  const p = path.join(src, file);
  const text = fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
  // A slip of the pen is found here, with its file and line.
  if (p.endsWith('.js')) {
    try { new vm.Script(`(function*(){${text}\n})`, { filename: p }); }
    catch (e) { fail(`${(e.stack || '').split('\n').slice(0, 5).join('\n')}`); }
  }
  return text;
}

const placeFiles = [...new Set(Object.entries(PLACES).filter(([k]) => !only || k === only).map(([, f]) => f))];
const script = threeUrl => [
  `const PREVIEW=${JSON.stringify(only || '')}, THREE_URL=${JSON.stringify(threeUrl)};`,
  read('core.js'), read('shaders.js'), read('kit.js'),
  // Each place in a block of its own: its names are its own.
  ...placeFiles.map(f => `/* ===== ${f} ===== */\n{\n${read(`places/${f}.js`)}\n}`),
  read('route.js'), read('passages.js'), read('ride.js'), read('sound.js'), read('engine.js'),
].join('\n\n');

let html = read('shell.html');
function put(mark, text) {
  if (html.split(mark).length !== 2) fail(`shell.html must hold ${mark} exactly once`);
  html = html.replace(mark, () => text);
}
for (const [, file] of html.matchAll(/src="(img\/[^"]+)"/g)) {
  if (!fs.existsSync(path.join(here, file))) fail(`shell.html asks for a picture that is not there: ${file}`);
}
const stills = read('stills.json').trim();

if (out) {
  const js = script(`https://cdn.jsdelivr.net/npm/three@${THREE_VERSION}/build/three.module.min.js`);
  if (/<\/script/i.test(js)) fail('a source file contains "</script": write it as "<\\/script"');
  put('<!--{{HEAD}}-->', '<title>Fernando Mendez, engineer</title>');
  put('/*{{STYLE}}*/', read('style.css'));
  put('/*{{STILLS}}*/{}', stills);
  put('/*{{SCRIPT}}*/', js);
  html = html.replaceAll('href="/', 'href="https://www.fernandomendez.online/');
  const file = path.resolve(out);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  fs.cpSync(path.join(here, 'img'), path.join(path.dirname(file), 'img'), { recursive: true });
  console.log(`ride: ${file} (${Math.round(html.length / 1024)} KB, ${only ? `preview of ${only}` : 'the whole line'})`);
} else {
  const three = path.join(root, 'node_modules/three');
  if (JSON.parse(fs.readFileSync(path.join(three, 'package.json'), 'utf8')).version !== THREE_VERSION) fail(`the ride is written for three ${THREE_VERSION}`);
  const files = new Map([
    ['ride.js', Buffer.from(script('./three.module.min.js'))],
    ['ride.css', Buffer.from(read('style.css'))],
    ['three.module.min.js', fs.readFileSync(path.join(three, 'build/three.module.min.js'))],
    ...fs.readdirSync(path.join(here, 'img')).sort().map(f => [`img/${f}`, fs.readFileSync(path.join(here, 'img', f))]),
  ]);
  // One folder per version, so its files can be cached for ever.
  const hash = createHash('sha256');
  for (const [name, body] of files) hash.update(name).update(body);
  const base = `/ride/${hash.digest('hex').slice(0, 10)}`;
  const dir = path.join(root, 'public', base);
  fs.rmSync(path.join(root, 'public/ride'), { recursive: true, force: true });
  for (const [name, body] of files) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), body);
  }
  put('<style>\n/*{{STYLE}}*/\n</style>', `<link rel="stylesheet" href="${base}/ride.css">\n<link rel="modulepreload" href="${base}/ride.js">\n<link rel="modulepreload" href="${base}/three.module.min.js">`);
  put('/*{{STILLS}}*/{}', stills.replaceAll('"img/', `"${base}/img/`));
  put('<script type="module">\n/*{{SCRIPT}}*/\n</script>', `<script type="module" src="${base}/ride.js"></script>`);
  html = html.replaceAll('src="img/', `src="${base}/img/`);
  fs.mkdirSync(path.join(root, '.ride'), { recursive: true });
  fs.writeFileSync(path.join(root, '.ride/home.html'), html);
  const size = n => `${Math.round(n / 1024)} KB`;
  console.log(`ride: public${base}  script ${size(files.get('ride.js').length)}, styles ${size(files.get('ride.css').length)}, three ${size(files.get('three.module.min.js').length)}, page ${size(html.length)}`);
}
