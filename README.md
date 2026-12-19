# Secret Core • Midnight Iris

## Publish the updated site

Open the standalone preview outside the website folder to review the sample copy. It is a snapshot. Only upload the contents of the website folder to the root of secretcoreserver/secretcoreserver.github.io on main. Keep the assets folder intact. Back up any existing edits first. Use Add file → Upload files, review the changes and commit. In Settings → Pages choose Deploy from a branch, main, / (root), Save. Check Actions for deployment and open https://secretcoreserver.github.io/. Leave any existing custom domain settings alone. Cloudflare is optional and requires your own domain.

## Post an update

On the live site choose Journal → Edit on GitHub. Sign in as the repository owner. You can also open journal.md on GitHub and click the pencil. The public link only opens GitHub's editor. GitHub controls who can commit.

Paste this example immediately below the first heading, above the previous entries. Replace the date, title, status and text with what actually happened. Leave a blank line between paragraphs.

```md
## 2026-12-20 | nas | In progress | Testing a file restore | Storage, Security

I tried … and observed … . I learned … .

Next: Describe the next test.
```

Use exactly Planned, In progress or Milestone complete. Use YYYY-MM-DD. The latest date wins, with the top entry winning ties. Future dates appear immediately. A line starting with Next: in its own paragraph replaces the project’s next step. Use plain text in paragraphs. The site reads this specific Markdown format, not arbitrary Markdown or HTML. Avoid extra pipes in titles. Entries appear in Journal and on the matching project. The three newest also appear on Overview. The counts update automatically. The homepage uses the first three projects marked featured in assets/projects.js. Edit home() in assets/app.js to change the main heading or focus panel.

Choose Commit changes and commit to main, or merge your pull request. Wait for Pages to publish, refresh Journal and check the project. Commit a correction if needed. All repository content and history may be public. Never include tokens, passwords, private addresses or raw logs.

## Edit a card

Open assets/topics.js. Under homelab, locate the card by its title, for example Storage.

- summary appears on the card and in the popup.
- facts supplies the three values. Change the Capacity value here after a drive upgrade. Also update the Archive drive value in specs if the hardware changes.
- detail explains how it works. next describes the test or next action for this topic.
- title connects the card to its journal entries. Use matching spelling and capitalization in journal.md.

To add popup cards to another project, copy the homelab object under a new project ID, separate objects with a comma and replace the content. Use an empty related array for a standalone project. Projects without custom cards still display their description, completed work, engineering topics, next step and Build Log.

## Connect entries to filters

Use a fifth field after the title for comma-separated categories. For example, append `| Storage, Networking` to a NAS entry to show the same note under both filters. The category field is optional. Untagged entries appear under All categories.

The homelab timeline also includes nas and core notes through the related list in assets/topics.js. Status and next steps only change on the project named in the entry. Each note appears once in the main journal. Add new notes to journal.md rather than editing the standalone preview.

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
