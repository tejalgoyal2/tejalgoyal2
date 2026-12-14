// README.md, laid out the way GitHub lays out everything else: who I am, where to find me, a few
// projects as a plain list, and the year as a small skyline at the foot.
import { ago } from './render.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const picture = (base, alt, extra = 'width="100%"') =>
  `<picture><source media="(prefers-color-scheme: dark)" srcset="edition/${base}-dark.svg"><img alt="${esc(alt)}" src="edition/${base}-light.svg" ${extra}></picture>`;

const link = (text, url) => `<a href="${esc(url)}">${esc(text)}</a>`;

// the name opens the thing itself; the code is a second, smaller link when there is some
const item = (d) =>
  `- **${link(d.title, d.href)}**: ${esc(d.blurb)}${d.repoUrl !== d.href ? ` (${link('code', d.repoUrl)})` : ''}`;

export function readme({ config, now, leads, fresh, calendar, wire = [], hasStats, hasActivity }) {
  const day = now.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const out = [];

  // who I am (once: the name and photo are already in GitHub's own sidebar), then where else to find me
  out.push(`${config.about}\n`);
  out.push(`${Object.entries(config.links).map(([k, url]) => link(k, url)).join(' · ')}\n`);

  // the curated few, then the names of whatever I've pushed to lately: new repos join by themselves
  out.push(`## Projects\n\n${leads.map(item).join('\n')}\n`);
  if (fresh.length) out.push(`Also lately: ${fresh.map((d) => link(d.title, d.repoUrl)).join(', ')}\n`);

  const showActivity = hasActivity && wire.length >= 2, showStats = hasStats && calendar;
  if (showActivity || showStats) {
    out.push(
      `## Activity\n\n<p>\n` +
        (showActivity ? `${picture('activity', `Recent commits: ${wire.slice(0, 6).map((c) => `${c.repo}: ${c.msg} (${ago(c.at, now)})`).join('; ')}`, 'width="402"')}\n` : '') +
        (showStats ? `${picture('stats', `${calendar.total} contributions, ${calendar.commits} commits and ${calendar.prs} pull requests in the last year, with a language breakdown.`, 'width="402"')}\n` : '') +
        `</p>\n`,
    );
  }

  // the year, small, with its number and the date in words under it
  if (calendar) out.push(`${picture('hero-skyline', `${calendar.total} contributions in the last year, as a skyline of towers: taller means a busier day.`, 'width="360"')}\n`);
  const count = calendar ? `${calendar.total} contributions in the last year · ` : '';
  out.push(`<sub>${count}updated ${day}, rebuilt every Monday · <a href="https://github.com/${config.user}/${config.user}/blob/main/docs/how-it-works.md">how it works</a></sub>\n`);
  return out.join('\n');
}
