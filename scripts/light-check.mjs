#!/usr/bin/env node
/**
 * Lightweight check for a pull request in the public posts repo.
 *
 * What it does (and does not do): it catches the mistakes that stop a post
 * outright and can be judged without the desk's own rules — bad scope, bad
 * YAML, a date in the future, raw HTML/scripts, links the site cannot
 * publish, wrong file kinds or sizes, a CVE with no published record, a
 * slug already taken. It does NOT judge wording, quotes, sources or style:
 * the writer runs the full checker locally before pushing, and Cloudflare's
 * build runs the same rules again over every post before anything goes up,
 * so a post that slips past here still cannot go live broken.
 *
 *   node scripts/light-check.mjs --base <sha> --head <sha>
 *
 * Exit codes: 0 the posts pass (warnings allowed), 1 a problem stops them,
 * 2 the change is not posts alone and waits for the owner.
 */
import { execFileSync } from 'node:child_process';
import { parse as parseYaml } from 'yaml';

const args = process.argv.slice(2);
const opt = (name, fallback = null) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : fallback;
};
const BASE = opt('--base');
const HEAD = opt('--head');
if (!BASE || !HEAD) {
  console.error('usage: node scripts/light-check.mjs --base <sha> --head <sha>');
  process.exit(2);
}

const errors = [];
const warnings = [];
const notes = [];
const err = (folder, msg) => errors.push(`✗ ${folder}: ${msg}`);
const warn = (folder, msg) => warnings.push(`! ${folder}: ${msg}`);

const git = (cmd, input) => execFileSync('git', cmd, { encoding: 'utf8', input }).trim();
const show = (ref, path) => {
  try {
    return execFileSync('git', ['show', `${ref}:${path}`], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  } catch {
    return null;
  }
};

// --- scope: posts only -----------------------------------------------------
const changed = git(['diff', '--name-only', `${BASE}...${HEAD}`]).split('\n').filter(Boolean);
const outside = changed.filter((p) => !p.startsWith('posts/'));
if (outside.length) {
  console.log(`Changes more than posts: waits for the owner.\n\n${outside.map((p) => `- ${p}`).join('\n')}`);
  process.exit(2);
}
if (!changed.length) {
  console.log('No files changed.');
  process.exit(0);
}
const folders = [...new Set(changed.map((p) => p.split('/').slice(0, 2).join('/')).filter((p) => p !== 'posts'))];
const baseFolders = new Set(
  git(['ls-tree', '-r', '--name-only', BASE, '--', 'posts/'])
    .split('\n')
    .filter(Boolean)
    .map((p) => p.split('/').slice(0, 2).join('/')),
);

// --- helpers ---------------------------------------------------------------
const stripFences = (text) => text.replace(/```[\s\S]*?```/g, '');
const EMAIL = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/;
const BAD_HTML = /<(script|iframe|svg|object|embed|form|style|link|meta|base|title)\b/i;
const LINK = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const BARE_URL = /(?<![\w(])(https?:\/\/[^\s)>\]]+)/g;
const MAX = { image: 5 * 1024 * 1024, video: 25 * 1024 * 1024, audio: 20 * 1024 * 1024, post: 30 * 1024 * 1024, files: 12 };
const IMAGE_EXT = ['.png', '.jpg', '.jpeg', '.webp'];
const VIDEO_EXT = ['.mp4'];
const AUDIO_EXT = ['.mp3'];
const MB = (n) => `${(n / 1024 / 1024).toFixed(1)} MiB`;

async function cveExists(id) {
  try {
    const res = await fetch(`https://cveawg.mitre.org/api/cve/${id}`, { signal: AbortSignal.timeout(10_000) });
    return res.status === 200 ? true : res.status === 404 ? false : null;
  } catch {
    return null;
  }
}

