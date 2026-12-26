# AI Life Assistant

A clean, responsive personal productivity dashboard built with HTML5, CSS3, and vanilla JavaScript. Manage your tasks, study sessions, notes, habits, and calendar events in one place — all data persists in your browser's LocalStorage, so nothing leaves your device.

![AI Life Assistant](screenshots/dashboard.png)

## 🔑 Key features

- **Dashboard** — daily summary stats, today's schedule, and quick task entry.
- **AI Assistant** — chat interface with demo responses and typing indicator (frontend demo, no backend API).
- **Tasks** — add, complete, edit, delete, filter, and track progress with quick tasks.
- **Study Planner** — log study sessions with start/end times, categories, and stats.
- **Notes** — create, edit, pin, search, and categorize notes (Personal / Study / Work).
- **Habit Tracker** — daily and weekly habits with streak tracking and weekly progress.
- **Calendar** — monthly view with event dots, day selection, add/edit/delete events.
- **Responsive design** — mobile-friendly off-canvas sidebar with breakpoints down to 420px.
- **LocalStorage persistence** — your data stays in your browser across reloads.
- **Accessibility** — ARIA labels, keyboard support, and reduced-motion handling.

## 🛠 Technologies

- HTML5
- CSS3 (responsive grid, Flexbox, keyframe animations, media queries)
- JavaScript (ES6+, vanilla — no frameworks or build step)

## 📁 Project structure

```
AI- Life- Assistant/
├── index.html              # Main entry point (dashboard shell + nav)
├── css/
│   └── styles.css          # All styling and responsive breakpoints
├── js/
│   └── app.js              # All views, state, logic, and LocalStorage persistence
└── assets/
    └── favicon.svg         # Brand favicon
```

## 🚀 Run locally

### Option 1: Open directly (no server required)

1. Clone or download this repository.
2. Open `index.html` in your browser:
   ```powershell
   ii index.html
   ```

### Option 2: VS Code Live Server (recommended)

1. Open the project folder in VS Code.
2. Install the **Live Server** extension (Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.
4. The app opens at `http://127.0.0.1:5500/index.html` and reloads on save.

## 📸 Screenshots

Add screenshots to the `screenshots/` folder (not tracked yet), then reference them here:

| Page | Preview |
|------|---------|
| Dashboard | ![Dashboard](./screenshots/dashboard.png) |
| Tasks | ![Tasks](./screenshots/tasks.png) |
| Habit Tracker | ![Habits](./screenshots/habits.png) |
| Calendar | ![Calendar](./screenshots/calendar.png) |

> Screenshots are placeholders — capture your own after running the app and commit them to `screenshots/`.

## 🔮 Future improvements

- Connect a real AI backend for the assistant chat.
- User accounts and cloud sync (beyond LocalStorage).
- Dark mode theme toggle.
- Export/import data (JSON backup).
- Recurring tasks and reminders/notifications.
- Study streak calendar heatmap.
- Unit tests with a DOM library.

## 🔒 Privacy & security

- No passwords, API keys, or private information are stored in this repository.
- All data is stored locally in your browser (`localStorage`) and never sent to a server.
- The sample profile in `index.html` uses a placeholder email (`tamanna@example.com`).

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ for everyday productivity.
