# MUTTCLIFFE CFL — live board

A React (Vite) site that reads your CFL 2026 bet log straight from Google Sheets
and renders it live. No backend, no API keys — it pulls the **Bets** and
**Games** tabs through Google's public `gviz` CSV endpoint.

## Before you push

Open `src/config.js` and set:

- `HANDLE` — your public handle (shown on the recap card + footer)
- `LIVE_URL` — your domain, no `https://` (fill in after the first deploy)

The spreadsheet ID is already wired in. The board shows **Preview data** until it
reaches the sheet, then flips to a green **Live** dot on its own.

## Run it locally

```bash
npm install
npm run dev
```

## Deploy via GitHub + Vercel

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "CFL live board"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
2. On Vercel: **Add New → Project → Import Git Repository**, pick the repo.
3. Vercel auto-detects Vite — leave defaults, click **Deploy**.
4. Copy the live URL back into `LIVE_URL` in `src/config.js`, commit, push.
   Every future push redeploys automatically.

## Requirement

The sheet must stay shared **Anyone with the link → Viewer** for the live feed
to work. Tab names must match `betsTab` / `gamesTab` in `src/config.js`.

## Weekly cadence

Enter scores + grade bets in the sheet → the board updates itself → open
**Weekly recap**, screenshot the card, post it with the link.
