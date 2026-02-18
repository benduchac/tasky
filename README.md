# Task Tracker

A simple, self-hosted project and task tracking tool. Built as a single HTML file with no build process or dependencies beyond a browser.

## Features

- **Project organization** - Group tasks by project
- **Status tracking** - Todo, In Progress, Waiting, Done with visual status indicators
- **Tracking numbers** - Automatically parse and display tracking numbers (e.g., for shipments)
- **Persistent storage** - Uses browser localStorage for data persistence
- **Export/Import** - Backup your tasks or sync between devices
- **Filtering** - View all tasks, only active tasks, or filter by status
- **Keyboard shortcuts** - Enter to save, Escape to cancel, double-click to edit

## Quick Start

### Option 1: Direct file access
1. Download `index.html`
2. Open it in your browser
3. Start tracking tasks

### Option 2: Self-hosted
1. Place `index.html` on your web server
2. Access via browser (works great over Tailscale!)
3. Optionally configure reverse proxy for custom domain

## Usage

### Projects
- Click **+ project** to create a new project
- Double-click project names to rename
- Click the arrow to collapse/expand projects
- Delete button (×) removes project and all tasks

### Tasks
- Click **+ task** within a project to add tasks
- Click the colored status dot to cycle through statuses
- Double-click task text to edit
- Include `(tracking: ABC123)` in task description to display tracking numbers
- Delete button (×) removes individual tasks

### Data Management
- **Export** - Downloads JSON backup of all projects and tasks
- **Import** - Restores from a previously exported JSON file
- All data stored in browser localStorage (no server required)

## Tracking Numbers

For tasks involving shipments or deliveries, include tracking info in parentheses:

```
Waiting on LED strips (tracking: 1Z999AA10123456784)
```

The tracker will automatically format it as a badge with the tracking number.

## Development Ideas

Potential features to add:
- Due dates and reminders
- Task priorities
- Multi-user support with server backend
- Integration with existing project management tools
- Mobile app version
- Markdown support in task descriptions
- Task dependencies
- Time tracking
- Labels/tags

## Technical Details

- **Zero dependencies** - Uses React from CDN, no npm/build step required
- **Single file** - Everything in one HTML file for easy deployment
- **Offline-capable** - Works without internet after initial load
- **Cross-browser** - Modern browsers only (Chrome, Firefox, Safari, Edge)

## License

MIT - do whatever you want with it

## Author

Built for managing homelab projects, media server maintenance, and DIY builds.
