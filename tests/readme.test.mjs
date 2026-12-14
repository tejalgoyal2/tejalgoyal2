// The README reads like a README: plain links, the same thing never said twice, nothing hidden in a picture.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readme } from '../scripts/readme.mjs';

const config = {
  user: 'u', name: 'Tejal Goyal', site: 'https://tgoyal.me',
  about: 'Software engineer. I build agents that talk to real systems, pipelines that hold up, and small things that are fun to use.',
  links: { 'tgoyal.me': 'https://tgoyal.me', Blog: 'https://b.example', LinkedIn: 'https://l.example', Resume: 'https://tgoyal.me/resume.pdf' },
};
const d = (name, o = {}) => ({ name, title: name, blurb: `What ${name} does, in a line.`, repoUrl: `https://github.com/u/${name}`, href: `https://github.com/u/${name}`, ...o });
const now = new Date('2026-11-05T12:00:00Z');
const md = readme({ config, now, leads: [d('a', { href: 'https://a.example' }), d('b', { blurb: 'A & B <tag>' })], fresh: [d('c')], wire: [], calendar: { total: 700, commits: 600, prs: 3, weeks: [] }, hasStats: false, hasActivity: false });

test('the links are plain links that open the right places', () => {
  for (const [k, url] of Object.entries(config.links)) assert.ok(md.includes(`<a href="${url}">${k}</a>`));
});

test('who I am is said once: no tagline panel beside the intro', () => {
  assert.equal(md.split('I build agents that talk').length, 2);
  assert.doesNotMatch(md, /hero-profile/);
});

test('the page is the intro, the links, the projects and the skyline: no extra sections', () => {
  assert.deepEqual([...md.matchAll(/^## (.+)$/gm)].map((m) => m[1]), ['Projects']);
  assert.doesNotMatch(md, /For language models|## More|## Writing|llms\.txt/);
});

test('a lead opens its live site and offers its code; a recent repo is just its name', () => {
  assert.ok(md.includes('**<a href="https://a.example">a</a>**: What a does, in a line. (<a href="https://github.com/u/a">code</a>)'));
  assert.ok(md.includes('Also lately: <a href="https://github.com/u/c">c</a>'));
  assert.doesNotMatch(md, /What c does|edition\/(card|link)-/);
});

test('text from other sites can’t add markup', () => {
  assert.match(md, /A &amp; B &lt;tag>/); // in a project's line, escaped
  assert.doesNotMatch(md, /<tag>/);
});
