# NEET Health Flashcards

## Current State
New project — no existing frontend code.

## Requested Changes (Diff)

### Add
- Login page with email authentication using localStorage-based approved users list (default: ["admin@neet.com", "shyllaboy@boy.com"])
- Request Access form for unauthorized users to submit their email
- Admin portal protected by secret key "ADMIN123" — manage pending requests and approved users
- Flashcard player with 3D flip animation (perspective + rotateY via inline styles)
- All 75 flashcards across categories: Bacterial, Viral, Protozoan, Helminthic, Fungal, Control, Immunity, AIDS, Cancer, Drugs, Lifestyle, Abuse, Sports
- Mastery tracking (mark as done), search/filter, unmastered-only toggle
- Progress bar showing mastery %, card counter (e.g. "12 / 75")
- Reset all mastery button
- Dark/Light mode toggle persisted to localStorage key 'neet_theme'
- Header with progress bar, card counter, theme toggle, logout button

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Single-page React app with view state: 'login' | 'flashcards' | 'admin' | 'request'
2. localStorage keys: neet_approved_users, neet_access_requests, neet_mastered_ids, neet_theme
3. Login view: Zap icon logo, email input, login button, error state for unauthorized, Request Access + Admin Portal buttons
4. Request Access view: email input form, stores to localStorage neet_access_requests
5. Admin view: secret key gate (ADMIN123), then two tabs — Pending Requests and Approved Users with approve/reject/remove actions
6. Flashcard player: filtered card list, 3D flip card (inline perspective style), category badge, tip box on back, prev/next nav, mastered toggle, search bar, unmastered filter toggle, progress bar, card counter
7. Theme: dark (bg-slate-950, cards bg-slate-900) / light (bg-[#F0F2F5], cards bg-white), indigo-600 accent
