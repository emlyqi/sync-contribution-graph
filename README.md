# sync-contribution-graph

Generates empty commits on your repo so your GitHub contribution graph mirrors another account's — useful if you want your work GitHub activity reflected on your personal profile.

![GitHub contribution graph with various shades of green](img/cover-photo.png)

## Usage

1. [Use this repo as a template](https://github.com/emlyqi/sync-contribution-graph/generate) to create a new repo.
2. Clone it locally and `cd` in.
3. Install deps — requires Node.js 18+:
   ```
   npm install
   ```
4. Run:
   ```
   npm start
   ```
   On Windows, run from Git Bash (the generated script uses `sh`).

Answer the prompts. You can generate the `script.sh` without executing it to inspect what's about to happen, then run `sh ./script.sh` yourself when you're happy.

If you ever want to undo this, delete the repo — the commits (and therefore the graph squares) go with it.

<img height="400" src="img/usage.gif" alt="Terminal walkthrough of the prompts.">

## Prompts

| Key        | Description                                                                  | Default      |
| ---------- | ---------------------------------------------------------------------------- | ------------ |
| `username` | The GitHub username whose graph you want to mirror.                          | —            |
| `year`     | Year to sync (one at a time).                                                | Current year |
| `execute`  | Generate `script.sh` only, or generate *and* force-push to `origin main`.    | Generate only |
| `confirm`  | Last chance to bail.                                                         | —            |

## How it works

It scrapes the public contribution graph at `github.com/users/<name>/contributions?from=...&to=...`, reads the count for each day out of the tooltip element, then writes a `script.sh` of `git commit --allow-empty` calls with backdated `GIT_AUTHOR_DATE` / `GIT_COMMITTER_DATE` — one empty commit per contribution. Running the script force-pushes the result to `origin main`.

Only public data is touched. No private commit content or issues are accessed.

## Credits

Based on [kefimochi/sync-contribution-graph](https://github.com/kefimochi/sync-contribution-graph) by Kate Efimova. This fork updates the scraping to match GitHub's current DOM, bumps dependencies, and cleans up a few bugs.

MIT licensed — see [LICENSE](LICENSE).
