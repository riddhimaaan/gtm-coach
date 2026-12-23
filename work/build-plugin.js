// Builds the GTM Coach plugin.
//
//   node build-plugin.js [project root]
//
// 1. Copies the knowledge files into the plugin (knowledge/ is the source of truth).
// 2. Checks the plugin: manifest, skill names, file links, leftover local paths, word counts.
// 3. Packs it as dist/<name>.plugin (a zip with forward-slash paths).
//
// Edit knowledge in knowledge/, edit skills in plugin/gtm-coach/skills/, then run this again.
// Do not edit skills/gtm-advisor/references/cold-email or /linkedin by hand: they are overwritten.

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const pluginDir = path.join(root, 'plugin', 'gtm-coach');
const knowledgeDir = path.join(root, 'knowledge');
const distDir = path.join(root, 'dist');
const refsDir = path.join(pluginDir, 'skills', 'gtm-advisor', 'references');

const problems = [];
const notes = [];
const dropped = [];

// ---------- 1. copy knowledge ----------

// Small changes made on the way in, so team-only wording does not ship.
const transforms = {
  'linkedin/question-bank.md': (t) =>
    t.replace(
      'Open decision. The knowledge base currently says: Claude guides, the user clicks',
      'Claude guides, the user clicks. See `00-how-to-answer.md`'
    ),
  'cold-email/README.md': (t) => t.replace(' (work in progress)', ''),
};

for (const section of ['cold-email', 'linkedin']) {
  const from = path.join(knowledgeDir, section);
  const to = path.join(refsDir, section);
  fs.rmSync(to, { recursive: true, force: true });
  fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(from).filter((f) => f.endsWith('.md')).sort()) {
    let text = fs.readFileSync(path.join(from, f), 'utf8');
    const key = section + '/' + f;
    if (transforms[key]) {
      const changed = transforms[key](text);
      if (changed === text) problems.push('transform did nothing: ' + key);
      text = changed;
    }
    // Lines that point at folders on the team's own computer do not ship.
    const kept = text.split('\n').filter((line) => {
      if (!/[A-Z]:\\/.test(line)) return true;
      dropped.push(key + ': ' + line.trim().slice(0, 70));
      return false;
    });
    text = kept.join('\n');
    fs.writeFileSync(path.join(to, f), text);
  }
}

// ---------- 2. checks ----------

function walk(dir) {
  let out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out = out.concat(walk(p));
    else out.push(p);
  }
  return out;
}

const files = walk(pluginDir).sort();
const rel = (p) => path.relative(pluginDir, p).split(path.sep).join('/');
const words = (t) => (t.match(/\S+/g) || []).length;

// manifest
let manifest = {};
try {
  manifest = JSON.parse(fs.readFileSync(path.join(pluginDir, '.claude-plugin', 'plugin.json'), 'utf8'));
} catch (e) {
  problems.push('plugin.json missing or not valid JSON: ' + e.message);
}
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(manifest.name || '')) problems.push('plugin name is not kebab-case');

// skills
const skillsDir = path.join(pluginDir, 'skills');
const skills = fs.readdirSync(skillsDir, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name);
const skillInfo = [];
for (const s of skills) {
  const p = path.join(skillsDir, s, 'SKILL.md');
  if (!fs.existsSync(p)) { problems.push('no SKILL.md in skills/' + s); continue; }
  const text = fs.readFileSync(p, 'utf8');
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!fm) { problems.push('no frontmatter in skills/' + s + '/SKILL.md'); continue; }
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1];
  if (name !== s) problems.push('skill name "' + name + '" does not match folder "' + s + '"');
  const descBlock = (fm[1].match(/^description:\s*>?\s*\n?([\s\S]*?)(?=^\w[\w-]*:|\s*$(?![\s\S]))/m) || [])[1] || '';
  const desc = descBlock.replace(/\s+/g, ' ').trim();
  if (!desc) problems.push('no description in skills/' + s);
  if (desc.length > 1024) problems.push('description over 1024 characters in skills/' + s + ' (' + desc.length + ')');
  const body = text.slice(fm[0].length);
  const w = words(body);
  if (w > 3000) problems.push('SKILL.md body over 3,000 words in skills/' + s + ' (' + w + ')');
  skillInfo.push({ skill: s, bodyWords: w, descriptionChars: desc.length });
}

// links, local paths, dashes
const allNames = new Set(files.map((f) => path.basename(f)));
const runtimeFiles = new Set(['gtm-profile.md']);
let linkCount = 0;
for (const f of files.filter((f) => f.endsWith('.md'))) {
  const text = fs.readFileSync(f, 'utf8');
  if (/[A-Z]:\\/.test(text)) problems.push('local Windows path left in ' + rel(f));
  if (text.includes('\u2014')) notes.push('em dash in ' + rel(f));
  for (const m of text.matchAll(/`([^`\s]+\.md)`/g)) {
    const target = m[1];
    if (runtimeFiles.has(target)) continue;
    linkCount++;
    const here = path.resolve(path.dirname(f), target);
    if (fs.existsSync(here)) continue;
    if (!target.includes('/') && allNames.has(target)) continue; // a file named in passing, exists elsewhere in the plugin
    problems.push('broken file link in ' + rel(f) + ': ' + target);
  }
}

// ---------- 3. pack ----------

function dosDateTime(d) {
  const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
  const date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  return { time, date };
}

function makeZip(entries) {
  const { time, date } = dosDateTime(new Date());
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const e of entries) {
    const name = Buffer.from(e.name, 'utf8');
    const data = e.data;
    const comp = zlib.deflateRawSync(data, { level: 9 });
    const crc = zlib.crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6); // UTF-8 names
    local.writeUInt16LE(8, 8); // deflate
    local.writeUInt16LE(time, 10);
    local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(comp.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, name, comp);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8);
    central.writeUInt16LE(8, 10);
    central.writeUInt16LE(time, 12);
    central.writeUInt16LE(date, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, name);
    offset += local.length + name.length + comp.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, cd, end]);
}

let outFile = null;
if (problems.length === 0) {
  fs.mkdirSync(distDir, { recursive: true });
  outFile = path.join(distDir, manifest.name + '.plugin');
  const entries = files.map((f) => ({ name: rel(f), data: fs.readFileSync(f) }));
  fs.writeFileSync(outFile, makeZip(entries));
}

// ---------- report ----------

const mdFiles = files.filter((f) => f.endsWith('.md'));
const totalWords = mdFiles.reduce((n, f) => n + words(fs.readFileSync(f, 'utf8')), 0);
console.log('plugin:', manifest.name, manifest.version);
console.log('files:', files.length, '| markdown words:', totalWords, '| file links checked:', linkCount);
console.table(skillInfo);
if (dropped.length) console.log('lines left out (local paths):\n  ' + dropped.join('\n  '));
if (notes.length) console.log('notes:\n  ' + notes.join('\n  '));
if (problems.length) {
  console.log('PROBLEMS (nothing was packed):\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('packed:', outFile, '(' + fs.statSync(outFile).size + ' bytes)');
