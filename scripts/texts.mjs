// Every text of the site, and which ones still have no translation.
//   node scripts/texts.mjs            prints what is missing or no longer used
//   node scripts/texts.mjs list.json  also writes every text and where it appears
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

// The data files import pictures and use the @/ alias: teach Node both.
registerHooks({
  resolve(name, context, next) {
    if (/\.(jpe?g|png|webp|css)$/.test(name)) return { url: 'data:text/javascript,export default {blurWidth:1}', shortCircuit: true };
    if (!name.startsWith('@/') && !name.startsWith('.')) return next(name, context);
    const file = name.startsWith('@/') ? pathToFileURL(name.slice(2)) : new URL(name, context.parentURL);
    const end = ['', '.ts', '.tsx'].find(e => existsSync(fileURLToPath(file.href + e)));
    return { url: file.href + (end ?? ''), shortCircuit: true };
  },
  load(url, context, next) {
    if (url.endsWith('.json')) return { format: 'module', source: `export default ${readFileSync(new URL(url), 'utf8')}`, shortCircuit: true };
    if (url.endsWith('.tsx')) return { format: 'module', source: '', shortCircuit: true };
    return next(url, context);
  },
});

const load = file => import(pathToFileURL(file).href);
const { NAMES, TEXTS } = await load('lib/i18n.ts');
const found = new Map(); // text -> { where, name }
const add = (text, where, name) => {
  if (text && !found.has(text)) found.set(text, { where, name });
};

const walk = (node, where, key) => {
  if (typeof node === 'string') {
    if (TEXTS.includes(key)) add(node, `${where} ${key}`);
    else if (NAMES.includes(key)) add(node, `${where} ${key}`, true);
  } else if (Array.isArray(node)) {
    node.forEach(n => walk(n, where, key));
  } else if (node && typeof node === 'object' && !('blurWidth' in node)) {
    if ('width' in node && 'name' in node) return add(node.alt, `${where} alt`); // a recording
    const at = node.slug && !where.includes(node.slug) ? `${where}/${node.slug}` : where;
    for (const [k, v] of Object.entries(node)) walk(v, at, k);
  }
};

for (const file of ['projects', 'cases', 'pictures', 'scenes', 'scenes-private', 'versions', 'about', 'experience', 'automations']) {
  for (const [name, value] of Object.entries(await load(`data/${file}.ts`))) {
    if (typeof value === 'function' || name === 'certificates') continue;
    if (name === 'kinds') Object.values(value).forEach(k => add(k, 'kind of project'));
    else if (Array.isArray(value)) walk(value, file);
    else for (const [slug, item] of Object.entries(value)) walk(item, `${file}/${slug}`);
  }
}

// The texts written in the pages and the drawings: t('…')
for (const dir of ['views', 'components']) {
  for (const file of readdirSync(dir)) {
    const code = readFileSync(`${dir}/${file}`, 'utf8');
    for (const [, text] of code.matchAll(/(?<![\w.])t\(\s*'((?:[^'\\]|\\.)*)'/g)) add(text.replace(/\\'/g, "'"), `${dir}/${file}`);
    for (const [, text] of code.matchAll(/^const (?:TITLE|DESCRIPTION) =\s*'([^']+)'/gm)) add(text, `${dir}/${file}`);
  }
}
// Those that reach t() through a variable.
add((await load('data/site.ts')).SITE_TITLE, 'title of the home page');
['step', 'steps', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].forEach(word => add(word, 'components'));

if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify([...found].map(([text, info]) => ({ text, ...info })), null, 1));

let missing = 0;
for (const lang of ['es', 'pt']) {
  const words = JSON.parse(readFileSync(`content/${lang}.json`, 'utf8'));
  const gaps = [...found].filter(([text, info]) => !info.name && !(text in words)).map(([text]) => text);
  const old = Object.keys(words).filter(text => !found.has(text));
  missing += gaps.length;
  console.log(`${lang}: ${found.size} texts, ${gaps.length} without translation, ${old.length} no longer used`);
  gaps.slice(0, 5).forEach(text => console.log(`  missing: ${text.slice(0, 90)}`));
  old.slice(0, 5).forEach(text => console.log(`  not used: ${text.slice(0, 90)}`));
}
process.exitCode = missing ? 1 : 0;
