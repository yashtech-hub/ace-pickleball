# Ace × TrackPB — AI-Powered Pickleball Tracking & Coaching Platform

Ace × TrackPB is a complete **15-page web frontend** for pickleball gameplay tracking, calibrated mini-court projection, performance analytics, explainable coaching insights, and printable match reports.

---

## Features

- **Aurora Glassmorphism UI & Motion System:** Dark-blue/violet glass theme featuring floating particles, moving cloud drift, sparkles, gradient mesh, animated SVG waves, cursor glow, subtle film grain, scroll progress bar, parallax layers, scroll zoom, blur-in scroll reveals, 3D tilt cards, split-text hero animation, and `prefers-reduced-motion` support.
- **TrackPB Live Playback & Court Calibration:** Load any local video (or run the built-in synthetic rally), click **4 court corners (`TL → TR → BR → BL`)** to solve the perspective homography matrix directly in the browser (equivalent to OpenCV `cv2.getPerspectiveTransform()` + `perspectiveTransform()`), export/save `court_points.json`, toggle overlay layers (boxes, MediaPipe skeleton, ball marker, Kalman trail, court polygon, top-right green mini-court, bottom-right `MATCH ANALYTICS` panel), jump along the rally timeline, and use keyboard shortcuts (`Space`, `←`, `→`, `R`).
- **Interactive Analytics & Heatmaps:** Chart.js visualizations for shot distribution, rally length trends, ball speed vs. accuracy, stroke accuracy, P1 vs. P2 radar comparison, movement paths, and spatial heatmaps (`thermal` & `cyan` palettes, zone filtering, intensity control, PNG export).
- **Explainable Coaching Engine:** Decision-table insight cards linked to exact metric triggers plus a persistent practice drill checklist.
- **Match Management & Reporting:** Drag-and-drop video upload validation (MP4/AVI/MOV/WebM, max 500 MB), simulated analysis flow, searchable/filterable/sortable match history, head-to-head match comparison, JSON export, and clean print-ready PDF match reports.
- **User Controls & Persistence:** Demo sign-in/sign-up, profile stats/badges, unit preferences (`km/h`/`mph`/`px/s`, `m`/`ft`/`px`), motion toggles, and validated feedback form — all persisted cleanly in `localStorage`.

---

## All 15 Frontend Pages

| # | Page | File | Purpose |
|---|---|---|---|
| 1 | Home (Landing) | `index.html` | Aurora hero with animated TrackPB rally canvas, pipeline overview, feature cards, heatmap preview, testimonials, and CTA |
| 2 | Upload Analysis | `upload.html` | Drag-and-drop video upload, preview player, metadata inputs, animated analysis progress, saves matches to History |
| 3 | TrackPB Live Playback | `playback.html` | Local video or demo rally, 4-corner court calibration, live mini-court, toggleable HUD layers, rally timeline |
| 4 | Analytics Dashboard | `dashboard.html` | Match selector, KPI cards, 4 Chart.js graphs, heatmap switcher, and key rally moments table |
| 5 | Player Performance | `player.html` | P1/P2 profiles, biomechanical metrics, radar overlay chart, movement path, heatmap, strengths & weaknesses |
| 6 | Match Comparison | `compare.html` | Side-by-side comparison of any two matches with delta tags and overlay charts |
| 7 | Court Heatmap Explorer | `heatmap.html` | Full court density map (P1 / P2 / Ball / Both), zone filter, palette & intensity slider, PNG export |
| 8 | AI Insights | `insights.html` | Coach summary, explainable rule cards, and interactive practice drill checklist |
| 9 | Match History | `history.html` | Search, filter, sort, reopen matches, export JSON, or delete records |
| 10 | Match Report | `report.html` | Print-ready white PDF layout with Chart.js chart, heatmap, breakdown tables, drills, JSON export, and share link |
| 11 | About | `about.html` | Problem statement, computer vision architecture modules, and technology stack |
| 12 | Contact / Feedback | `contact.html` | Validated feedback form with local submission history |
| 13 | Profile & Settings | `profile.html` | User stats/badges, speed & distance units, motion effect toggles, and demo data reset |
| 14 | Sign In | `signin.html` | Email/phone toggle, demo account shortcut, and `?next=` redirect support |
| 15 | Sign Up | `signup.html` | Email/phone toggle, live password strength meter, and local registration |

---

## Project Structure

```text
ace-pickleball/
├── frontend/
│   ├── assets/
│   │   ├── ace-core.css        # Design tokens, glassmorphism, motion keyframes, print styles
│   │   ├── ace-data.js         # Match store, TrackPB 3x3 homography solver, heatmap renderer
│   │   ├── ace-app.js          # Shared navbar/footer, cursor glow, sparkles, reveal, tilt, toasts
│   │   ├── guard.js            # ?next= redirect helper for auth pages
│   │   └── upload-check.js     # Video MIME/extension & 500 MB upload validation
│   ├── index.html
│   ├── upload.html
│   ├── playback.html
│   ├── dashboard.html
│   ├── player.html
│   ├── compare.html
│   ├── heatmap.html
│   ├── insights.html
│   ├── history.html
│   ├── report.html
│   ├── about.html
│   ├── contact.html
│   ├── profile.html
│   ├── signin.html
│   └── signup.html
├── backend/
│   └── .gitkeep                # Ready for FastAPI/Flask API integration
├── .gitignore
└── README.md
```

---

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript, HTML5 Canvas, Chart.js
- **Computer Vision & Analytics Architecture:** Ultralytics YOLOv8/v11, ByteTrack, Kalman Filter (`filterpy`), MediaPipe Pose (33 landmarks), OpenCV Homography, NumPy, Pandas, Scikit-learn
- **API Integration Ready:** FastAPI / Flask (`POST /upload`, `POST /analyze`, `GET /results/<id>`, `POST /feedback`)

---

## Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (recommended for running a local static server)
- A modern browser with internet access (Google Fonts and Chart.js load from CDN)

### Start the App

```bash
git clone https://github.com/yashtech-hub/ace-pickleball.git
cd ace-pickleball/frontend
npx serve -l 8000
```

Open **http://localhost:8000** in your browser. Press `Ctrl + C` to stop the server.

> You can also use the **Live Server** extension in VS Code by right-clicking `frontend/index.html` → **Open with Live Server**.

---

## System Pipeline & Data Schema

```text
Match Video → YOLOv8 Detection (Players, Paddles, Ball)
            → ByteTrack (Persistent IDs) + Kalman Filter (Ball Smoothing)
            → MediaPipe Pose (33 Landmarks per Cropped Player)
            → OpenCV Homography (4-Corner Pixels → Court Coordinates)
            → Shot Classification & Analytics JSON
            → Explainable Coaching Rules → Dashboard & PDF Report
```

Expected backend JSON payload for `GET /results/<id>`:

```json
{
  "frame_id": 142,
  "player1": { "bbox": [x1, y1, x2, y2], "track_id": 1, "pose_keypoints": [] },
  "player2": { "bbox": [x1, y1, x2, y2], "track_id": 2, "pose_keypoints": [] },
  "ball": { "x": 412, "y": 286 }
}
```

---

## Notes

- All demo authentication, uploads, analytics, match history, settings, and feedback run client-side via `localStorage` until connected to a live backend API.
- For accurate homography projection, use stationary elevated side-on or corner footage keeping all four court corners visible.
- When connecting a real Python backend, never store plaintext passwords (use hashing such as `bcrypt` or `argon2`) and add `__pycache__/`, `.venv/`, `*.pt`, `videos/`, `*.mp4`, `*.avi`, `*.mov`, and `court_points.json` to `.gitignore`.
