# Secret Core • Midnight Iris

## First publication

Open the standalone preview outside the website folder to review the sample copy. It is a snapshot. Only upload the contents of the website folder to the root of secretcoreserver/secretcoreserver.github.io on main. Keep the assets folder intact. Back up any existing edits first. Use Add file → Upload files, review the changes and commit. In Settings → Pages choose Deploy from a branch, main, / (root), Save. Check Actions for deployment and open https://secretcoreserver.github.io/. Leave any existing custom domain settings alone. Cloudflare is optional and requires your own domain.

## Post an update

On the live site choose Journal → Edit on GitHub. Sign in as the repository owner. You can also open journal.md on GitHub and click the pencil. The public link only opens GitHub's editor. GitHub controls who can commit.

Paste this example immediately below the first heading, above the previous entries. Replace the date, title, status and text with what actually happened. Leave a blank line between paragraphs.

```md
## 2026-12-20 | polarcentre | In progress | Testing the dashboard

I tried … and observed … . I learned … .

Next: Describe the next test.
```

Use exactly Planned, In progress or Milestone complete. Use YYYY-MM-DD. The latest date wins, with the top entry winning ties. Future dates appear immediately. A line starting with Next: in its own paragraph replaces the project’s next step. Use plain text in paragraphs. The site reads this specific Markdown format, not arbitrary Markdown or HTML. Avoid extra pipes in titles. Entries appear in Journal and on the matching project. The three newest also appear on Overview. The counts update automatically. The featured trio and current focus stay fixed until you edit home() in assets/app.js.

Choose Commit changes and commit to main, or merge your pull request. Wait for Pages to publish, refresh Journal and check the project. Commit a correction if needed. All repository content and history may be public. Never include tokens, passwords, private addresses or raw logs.

## Project IDs
- homelab — Proxmox homelab
- nas — Private NAS & archive
- core — Ubuntu service platform
- laundry — Smart laundry monitor
- portfolio — Engineering portfolio
- polarcentre — Polarcentre dashboard
- vpn — Self-hosted WireGuard
- ha — Home Assistant
- backend — Sensor API & database
- mobile — Smart home mobile app
- pc — PC control center
- jellyfin — Jellyfin media server
- media-ui — Custom media interface
- archive — Expandable media archive
- oven — Oven notification device
- motion — Motion & ambient light
- door — Door closer prototype
- streamdeck — Touchscreen control deck
- minecraft — Minecraft server
- ai — Local AI experimentation

## Add a new project

In assets/projects.js copy a project object inside the projects array, give it a unique lowercase id and update the other fields. Separate objects with commas. The done list is the initial summary and later progress appears below in the journal. Use the new id for future updates. Colors are in assets/style.css. To test locally run python -m http.server 8000 inside the website folder and visit http://localhost:8000/. Opening index.html directly may block journal loading.
