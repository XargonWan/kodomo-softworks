# Kodomo Softworks 🎮

A little collection of imaginative, kid-friendly browser games, created from children's ideas.

**Play online:** https://xargonwan.github.io/kodomo-softworks/

## Add a game

Create a directory under `games/`, with:

- `game.json`, containing `title`, `description`, `emoji`, and `entry` (relative HTML entry point).
- Its own HTML, CSS, JavaScript and media assets.

The publishing workflow automatically finds every valid `games/*/game.json`, generates a game catalogue and deploys everything to GitHub Pages on changes to `main`.

Each game is independent. Modifying one game doesn't require changes to the site or other games. No external accounts, tracking or advertising are used by the games.

## Local preview

Run `python3 -m http.server 8000`, then open http://localhost:8000. For a refreshed catalogue, run `python3 scripts/build.py` first.

## Publishing

In repository **Settings → Pages**, select **GitHub Actions** as the build and deployment source, if it is not already configured.

## Safety

Games are intended to be age-appropriate and playable without accounts, chat, user-generated uploads, telemetry or external scripts. An adult should review code and assets before publication.
