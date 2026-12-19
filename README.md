# Secret Core | Midnight Iris

Secret Core is a personal engineering portfolio documenting my work across computer engineering, embedded systems, self-hosted infrastructure, networking, and software development.

The website serves as an ongoing record of my projects, including their development, technical implementations, challenges, and future improvements.

## Website Structure

The portfolio is divided into three main sections.

### Overview

The homepage provides a summary of my engineering projects and current areas of development. It displays featured projects, project statistics, and recent development updates.

The statistics and latest updates are generated automatically from the project's information and development journal.

### Projects

The Projects section organizes projects according to their current development status:

- **Planned** — Projects intended for future development.
- **In progress** — Projects currently being developed or tested.
- **Milestone complete** — Projects that have reached a significant development objective.

Each project has its own page containing an overview, technical information, development history, and next steps.

Projects with multiple technical components can also include interactive overview cards. These cards provide more detailed explanations of individual systems without overcrowding the main project page.

### Journal

The Journal contains a chronological record of development across all projects.

Entries document implementations, experiments, troubleshooting, design decisions, and lessons learned throughout development.

The journal also supplies the development timelines displayed on individual project pages.

## Technical Implementation

The website is built using HTML, CSS, JavaScript, and Markdown. It is hosted through GitHub Pages.

The content and presentation are separated so that project information can be updated independently of the website's design.

| Technology | Purpose |
|---|---|
| HTML | Website structure |
| CSS | Layout, visual design, responsiveness, and animations |
| JavaScript | Dynamic content, navigation, filtering, and interactive components |
| Markdown | Development journal and project updates |
| GitHub Pages | Website hosting and deployment |

## File Structure

| File | Responsibility |
|---|---|
| `index.html` | Main website structure |
| `journal.md` | Development journal |
| `assets/projects.js` | Project information, specifications, and initial development status |
| `assets/topics.js` | Interactive technical cards and related project configurations |
| `assets/app.js` | Content rendering, navigation, filtering, and website functionality |
| `assets/style.css` | Visual theme, layout, and animations |
| `README.md` | Website documentation |

The website generates its project pages and development timelines from these files, reducing the need to manually maintain separate HTML pages.

## Development Journal

All development updates are maintained in `journal.md`.

Each entry identifies the project, date, development status, title, and relevant technical categories.

### Entry Format

```md
## 2026-12-20 | nas | In progress | Testing a file restore | Storage, Security

Tested the process of restoring archived files to verify
that the storage system can recover data successfully.

Next: Evaluate additional backup and recovery methods.
```

The heading contains five fields:

| Field | Description |
|---|---|
| Date | Date of the development update |
| Project ID | Identifies the associated project |
| Status | Current development status |
| Title | Brief description of the milestone |
| Categories | Optional technical classifications |

Dates use the `YYYY-MM-DD` format. Status values must match one of the three supported development statuses.

Entries are organized chronologically, with the most recent updates displayed first. When multiple entries share the same date, their order in the journal determines their display order.

The most recent entry for a project determines its displayed development status. An entry containing a separate `Next:` paragraph also updates the project's next development objective.

Entries become visible once published, including entries with future dates.

### Updating the Journal

New entries can be added by editing `journal.md` directly or selecting **Edit on GitHub** from the website's Journal section.

Add new entries beneath the main journal heading, above previous entries. Keep paragraphs separated by blank lines and follow the existing heading format.

The website uses a structured Markdown format to interpret entries. Additional pipe characters in titles and unsupported HTML or Markdown formatting should be avoided.

Once an update is committed and published, it automatically appears in:

- The main Journal.
- The corresponding project's Build Log.
- Relevant technical category filters.
- The homepage's Latest Updates section, if it is among the three most recent entries.

Project statistics are also updated automatically.

## Interactive Technical Cards

Larger projects are divided into technical categories that describe individual components of the system.

For example, the Proxmox homelab includes four categories:

| Category | Focus |
|---|---|
| Virtualization | Hypervisor, virtual machines, and containers |
| Storage | Network storage, filesystems, and archive management |
| Security | Authentication, access restrictions, and service isolation |
| Networking | Network configuration, virtual bridges, and connectivity |

Selecting a card opens a popup containing additional technical information, specifications, implementation details, and future objectives.

Each popup also provides access to its corresponding filtered Build Log.

### Updating Technical Cards

Technical card content is maintained in `assets/topics.js`.

Each card contains the following properties:

| Property | Purpose |
|---|---|
| `title` | Name of the technical category |
| `summary` | Short description displayed on the card and popup |
| `facts` | Key technical specifications |
| `detail` | Explanation of the implementation |
| `next` | Upcoming development objective |

For example, after expanding the server's storage capacity, the Storage card's capacity specification can be updated in `facts`. The project's hardware specifications should also be updated where applicable.

The card title is used to associate the category with development journal entries. Category names should therefore use consistent spelling and capitalization.

Additional projects can use the same interactive card system by defining their own categories under their project ID in `assets/topics.js`.

Projects without custom technical cards retain their standard overview, completed work, engineering topics, next
