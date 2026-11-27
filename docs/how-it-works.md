# How this profile updates itself

The profile at [github.com/tejalgoyal2](https://github.com/tejalgoyal2) rebuilds every Monday. Nothing on it is edited by hand except `config.json`. It uses GitHub's own colours (Primer, light and dark), typefaces (Mona Sans and Monaspace) and component shapes, so it looks at home on GitHub.

## The loop

`.github/workflows/edition.yml` runs `node scripts/build.mjs` on a schedule (Mondays 13:17 UTC), on every change to the config or the generator, and on demand (Actions tab → *Print the edition* → *Run workflow*). It commits only when something changed.

1. **Collect** (`scripts/collect.mjs`): public repos, their languages, the newest real commits, the contribution calendar, my avatar, and what tgoyal.me's own MCP server says about my projects.
2. **Choose** (`scripts/select.mjs`):
   - *Projects* (a plain list: the name and one line): the repos named in `config.json → lead`, in that order. A project with a site but no public repo can lead too (`"siteOnly": true` under `repos`). Under the list, *Also lately* names up to three other repos pushed to in the last 45 days that have a description, a site or topics. **A new repo shows up here by itself.**
   - Forks, archived, private and hidden repos, and GitHub-course repos never show.
3. **Draw** (`scripts/render.mjs`): a still isometric skyline of the year's contributions and the preview image for `tgoyal.me/github` (`edition/social.png`). A git graph of recent commits and a year-in-numbers panel are drawn too if you switch them on (`show` in `config.json`). Every word is an outline, so nothing depends on the viewer's fonts. Each piece is drawn twice, light and dark.
4. **Write** (`scripts/readme.mjs`): the README: one intro, a line of links, the project list, then the skyline, small, with the year’s count and the date under it. Nothing else.

## What to edit

| I want to… | Do this |
| :-- | :-- |
| Feature a different project | change `lead` in `config.json` |
| Hide a repo | add it to `hide` |
| Change a project's one-liner or name | add an entry under `repos` (`blurb`, `title`). My line wins over the site's and GitHub's |
| Show a repo that has no description | give it a description on GitHub, or add a `blurb` under `repos` |
| Change the tagline or bio | `tagline`, `about` in `config.json` |
| Bring back the commit graph or the year-in-numbers panel | set `show.activity` or `show.stats` to `true` in `config.json` |
| Count Jupyter notebooks in the language bar | set `"countNotebooks": true` |

Each run's summary (on the run's page in the Actions tab) says which repos were left out and why.

## The link with a preview

GitHub decides what its own profile link shows (your avatar and bio). So `tgoyal.me/github` is a short link on my own domain: link scrapers (LinkedIn, Slack, iMessage, X) read `edition/social.png` from this repo, and people who click it are sent straight to the profile. The page lives in the portfolio repo (`public/github/index.html`); the picture is redrawn here every week.

## Optional: private contributions

The built-in token only sees public data. To count private contributions, add a fine-grained personal access token as the repo secret `PROFILE_TOKEN` (read-only; nothing else is needed).

## Running it locally

```bash
npm ci
GITHUB_TOKEN=$(gh auth token) npm run print   # everything, fresh
npm run print:cached                           # redraw from the last run's data, offline
npm test
```

## Credits

Type: [Mona Sans](https://github.com/github/mona-sans) and [Monaspace](https://github.com/githubnext/monaspace), GitHub's own typefaces, under the [SIL Open Font License](https://openfontlicense.org), in `assets/fonts`. Language colours are GitHub's (linguist).
