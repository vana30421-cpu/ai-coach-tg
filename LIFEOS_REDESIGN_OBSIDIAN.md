# LIFEOS redesign and Obsidian integration

## Design
- Consistent neutral surfaces, spacing, typography, borders and focus states.
- Remove decorative particle/aurora layers and redundant navigation entries without deleting feature modules or user data.
- Add a concise, searchable section hub with duplicate primary tabs removed.
- Preserve responsive navigation and existing routes.

## Obsidian
- Desktop Chromium: explicit Vault directory selection; permission-gated read/write through File System Access API; handle stored in IndexedDB.
- Two-way merge by stable record ID for tasks, goals, habits, projects, journal, knowledge, calendar events, weekly reviews and Kaizen entries.
- Once folder permission is granted, app saves trigger a debounced automatic sync while the permission remains available; unchanged files are not rewritten.
- Human-readable Markdown frontmatter plus embedded LIFEOS payload for additional fields.
- Include Kaizen improvement records and trip-mode plans in the Vault export.
- Android/Telegram WebView fallback: Markdown export/import and full JSON backup; no false claim of background sync.
- Companion Obsidian plugin creates folders and accepts URI notes only inside `LIFEOS/`.
- No remote vault upload or third-party sync service.

## Compatibility
- Existing `life_os_v45` storage key and record IDs remain unchanged.
- Sync merges records and never deletes Vault files or clears LIFEOS state.
- Physical Android/Telegram WebView testing is still required.