for (const folder of folders) {
  const slug = folder.replace(/^posts\/\d{4}-\d{2}-\d{2}-/, '');
  if (!/^posts\/\d{4}-\d{2}-\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*$/.test(folder)) {
    err(folder, 'folder name must be posts/YYYY-MM-DD-slug');
    continue;
  }
  const raw = show(HEAD, `${folder}/index.md`);
  if (raw === null) {
    err(folder, 'index.md is gone: take a post down with gone: in its front matter, never by deleting it');
    continue;
  }
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    err(folder, 'index.md must start with a YAML front matter block between --- lines');
    continue;
  }
  let data;
  try {
    data = parseYaml(match[1]);
  } catch (e) {
    err(folder, `front matter does not parse as YAML: ${e.message.split('\n')[0]}`);
    continue;
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    err(folder, 'front matter must be a mapping');
    continue;
  }
  const body = match[2] ?? '';
  const prose = stripFences(body);

  // A taken-down post carries only gone: — nothing else is judged.
  if (data.gone) {
    notes.push(`• ${folder}: taken down`);
    continue;
  }

  for (const field of ['title', 'summary', 'date', 'section', 'tags']) {
    if (data[field] === undefined || data[field] === null || data[field] === '') err(folder, `front matter is missing ${field}`);
  }
  if (typeof data.title === 'string' && data.title.length > 200) warn(folder, 'title is very long');
  if (typeof data.summary === 'string' && (data.summary.length < 80 || data.summary.length > 240)) {
    warn(folder, `summary is ${data.summary.length} characters (keep 80–240)`);
  }
  if (!Array.isArray(data.tags)) err(folder, 'tags must be a list');
  else if (data.tags.length < 1 || data.tags.length > 8) err(folder, `tags must hold 1–8 entries (has ${data.tags.length})`);
  if (!Array.isArray(data.points)) warn(folder, 'no points list (the “In short” box is empty)');
  if (data.affects !== undefined && !Array.isArray(data.affects)) err(folder, 'affects must be a list of objects, never a single mapping');
  if (data.cves !== undefined) {
    if (!Array.isArray(data.cves)) err(folder, 'cves must be a list of objects, never a bare string');
    else {
      for (const c of data.cves) {
        if (!c || typeof c !== 'object' || typeof c.id !== 'string') err(folder, 'every cves entry must be an object with an id');
      }
    }
  }

  const date = data.date ? new Date(data.date) : null;
  if (data.date && (date === null || Number.isNaN(date.getTime()))) err(folder, `date does not parse: ${data.date}`);
  else if (date && date.getTime() > Date.now()) err(folder, `date is in the future: ${data.date}`);
  if (data.updated) {
    const updated = new Date(data.updated);
    if (Number.isNaN(updated.getTime())) err(folder, `updated does not parse: ${data.updated}`);
    else if (date && updated.getTime() <= date.getTime()) err(folder, 'updated must be strictly later than date');
  }

  // A new folder must not reuse a slug that is already live.
  if (!baseFolders.has(folder)) {
    const taken = [...baseFolders].some((f) => f !== folder && f.replace(/^posts\/\d{4}-\d{2}-\d{2}-/, '') === slug);
    if (taken) err(folder, `slug “${slug}” is already taken`);
  }

  if (BAD_HTML.test(prose)) err(folder, 'raw HTML, script, iframe or SVG in the body');
  if (EMAIL.test(prose)) err(folder, 'an email address in the body');
  const urls = new Set([...prose.matchAll(LINK)].map((m) => m[1]).concat([...prose.matchAll(BARE_URL)].map((m) => m[1])));
  for (const url of urls) {
    if (!url.startsWith('https://')) err(folder, `link is not https: ${url.slice(0, 80)}`);
    else if (url.includes('@')) err(folder, `link holds a bare @ (it breaks the site build): ${url.slice(0, 80)}`);
    else if (/@[^/]*:/.test(url) || /:\d+(\/|$)/.test(url.replace(/^https:\/\//, ''))) err(folder, `link holds a login or a port: ${url.slice(0, 80)}`);
    else if (/^https:\/\/\d+\.\d+\.\d+\.\d+/.test(url)) err(folder, `link holds a bare IP address: ${url.slice(0, 80)}`);
  }
  // Source addresses go into the page's JSON-LD, so they answer to the same
  // rules: https only, and a bare @ in one breaks the site build.
  for (const url of [...match[1].matchAll(BARE_URL)].map((m) => m[1])) {
    if (!url.startsWith('https://')) err(folder, `source link is not https: ${url.slice(0, 80)}`);
    else if (url.includes('@')) err(folder, `source link holds a bare @ (it breaks the site build): ${url.slice(0, 80)}`);
  }

  // Files in the folder, as they stand at the head commit.
  const listing = git(['ls-tree', '-r', '-l', HEAD, '--', folder])
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [meta, path] = line.split('\t');
      const size = Number(meta.trim().split(/\s+/)[3]);
      return { path, size };
    });
  if (listing.length > MAX.files) err(folder, `${listing.length} files in the folder (at most ${MAX.files})`);
  let total = 0;
  for (const { path, size } of listing) {
    total += size;
    const name = path.slice(folder.length + 1);
    if (name === 'index.md') continue;
    if (name === 'custom.css') {
      console.log(`custom.css in ${folder}: waits for the owner.`);
      process.exit(2);
    }
    const ext = name.slice(name.lastIndexOf('.')).toLowerCase();
    const kind = IMAGE_EXT.includes(ext) ? 'image' : VIDEO_EXT.includes(ext) ? 'video' : AUDIO_EXT.includes(ext) ? 'audio' : null;
    if (!kind) err(folder, `file kind is not allowed: ${name}`);
    else if (size > MAX[kind]) err(folder, `${name} is ${MB(size)} (at most ${MB(MAX[kind])})`);
  }
  if (total > MAX.post) err(folder, `folder is ${MB(total)} in all (at most ${MB(MAX.post)})`);
  if (data.image?.file && !listing.some((f) => f.path === `${folder}/${data.image.file}`)) {
    err(folder, `image.file “${data.image.file}” is not in the folder`);
  }

  // Every CVE named must have a published record.
  const ids = Array.isArray(data.cves) ? data.cves.map((c) => c?.id).filter((id) => typeof id === 'string') : [];
  for (const id of ids) {
    const found = await cveExists(id);
    if (found === false) err(folder, `${id} has no published record in the CVE List yet — leave the id out until it publishes`);
    else if (found === null) warn(folder, `could not reach the CVE List to confirm ${id}`);
    else if (!body.includes(id)) warn(folder, `${id} is listed under cves: but never named in the body`);
  }
}

// --- report ------------------------------------------------------------------
const lines = [...notes, ...warnings, ...errors];
if (lines.length) console.log(lines.join('\n'));
if (errors.length) {
  console.log(`\n${errors.length} problem${errors.length === 1 ? '' : 's'} stop${errors.length === 1 ? 's' : ''} the post${errors.length === 1 ? '' : 's'}: fix them and push again.`);
  process.exit(1);
}
console.log(warnings.length ? `\nThe posts pass with ${warnings.length} warning${warnings.length === 1 ? '' : 's'}.` : '\nThe posts pass.');
process.exit(0);
