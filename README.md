# Secret Core | Midnight Iris

Secret Core is my personal engineering portfolio, documenting my projects, development progress, and the technical concepts I learn along the way.

## Website structure

The website is built using HTML, CSS, and JavaScript and is hosted through GitHub Pages.

Project information and development updates are stored separately from the website's design, making it easier to maintain and expand.

| File | Purpose |
|---|---|
| `index.html` | Main website structure |
| `assets/style.css` | Website styling and animations |
| `assets/app.js` | Navigation and functionality |
| `assets/projects.js` | Project information |
| `assets/topics.js` | Interactive overview cards |
| `journal.md` | Development updates |

## Posting an update

Development updates are recorded in `journal.md`. Each entry follows the same format:

```md
## 2026-12-20 | nas | In progress | Testing a file restore | Storage, Security

Tested the process of restoring archived files and verified that the recovered files were accessible.

Next: Evaluate additional backup methods.
```

Each heading contains the date, project ID, development status, title, and optional categories.

Projects use three development statuses:

- Planned
- In progress
- Milestone complete

The website automatically organizes entries by date and uses each project's most recent entry to determine its current status. Entries sharing the same date appear in the order they are written.

The `Next:` paragraph updates the project's next objective.

New entries appear in the Journal and corresponding Build Log. The three most recent updates also appear on the homepage.

## Overview cards

Interactive cards are configured in `assets/topics.js`. Each card provides additional information about a specific component of a project.

- `title` — Technical category.
- `summary` — Brief description.
- `facts` — Technical specifications.
- `detail` — How the component works.
- `next` — Future improvements or testing.

For example, upgrading the server's storage would involve updating the capacity in the Storage card and the project's hardware specifications.

## Build Log filtering

Journal entries can belong to multiple categories.

Adding `Storage, Networking` to an entry allows it to appear under both category filters. Selecting All categories displays the complete timeline.

Overview cards also link directly to their corresponding filtered Build Logs.

Related projects are connected through the `related` property in `assets/topics.js`. This allows the homelab to include NAS and Ubuntu development updates without duplicating entries.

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

## Adding a project

New projects are defined in `assets/projects.js` using a unique project ID.

The project definition contains its description, initial status, completed work, engineering topics, and next steps. Additional development progress is recorded in `journal.md`.

The website automatically updates its project listings and statistics when a new project is added.

## Local development

To test the website locally, run the following command from the website directory:

```bash
python -m http.server 8000
```

Open http://localhost:8000/ in a browser.

A local server allows the website to load journal entries correctly.

## Deployment

The website is hosted through GitHub Pages and automatically deploys changes committed to the main branch.

https://secretcoreserver.github.io/
