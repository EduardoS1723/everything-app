# Everything App

**One home screen for all the small tools I use every day.**

👉 **Open it:** https://eduardos1723.github.io/everything-app/ (installable on phone and desktop)

---

## What this is

Everything App is a **personal side project**. I'm building it for two reasons:

1. **To be more productive myself.** I was juggling a to-do app, a notes app, a habit tracker, a
   reading list and more. I wanted them in one place that opens instantly, works offline and
   looks the way I like.
2. **To learn.** It's a playground for trying out how a small app can be **fast, friendly and
   fully under my control**, without big frameworks, accounts or servers.

It's made first of all for me, so features come from what I actually need day to day. Anyone is
welcome to open it and use it, though.

> 🔒 **Your data stays on your device.** There is no account and no server database. Everything
> you type is saved in your own browser, and opening this site gives you your own empty copy.

---

## What's inside

The home screen greets you by time of day, shows a quote of the day, and has a grid of
**modules**. Each module is a small self-contained tool:

| | Module | What it does |
|---|---|---|
| ✅ | **To-Do** | Tasks with deadlines and priorities, a calendar view and a trash bin |
| 🗂️ | **Projects** | Trello-style boards: columns, cards, images, drag and drop |
| 🔥 | **Habit Tracker** | Streaks with "ice freezes" that save a streak on a missed day, plus reminders |
| ⏳ | **Countdowns** | Live countdowns to trips, launches and birthdays |
| ⚖️ | **Decisions** | Pros & cons, weighted matrix, Eisenhower and impact/effort templates |
| 📝 | **Notes** | Quick free-text notes |
| 🔖 | **Bookmarks** | Saved links |
| 🎮 | **Game Tracker** | Shortcut to my standalone game tracker app (coming soon) |
| 📚 | **Books** | Reading tracker with ratings, reviews and tier lists |
| 📺 | **Video Drop** | A queue of new uploads from the YouTube channels I follow |

**And around them:**

- 🎨 **Hub styles:** six themes (dark, glass, aurora, neon, sunset, paper) plus custom colors.
- ✏️ **Customize layout:** drag cards around, resize them, turn modules on and off.
- 🔔 **Notifications:** a morning briefing and habit reminders.
- 💾 **Backup:** export everything to a file and import it anywhere.
- 📡 **Share over Wi-Fi:** send chosen modules straight to another device with a 6-digit code.
- 🔄 **Auto-update:** new versions install themselves, without interrupting you.
- 📴 **Works offline:** once opened, it keeps working without internet.

---

## Tech

The goal is to stay **small and simple**: the startup download is kept under 100 KB, with no
UI library, state library or router. The only third-party code that ships is Svelte's compiled
output and Workbox (for offline support and updates).

| Area | What I use | Why |
|---|---|---|
| UI | [**Svelte 4**](https://svelte.dev) | Compiles to plain JavaScript, so no framework is shipped to the browser |
| Build | [**Vite 5**](https://vitejs.dev) | Fast dev server and a small production build |
| Offline + install | [**vite-plugin-pwa**](https://vite-pwa-org.netlify.app) / Workbox | Service worker, app manifest, offline cache, updates |
| Styling | Plain CSS + **design tokens** (CSS variables) | One file defines every color, font and spacing, so themes are just token swaps |
| Storage | Browser `localStorage` behind a small **storage adapter** | Can later be swapped for a sync backend without touching the modules |
| Device-to-device share | **WebRTC** data channels | Data goes directly between devices, encrypted, never through a server |
| Notifications | Notifications API, service worker, Periodic Background Sync | Reminders while the app is open, and best effort while it's closed (installed app) |
| Hosting + CI | **GitHub Actions** → **GitHub Pages** | Every push builds and publishes; installed apps update themselves |

**Design ideas I'm exploring:**

- **Modular by design.** Each tool is its own folder and only loads when you open it, so
  adding or removing one never breaks the others.
- **Offline-first.** The app has to be useful with no connection at all.
- **Phone-friendly.** Swipe-in sidebar, touch drag and drop, the phone's back button handled
  properly, large tap targets.
- **No lock-in.** No accounts and no cloud. You can take your data with you as a single file.

---

## About this repository

This repo only contains the **built website** that GitHub Pages serves. It's published
automatically and overwritten on every update. The source code lives in a separate private
repository while the project is still evolving.

Planned next: 🔎 search, 🧩 widgets, ☁️ sync between devices.
