# 🏁 IoT Racing Battle — ByteForge

A real-time IoT-powered racing web application that connects two physical RC cars via Firebase, enabling head-to-head race battles with live telemetry, lap tracking, penalty systems, leaderboards, and player statistics.

---

## 📖 Table of Contents

- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Pages and Routes](#pages-and-routes)
- [Components](#components)
- [Services](#services)
- [Firebase Architecture](#firebase-architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running the App](#running-the-app)
- [Race Flow](#race-flow)
- [Data Models](#data-models)

---

## 🎯 About the Project

**IoT Racing Battle by ByteForge** is the web application component of a hardware + software racing system. Two ESP32-powered RC cars transmit live sensor data (battery, temperature, speed) to Firebase Realtime Database. The web app reads this telemetry in real-time, manages the race lifecycle, records match results to Firestore, and maintains a competitive leaderboard.

---

## ✨ Features

- **Live Car Telemetry** — Real-time battery level, temperature, and speed for both cars via Firebase Realtime Database
- **Race Readiness Check** — Race cannot start unless both cars have >= 35% battery
- **Two-Player Login** — Two players must log in sequentially before a race can begin
- **Lap Selection** — Race organizer selects 1–5 laps before the battle starts
- **Automatic Path Assignment** — Racing path (1, 2, or 3) is randomly selected at race start
- **Countdown Timer** — 3-second countdown synced to Firebase before race begins
- **Live Race Dashboard** — Real-time display of lap winners, lap times, and penalty points per player
- **Penalty System** — If a player accumulates 100 penalty points, the opponent wins automatically
- **Auto Match Save** — Completed races are automatically saved to Firestore with lap times, winners, and penalty data
- **Leaderboard** — Filterable by path and lap count; ranked by best total lap time (penalty matches excluded)
- **Player Profiles** — Search any registered player to see total matches, wins, win rate, and per-path performance
- **Recent Matches** — Paginated history of all saved race records with detailed match modal
- **Path Control Panel** — Admin/debug page to manually set the active racing path in Realtime Database
- **Responsive Design** — Mobile-first layout with collapsible navigation

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Frontend Framework | React 19 + Vite 8 |
| Routing | React Router DOM v7 |
| Styling | Tailwind CSS v4 |
| Icons | React Icons v5 |
| Backend / Database | Firebase (Firestore + Realtime Database) |
| Build Tool | Vite |
| Linting | ESLint 9 |

---

## 📁 Project Structure

```
Web Application/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── byteforge_car_black_bg_removed.png   # Car 2 image
│   │   ├── byteforge_car_white_bg_removed.png   # Car 1 image
│   │   └── hero.png
│   ├── components/
│   │   ├── Footer.jsx                # Page footer
│   │   ├── Layout.jsx                # Shared layout wrapper (NavMenu + Outlet)
│   │   ├── LeaderboardPlayerCard.jsx # Top-3 podium card
│   │   ├── LeaderboardTable.jsx      # Full leaderboard table
│   │   ├── LoginForm.jsx             # Username/password login form
│   │   ├── MatchCard.jsx             # Clickable match summary card
│   │   ├── MatchDetailsModal.jsx     # Detailed match info modal
│   │   ├── NavMenu.jsx               # Sticky navbar with mobile drawer
│   │   ├── PathControl.jsx           # ESP32 path selector UI
│   │   └── RegisterForm.jsx          # New player registration form
│   ├── pages/
│   │   ├── HomePage.jsx              # Live car telemetry dashboard
│   │   ├── LapSelectionPage.jsx      # Pre-race lap count selector
│   │   ├── LeaderboardPage.jsx       # Filtered leaderboard view
│   │   ├── LoginPage.jsx             # Two-player login page
│   │   ├── PathControlPage.jsx       # Admin path control page
│   │   ├── PlayerProfilePage.jsx     # Player search & stats page
│   │   ├── RacePage.jsx              # Live race dashboard
│   │   ├── RecentMatchesPage.jsx     # Paginated match history
│   │   └── RegisterPage.jsx          # Player registration page
│   ├── services/
│   │   ├── leaderboardService.js     # Fetches & ranks leaderboard data
│   │   ├── raceResultService.js      # Saves finished race to Firestore
│   │   └── userService.js            # User lookup + full-name resolver (with cache)
│   ├── App.jsx                       # Root router and login state manager
│   ├── App.css                       # Global app styles
│   ├── firebaseConfig.js             # Firebase SDK initialization
│   ├── index.css                     # Base CSS
│   └── main.jsx                      # React DOM entry point
├── .env                              # Firebase credentials (not committed)
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 🗺 Pages and Routes

| Route | Page | Description |
|---|---|---|
| `/` | `HomePage` | Live telemetry for Car 1 & Car 2; Start Battle button |
| `/register` | `RegisterPage` | New player account creation |
| `/login` | `LoginPage` | Sequential two-player login before a race |
| `/lap-selection` | `LapSelectionPage` | Choose number of laps (1–5); race kickoff |
| `/race` | `RacePage` | Live race view — countdown, lap winners, penalties, final winner |
| `/players` | `PlayerProfilePage` | Search player by username; view stats & path performance |
| `/recent-matches` | `RecentMatchesPage` | Paginated list of all saved matches |
| `/leaderboard` | `LeaderboardPage` | Best-time leaderboard filtered by path & lap count |
| `/path-control` | `PathControlPage` | Admin panel to set active racing path on ESP32 |

---

## 🧩 Components

| Component | Purpose |
|---|---|
| `Layout.jsx` | Wraps all pages with `NavMenu` and `<Outlet />` |
| `NavMenu.jsx` | Sticky top navbar with links to Recent Matches, Players, Leaderboard; hamburger menu on mobile |
| `Footer.jsx` | Site-wide footer |
| `LoginForm.jsx` | Authenticates a player against Firestore `users` collection |
| `RegisterForm.jsx` | Creates a new user document in Firestore with zeroed stats |
| `MatchCard.jsx` | Summary card for a match (players, laps, path, winner/penalty) |
| `MatchDetailsModal.jsx` | Full-detail overlay for a selected match |
| `LeaderboardPlayerCard.jsx` | Podium card for top-3 ranked players |
| `LeaderboardTable.jsx` | Ranked table of all players for the selected filter |
| `PathControl.jsx` | Reads and writes `path_selection` to Realtime Database |

---

## ⚙️ Services

### `raceResultService.js`

Triggered automatically when `RacePage` detects a `finalwinner` in Realtime Database and `match_saved !== true`.

- Saves match document to Firestore `matches` collection (players, winner, laps, path, lap times, penalties)
- Increments `matchPlayed`, `totalWin`, and per-path stats (`paths.path{N}Matches`, `paths.path{N}Wins`) on both player documents
- Sets `match_saved: true` in Realtime Database to prevent duplicate saves

### `leaderboardService.js`

- Reads all documents from Firestore `matches`
- Filters by exact `path` and `lap_count`
- Excludes penalty matches (`isPenalty === true`)
- Calculates total lap time per player per match
- Keeps only each player's **personal best** time
- Returns players sorted ascending by best time

### `userService.js`

- `fetchUserByUsername(username)` — queries Firestore `users` collection; includes an in-memory cache to avoid repeated reads
- `fetchFullNameByUsername(username)` — returns `"FirstName LastName"` string for display; falls back to username if not found

---

## 🔥 Firebase Architecture

### Realtime Database (live race state)

```
/ (root)
├── player1                  # Username of Player 1
├── player2                  # Username of Player 2
├── race_status              # "countdown" | "started" | "finished"
├── countdown_value          # Seconds remaining in countdown (3 -> 0)
├── lap_selection            # Number of laps chosen (1–5)
├── path_selection           # Active racing path (1, 2, or 3)
├── lap1winner ... lap5winner   # Winner username per lap
├── lap_times                # { username: [time1, time2, ...] }
├── lap_winners              # Array of winner usernames per lap
├── player1_penalty          # Penalty points for Player 1
├── player2_penalty          # Penalty points for Player 2
├── finalwinner              # Username of race winner
├── match_saved              # Boolean — prevents duplicate Firestore saves
├── race_block_reason        # Reason if race is blocked
├── car1                     # { battery, temperature, speed }
└── car2                     # { battery, temperature, speed }
```

### Firestore (persistent records)

**Collection: `users`**
```
{
  firstName, lastName, username, password,
  matchPlayed, totalWin,
  paths: {
    path1Matches, path1Wins,
    path2Matches, path2Wins,
    path3Matches, path3Wins
  }
}
```

**Collection: `matches`**
```
{
  player1, player2, final_winner,
  lap_count, path,
  lap_times: { username: [seconds] },
  lap_winners: [username],
  isPenalty, player1_penalty, player2_penalty,
  created_at
}
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher
- A Firebase project with **Firestore** and **Realtime Database** enabled

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate into the web app directory
cd "Web Application"

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root of the `Web Application` directory with your Firebase project credentials:

```env
VITE_API_KEY=your_firebase_api_key
VITE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_DATABASE_URL=https://your_project-default-rtdb.firebaseio.com
VITE_PROJECT_ID=your_project_id
VITE_STORAGE_BUCKET=your_project.appspot.com
VITE_MESSAGING_SENDER_ID=your_sender_id
VITE_APP_ID=your_app_id
```

> **Never commit your `.env` file.** It is already listed in `.gitignore`.

You can find these values in your **Firebase Console -> Project Settings -> Your Apps -> SDK setup and configuration**.

### Running the App

```bash
# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173` by default.

```bash
# Build for production
npm run build

# Preview the production build
npm run preview

# Run ESLint
npm run lint
```

---

## 🏎 Race Flow

```
Home Page
  └─ Check live car telemetry (battery >= 35% for both cars)
       └─ "Start Battle" button enabled
            └─ /login  <- Player 1 logs in
                 └─ /login  <- Player 2 logs in
                      └─ /lap-selection  <- Choose 1–5 laps
                           └─ Race initialised in Realtime Database
                                └─ /race  <- 3-second countdown
                                     └─ Race "started"
                                          └─ ESP32 cars race; lap times & winners written by hardware
                                               └─ Final lap winner OR penalty >= 100 -> finalwinner set
                                                    └─ Match auto-saved to Firestore
                                                         └─ Player stats updated
```

---

## 📊 Data Models

### User (Firestore `users`)

| Field | Type | Description |
|---|---|---|
| `firstName` | string | Player's first name |
| `lastName` | string | Player's last name |
| `username` | string | Unique login identifier (lowercase) |
| `password` | string | Plain-text password (stored as-is) |
| `matchPlayed` | number | Total races participated |
| `totalWin` | number | Total race wins |
| `paths.path{N}Matches` | number | Matches played on path N (1, 2, 3) |
| `paths.path{N}Wins` | number | Wins on path N (1, 2, 3) |

### Match (Firestore `matches`)

| Field | Type | Description |
|---|---|---|
| `player1` | string | Username of Player 1 |
| `player2` | string | Username of Player 2 |
| `final_winner` | string | Username of the race winner |
| `lap_count` | number | Number of laps in the race |
| `path` | number | Racing path used (1, 2, or 3) |
| `lap_times` | object | `{ username: [sec, sec, ...] }` per player |
| `lap_winners` | array | Winner username per lap |
| `isPenalty` | boolean | Whether match was decided by penalty |
| `player1_penalty` | number | Penalty points for Player 1 |
| `player2_penalty` | number | Penalty points for Player 2 |
| `created_at` | timestamp | Firestore server timestamp |

---

> Built with love by **ByteForge**
