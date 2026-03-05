# Tasky

A focused, self-hosted project and task tracker. Single HTML file frontend, tiny Node.js backend, server-side JSON storage. Designed for home server use over Tailscale.

## Features

- **Project organization** — group tasks by project
- **3 statuses** — Now (active), Later (backlog), Done
- **Global NOW panel** — collapsible grid at the top showing all active tasks across every project
- **Notes** — freeform notes on each task, always visible
- **Drag to reorder** — drag the ≡ handle to reorder tasks within a status group
- **Server-side storage** — data persists to a JSON file on the server, accessible from any device
- **Docker deployment** — single `docker compose up -d`

## Self-hosting

Requires Docker with the Compose plugin.

```bash
git clone https://github.com/benduchac/tasky.git
cd tasky
docker compose up -d
```

Access at `http://<server-ip>:1234`. Works great over Tailscale.

Data is persisted to `./data/data.json` on the host and survives container rebuilds.

## Usage

### Projects
- Click **+ project** to create a new project
- Click a project name to rename it
- Click the arrow to collapse/expand
- × removes the project and all its tasks

### Tasks
- Click **+ add task** to add tasks (Enter saves and keeps the form open for rapid entry)
- Tasks are grouped: **Now** at top, **Later** below, done tasks hidden behind a toggle
- Click anywhere on a task row to edit; click the status pill to change status inline
- Drag the **≡** handle to reorder within a status group
- **done** button on Now tasks marks them complete with a brief animation
- × (visible on hover) deletes a task

### Statuses
| Pill | Meaning |
|------|---------|
| NOW | Active — work on this |
| LATER | Backlog — do this eventually |
| DONE | Complete — hidden by default |

## Technical Details

- **Frontend** — React 18 via CDN, IBM Plex Mono, no build step
- **Backend** — Node.js stdlib only (`http`, `fs`), no npm dependencies
- **Storage** — atomic JSON file writes (`write tmp → rename`)
- **Container** — `node:20-alpine`, port 3000 internal / 1234 external

## License

MIT
