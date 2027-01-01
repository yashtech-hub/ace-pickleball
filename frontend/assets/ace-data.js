/* ==========================================================================
   ACE × TrackPB — Centralized Match Dataset, Coaching Rules & Persistence Store
   Mirrors the planned FastAPI/Flask JSON schema (/results/<id>) so connecting
   a real Python backend later is a drop-in swap.
   ========================================================================== */

(function () {
  const DEFAULT_MATCHES = [
    {
      id: "ACE-2026-0720-01",
      title: "League Quarterfinal vs. Marcus Chen",
      shortLabel: "Jul 20 · vs. Marcus Chen",
      date: "2026-07-20",
      duration: "41:18",
      durationSec: 2478,
      frames: 1842,
      fps: 30,
      videoFile: "videos/sample.mp4",
      cameraAngle: "Elevated side-on · 4-corner calibrated",
      winner: "Player 2",
      score: "11-7, 9-11, 8-11",
      setsWon: "1 – 2",
      longestRally: 27,
      totalRallies: 48,
      totalShots: 396,
      avgSpeedKmh: 38,
      peakSpeedKmh: 62,
      avgSpeedPxS: 214,
      avgAccuracy: 85,
      players: {
        p1: {
          id: 1,
          label: "P1",
          name: "Player A (You)",
          hand: "Right-handed",
          style: "Aggressive kitchen & third-shot drop",
          winRate: 64,
          reactionSec: 0.43,
          baselineReactionSec: 0.61,
          kitchenReactionSec: 0.34,
          coveragePct: 81,
          accuracyPct: 86,
          unforcedErrors: 14,
          winners: 21,
          contactHeightM: 1.02,
          distanceM: 1184,
          distancePx: 38240,
          avgSpeedKmh: 38,
          avgSpeedPxS: 214,
          maxSpeedPxS: 468,
          wristShoulderDeg: 138,
          armExtensionPct: 84,
          radar: [81, 86, 74, 72, 85, 76],
          strengths: [
            "Dominates deuce-side lateral coverage (81% effective court area).",
            "89% conversion rate on net volleys and kitchen resets.",
            "Consistent third-shot drop landing depth in Set 1."
          ],
          weaknesses: [
            "Backhand accuracy drops from 91% → 68% above 40 km/h.",
            "Late split-step near baseline (0.61s vs 0.34s at kitchen).",
            "Predictable cross-court dink pace in Set 3."
          ],
          movementPath: [[0.22,0.78],[0.28,0.68],[0.38,0.58],[0.45,0.46],[0.62,0.49],[0.54,0.62],[0.32,0.64],[0.26,0.44],[0.48,0.36],[0.71,0.42],[0.65,0.61],[0.42,0.71]],
          heatPoints: [[0.28,0.66,0.9],[0.42,0.62,0.75],[0.55,0.58,0.65],[0.35,0.75,0.55],[0.65,0.72,0.48],[0.48,0.82,0.42],[0.24,0.58,0.38]]
        },
        p2: {
          id: 2,
          label: "P2",
          name: "Marcus Chen",
          hand: "Left-handed",
          style: "Counter-puncher & deep drive specialist",
          winRate: 72,
          reactionSec: 0.39,
          baselineReactionSec: 0.48,
          kitchenReactionSec: 0.31,
          coveragePct: 79,
          accuracyPct: 88,
          unforcedErrors: 11,
          winners: 24,
          contactHeightM: 1.07,
          distanceM: 1126,
          distancePx: 36410,
          avgSpeedKmh: 41,
          avgSpeedPxS: 231,
          maxSpeedPxS: 512,
          wristShoulderDeg: 144,
          armExtensionPct: 89,
          radar: [79, 88, 82, 84, 83, 81],
          strengths: [
            "Fast baseline-to-kitchen transition speed after deep returns.",
            "High-velocity topspin drives targeting opponent backhand.",
            "Composure in 15+ shot extended rallies (won 7 of 9)."
          ],
          weaknesses: [
            "Vulnerable to sudden short-angle lobs over the right shoulder.",
            "Lower accuracy on defensive stretched forehand blocks (74%).",
            "Tends to crowd the centerline during high-pace exchanges."
          ],
          movementPath: [[0.76,0.22],[0.68,0.32],[0.58,0.42],[0.48,0.38],[0.34,0.34],[0.42,0.22],[0.61,0.19],[0.74,0.28],[0.64,0.41],[0.44,0.36],[0.29,0.24],[0.52,0.27]],
          heatPoints: [[0.62,0.32,0.92],[0.48,0.28,0.8],[0.74,0.24,0.68],[0.38,0.36,0.52],[0.56,0.42,0.7],[0.68,0.18,0.45]]
        }
      },
      ballHeatPoints: [[0.5,0.5,0.95],[0.45,0.46,0.72],[0.55,0.54,0.72],[0.32,0.62,0.6],[0.68,0.35,0.62],[0.26,0.78,0.5],[0.75,0.22,0.48],[0.5,0.38,0.82],[0.52,0.62,0.78]],
      shotDistribution: {
        labels: ["Dink", "Forehand Drive", "Backhand", "3rd-Shot Drop", "Volley", "Smash", "Lob", "Serve"],
        counts: [112, 68, 54, 48, 56, 19, 13, 26],
        accuracy: [91, 86, 68, 79, 89, 95, 77, 92]
      },
      rallies: [6, 9, 4, 12, 8, 15, 7, 11, 27, 9, 14, 18, 6, 13, 21, 10],
      sets: [
        { name: "Set 1", winner: "Player 1", score: "11–7", longest: 14, avgSpeed: 36, accuracy: 84, errorsP1: 3, errorsP2: 5 },
        { name: "Set 2", winner: "Player 2", score: "9–11", longest: 19, avgSpeed: 40, accuracy: 85, errorsP1: 5, errorsP2: 3 },
        { name: "Set 3", winner: "Player 2", score: "8–11", longest: 27, avgSpeed: 38, accuracy: 89, errorsP1: 6, errorsP2: 3 }
      ],
      timeline: [
        { sec: 0, time: "0:00", shot: "Serve", detail: "Deep serve to backhand corner", player: "P1", conf: 0.97, speed: 44 },
        { sec: 3, time: "0:03", shot: "Forehand Drive", detail: "Cross-court topspin return", player: "P2", conf: 0.94, speed: 52 },
        { sec: 7, time: "0:07", shot: "3rd-Shot Drop", detail: "Soft arc lands inside kitchen", player: "P1", conf: 0.91, speed: 24 },
        { sec: 11, time: "0:11", shot: "Dink", detail: "Kitchen exchange ×4, lateral slide", player: "P1", conf: 0.96, speed: 19 },
        { sec: 16, time: "0:16", shot: "Backhand", detail: "Defensive pop-up above net", player: "P2", conf: 0.89, speed: 34 },
        { sec: 19, time: "0:19", shot: "Volley", detail: "Crisp punch volley down the line", player: "P1", conf: 0.96, speed: 41 },
        { sec: 24, time: "0:24", shot: "Lob", detail: "High topspin lob clears paddle", player: "P2", conf: 0.88, speed: 29 },
        { sec: 29, time: "0:29", shot: "Smash", detail: "Overhead put-away winner!", player: "P1", conf: 0.98, speed: 62 }
      ],
      insights: [
        {
          id: "ins-1",
          player: "p1",
          type: "strength",
          rule: "IF kitchen_coverage >= 78% AND volley_acc >= 85%",
          title: "Excellent net presence & coverage",
          body: "Player 1 covered 81% of effective court area and won 89% of net exchanges — well above the 70% benchmark for 4.0+ competitive players."
        },
        {
          id: "ins-2",
          player: "p1",
          type: "warning",
          rule: "IF backhand_acc_high_pace < 72% (speed > 40 km/h)",
          title: "Backhand breaks down under pace",
          body: "Backhand accuracy drops 23 percentage points (91% → 68%) when incoming balls exceed 40 km/h. MediaPipe wrist-angle lag indicates late preparation."
        },
        {
          id: "ins-3",
          player: "p1",
          type: "timing",
          rule: "IF baseline_reaction - kitchen_reaction > 0.20s",
          title: "Delayed split-step near baseline",
          body: "Reaction time rises from 0.34s at the kitchen line to 0.61s on deep baseline drives. Initiating the split-step at opponent contact saves ~0.15s."
        },
        {
          id: "ins-4",
          player: "p2",
          type: "strength",
          rule: "IF long_rally_win_pct >= 70% (shots >= 15)",
          title: "Clinical patience in extended rallies",
          body: "Player 2 captured 7 of 9 rallies lasting 15+ shots by relentlessly targeting the opponent's backhand hip zone before speeding up."
        }
      ],
      recommendations: [
        { id: "rec-1", priority: "01", impact: "+9% win prob", title: "High-pace backhand return drill", drill: "Feed 50 balls at 42–48 km/h to backhand hip; aim cross-court kitchen target cone." },
        { id: "rec-2", priority: "02", impact: "-0.15s reaction", title: "Contact-triggered split-step", drill: "Shadow footwork ladder synced to audible paddle pop cue from the baseline." },
        { id: "rec-3", priority: "03", impact: "+6% rally win", title: "Vary cross-court dink pace", drill: "Alternate 2 soft dead-dinks with 1 pushing topspin dink to break opponent rhythm." },
        { id: "rec-4", priority: "04", impact: "+11% drop depth", title: "3rd-shot drop consistency", drill: "3×15 reps from transition zone aiming for the 2 ft zone behind the net." }
      ]
    },
    {
      id: "ACE-2026-0718-02",
      title: "Club Ladder vs. Priya Nair",
      shortLabel: "Jul 18 · vs. Priya Nair",
      date: "2026-07-18",
      duration: "32:44",
      durationSec: 1964,
      frames: 1410,
      fps: 30,
      videoFile: "videos/ladder_july18.mp4",
      cameraAngle: "Baseline elevated tripod · Calibrated",
      winner: "Player 1",
      score: "11-6, 11-8",
      setsWon: "2 – 0",
      longestRally: 19,
      totalRallies: 36,
      totalShots: 284,
      avgSpeedKmh: 35,
      peakSpeedKmh: 57,
      avgSpeedPxS: 196,
      avgAccuracy: 89,
      players: {
        p1: {
          id: 1, label: "P1", name: "Player A (You)", hand: "Right-handed", style: "Soft-game control",
          winRate: 78, reactionSec: 0.37, baselineReactionSec: 0.44, kitchenReactionSec: 0.31,
          coveragePct: 84, accuracyPct: 91, unforcedErrors: 7, winners: 19, contactHeightM: 1.05,
          distanceM: 942, distancePx: 30820, avgSpeedKmh: 35, avgSpeedPxS: 196, maxSpeedPxS: 441,
          wristShoulderDeg: 142, armExtensionPct: 88, radar: [84, 91, 83, 70, 90, 82],
          strengths: ["Exceptional soft hands — 94% dink accuracy.", "Only 7 unforced errors across 2 sets.", "Quick recovery after cross-court pulls."],
          weaknesses: ["Slightly passive on chest-high attackable balls.", "Lob depth averages 1.1m short of baseline."],
          movementPath: [[0.25,0.72],[0.34,0.60],[0.46,0.52],[0.58,0.55],[0.49,0.64],[0.31,0.59],[0.44,0.48],[0.62,0.54]],
          heatPoints: [[0.35,0.62,0.88],[0.52,0.58,0.92],[0.42,0.68,0.64],[0.64,0.66,0.5]]
        },
        p2: {
          id: 2, label: "P2", name: "Priya Nair", hand: "Right-handed", style: "Baseline aggressor",
          winRate: 58, reactionSec: 0.45, baselineReactionSec: 0.51, kitchenReactionSec: 0.38,
          coveragePct: 74, accuracyPct: 83, unforcedErrors: 13, winners: 14, contactHeightM: 0.99,
          distanceM: 988, distancePx: 32100, avgSpeedKmh: 39, avgSpeedPxS: 218, maxSpeedPxS: 486,
          wristShoulderDeg: 136, armExtensionPct: 81, radar: [74, 83, 71, 85, 76, 70],
          strengths: ["Heavy forehand drive from baseline.", "Strong first-serve placement percentage (94%)."],
          weaknesses: ["Struggled to close the transition zone quickly.", "13 unforced errors on low kitchen dinks."],
          movementPath: [[0.72,0.26],[0.64,0.34],[0.52,0.28],[0.38,0.32],[0.48,0.24],[0.68,0.22]],
          heatPoints: [[0.58,0.26,0.86],[0.42,0.22,0.72],[0.68,0.32,0.6]]
        }
      },
      ballHeatPoints: [[0.5,0.5,0.88],[0.42,0.58,0.72],[0.58,0.34,0.68],[0.35,0.65,0.5],[0.65,0.28,0.55]],
      shotDistribution: {
        labels: ["Dink", "Forehand Drive", "Backhand", "3rd-Shot Drop", "Volley", "Smash", "Lob", "Serve"],
        counts: [92, 42, 34, 38, 36, 14, 10, 18],
        accuracy: [94, 88, 84, 87, 90, 93, 80, 95]
      },
      rallies: [5, 8, 11, 7, 14, 6, 19, 9, 12, 8, 15, 10],
      sets: [
        { name: "Set 1", winner: "Player 1", score: "11–6", longest: 14, avgSpeed: 34, accuracy: 88, errorsP1: 3, errorsP2: 7 },
        { name: "Set 2", winner: "Player 1", score: "11–8", longest: 19, avgSpeed: 36, accuracy: 90, errorsP1: 4, errorsP2: 6 }
      ],
      timeline: [
        { sec: 0, time: "0:00", shot: "Serve", detail: "Body serve jamming forehand", player: "P1", conf: 0.96, speed: 40 },
        { sec: 4, time: "0:04", shot: "3rd-Shot Drop", detail: "Textbook apex over net cord", player: "P1", conf: 0.95, speed: 22 },
        { sec: 9, time: "0:09", shot: "Dink", detail: "Cross-court patience battle ×5", player: "P2", conf: 0.92, speed: 18 },
        { sec: 15, time: "0:15", shot: "Volley", detail: "Clean angle winner off hip", player: "P1", conf: 0.97, speed: 39 }
      ],
      insights: [
        { id: "ins-21", player: "p1", type: "strength", rule: "IF dink_accuracy >= 92% AND unforced_errors <= 8", title: "Zero-panic soft game dominance", body: "94% dink accuracy paired with only 7 unforced errors neutralized Priya's baseline power completely." },
        { id: "ins-22", player: "p1", type: "timing", rule: "IF attackable_popups_converted < 60%", title: "Room to punish high pop-ups", body: "4 balls above net height were reset softly instead of rolled down — adding selective speed-ups will close games faster." }
      ],
      recommendations: [
        { id: "rec-21", priority: "01", impact: "+7% winners", title: "Yellow-light speedup recognition", drill: "Attack any ball contacting above 1.0m with a compact flick volley." },
        { id: "rec-22", priority: "02", impact: "+1.1m depth", title: "Deep defensive lob calibration", drill: "Aim lobs to the final 4 ft baseline strip using relaxed wrist lift." }
      ]
    },
    {
      id: "ACE-2026-0712-03",
      title: "Practice Scrimmage vs. David Park",
      shortLabel: "Jul 12 · vs. David Park",
      date: "2026-07-12",
      duration: "28:12",
      durationSec: 1692,
      frames: 1180,
      fps: 30,
      videoFile: "videos/scrimmage_july12.mp4",
      cameraAngle: "Corner elevated GoPro · Calibrated",
      winner: "Player 1",
      score: "11-9, 11-5",
      setsWon: "2 – 0",
      longestRally: 22,
      totalRallies: 32,
      totalShots: 248,
      avgSpeedKmh: 40,
      peakSpeedKmh: 65,
      avgSpeedPxS: 228,
      avgAccuracy: 87,
      players: {
        p1: {
          id: 1, label: "P1", name: "Player A (You)", hand: "Right-handed", style: "Fast-hands volleyer",
          winRate: 74, reactionSec: 0.40, baselineReactionSec: 0.49, kitchenReactionSec: 0.32,
          coveragePct: 79, accuracyPct: 87, unforcedErrors: 9, winners: 22, contactHeightM: 1.06,
          distanceM: 865, distancePx: 28400, avgSpeedKmh: 40, avgSpeedPxS: 228, maxSpeedPxS: 492,
          wristShoulderDeg: 146, armExtensionPct: 87, radar: [79, 87, 81, 86, 82, 79],
          strengths: ["Peak smash speed hit 65 km/h with 96% placement.", "Strong net reflexes in firefights."],
          weaknesses: ["Occasional footwork drift into kitchen line.", "Return depth dipped in mid-Set 1."],
          movementPath: [[0.3,0.75],[0.42,0.62],[0.55,0.56],[0.68,0.60],[0.51,0.70],[0.32,0.56]],
          heatPoints: [[0.45,0.60,0.85],[0.60,0.56,0.78],[0.38,0.72,0.65]]
        },
        p2: {
          id: 2, label: "P2", name: "David Park", hand: "Right-handed", style: "All-court counter",
          winRate: 62, reactionSec: 0.42, baselineReactionSec: 0.50, kitchenReactionSec: 0.36,
          coveragePct: 76, accuracyPct: 84, unforcedErrors: 12, winners: 16, contactHeightM: 1.01,
          distanceM: 912, distancePx: 29980, avgSpeedKmh: 38, avgSpeedPxS: 211, maxSpeedPxS: 470,
          wristShoulderDeg: 140, armExtensionPct: 83, radar: [76, 84, 75, 76, 79, 75],
          strengths: ["Good backhand slice return.", "Solid lob defense under pressure."],
          weaknesses: ["Over-hits overhead resets.", "Slow pivot on wide forehand pulls."],
          movementPath: [[0.65,0.28],[0.52,0.34],[0.39,0.29],[0.58,0.24],[0.71,0.31]],
          heatPoints: [[0.52,0.30,0.82],[0.66,0.28,0.70],[0.38,0.28,0.58]]
        }
      },
      ballHeatPoints: [[0.5,0.48,0.92],[0.44,0.6,0.72],[0.56,0.32,0.70]],
      shotDistribution: {
        labels: ["Dink", "Forehand Drive", "Backhand", "3rd-Shot Drop", "Volley", "Smash", "Lob", "Serve"],
        counts: [64, 58, 36, 28, 34, 12, 6, 10],
        accuracy: [88, 86, 81, 82, 91, 96, 83, 90]
      },
      rallies: [7, 10, 6, 16, 8, 22, 9, 13, 5, 11],
      sets: [
        { name: "Set 1", winner: "Player 1", score: "11–9", longest: 22, avgSpeed: 41, accuracy: 86, errorsP1: 5, errorsP2: 6 },
        { name: "Set 2", winner: "Player 1", score: "11–5", longest: 14, avgSpeed: 39, accuracy: 88, errorsP1: 4, errorsP2: 6 }
      ],
      timeline: [
        { sec: 0, time: "0:00", shot: "Serve", detail: "Wide spin serve", player: "P1", conf: 0.95, speed: 46 },
        { sec: 5, time: "0:05", shot: "Volley", detail: "Rapid kitchen hands exchange", player: "P2", conf: 0.93, speed: 48 },
        { sec: 12, time: "0:12", shot: "Smash", detail: "Overhead angle 65 km/h", player: "P1", conf: 0.99, speed: 65 }
      ],
      insights: [
        { id: "ins-31", player: "p1", type: "strength", rule: "IF smash_speed >= 60 AND smash_acc >= 92%", title: "Elite overhead finishing", body: "Peak overhead velocity hit 65 km/h with 96% court placement accuracy." }
      ],
      recommendations: [
        { id: "rec-31", priority: "01", impact: "+5% depth", title: "Kitchen-line balance discipline", drill: "Use tape 6 inches behind NVZ line during fast-hands volley drills." }
      ]
    }
  ];

  const MATCHES_KEY = "ace_matches_v2";
  const ACTIVE_MATCH_KEY = "ace_active_match_id";
  const SETTINGS_KEY = "ace_settings_v2";
  const COMPLETED_DRILLS_KEY = "ace_completed_drills";
  const COURT_POINTS_KEY = "trackpb_court_points";

  function loadMatches() {
    try {
      const raw = localStorage.getItem(MATCHES_KEY);
      if (!raw) {
        localStorage.setItem(MATCHES_KEY, JSON.stringify(DEFAULT_MATCHES));
        return DEFAULT_MATCHES.slice();
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_MATCHES.slice();
    } catch (e) {
      return DEFAULT_MATCHES.slice();
    }
  }

  function saveMatches(matches) {
    try { localStorage.setItem(MATCHES_KEY, JSON.stringify(matches)); } catch (e) {}
  }

  function getMatchById(id) {
    const list = loadMatches();
    return list.find(m => m.id === id) || list[0];
  }

  function getActiveMatch() {
    const qp = new URLSearchParams(location.search).get("match");
    if (qp) {
      const found = loadMatches().find(m => m.id === qp);
      if (found) {
        localStorage.setItem(ACTIVE_MATCH_KEY, found.id);
        return found;
      }
    }
    const stored = localStorage.getItem(ACTIVE_MATCH_KEY);
    return getMatchById(stored);
  }

  function setActiveMatch(id) {
    localStorage.setItem(ACTIVE_MATCH_KEY, id);
  }

  function addAnalyzedMatch(meta) {
    const list = loadMatches();
    const id = "ACE-" + new Date().toISOString().slice(0, 10).replace(/-/g, "") + "-" + String(Math.floor(Math.random() * 90 + 10));
    const seed = JSON.parse(JSON.stringify(DEFAULT_MATCHES[0]));
    const cleanName = (meta.fileName || "uploaded_match.mp4").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
    seed.id = id;
    seed.title = meta.title || ("Uploaded · " + cleanName);
    seed.shortLabel = "New · " + (meta.title || cleanName).slice(0, 24);
    seed.date = new Date().toISOString().slice(0, 10);
    seed.videoFile = meta.fileName || "uploaded_match.mp4";
    seed.cameraAngle = meta.cameraAngle || "User uploaded · TrackPB ready";
    seed.frames = meta.frames || 1520 + Math.floor(Math.random() * 700);
    seed.totalShots = 290 + Math.floor(Math.random() * 140);
    seed.avgSpeedKmh = 36 + Math.floor(Math.random() * 8);
    seed.avgAccuracy = 83 + Math.floor(Math.random() * 9);
    seed.longestRally = 16 + Math.floor(Math.random() * 14);
    list.unshift(seed);
    saveMatches(list);
    setActiveMatch(id);
    return seed;
  }

  function deleteMatch(id) {
    const list = loadMatches().filter(m => m.id !== id);
    if (!list.length) return false;
    saveMatches(list);
    if (localStorage.getItem(ACTIVE_MATCH_KEY) === id) setActiveMatch(list[0].id);
    return true;
  }

  function resetAllData() {
    localStorage.removeItem(MATCHES_KEY);
    localStorage.removeItem(ACTIVE_MATCH_KEY);
    localStorage.removeItem(COMPLETED_DRILLS_KEY);
    localStorage.removeItem(COURT_POINTS_KEY);
  }

  function getSettings() {
    try {
      return Object.assign({ speedUnit: "kmh", distUnit: "m", skillLevel: "4.0", hand: "Right-handed", showSparkles: true, showCursorGlow: true }, JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}"));
    } catch (e) {
      return { speedUnit: "kmh", distUnit: "m", skillLevel: "4.0", hand: "Right-handed", showSparkles: true, showCursorGlow: true };
    }
  }
  function saveSettings(s) {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(s)); } catch (e) {}
  }

  function getCompletedDrills() {
    try { return JSON.parse(localStorage.getItem(COMPLETED_DRILLS_KEY) || "[]"); }
    catch (e) { return []; }
  }
  function toggleCompletedDrill(drillId) {
    const arr = getCompletedDrills();
    const idx = arr.indexOf(drillId);
    if (idx === -1) arr.push(drillId);
    else arr.splice(idx, 1);
    localStorage.setItem(COMPLETED_DRILLS_KEY, JSON.stringify(arr));
    return arr;
  }

  function formatSpeed(kmh, pxS) {
    const s = getSettings();
    if (s.speedUnit === "mph") return Math.round(kmh * 0.621371) + " mph";
    if (s.speedUnit === "pxs") return Math.round(pxS || kmh * 5.6) + " px/s";
    return Math.round(kmh) + " km/h";
  }

  function formatDist(m, px) {
    const s = getSettings();
    if (s.distUnit === "ft") return Math.round(m * 3.28084) + " ft";
    if (s.distUnit === "px") return Math.round(px || m * 32) + " px";
    return Math.round(m) + " m";
  }

  /* ========================================================================
     TrackPB Pure-JS 3x3 Homography Solver (Gaussian Elimination)
     Maps 4 clicked court corners (1->2->3->4) to mini-court coordinates.
     Exact browser equivalent of cv2.getPerspectiveTransform + perspectiveTransform
     ======================================================================== */
  function computeHomography(src, dst) {
    if (!src || src.length !== 4 || !dst || dst.length !== 4) return null;
    const A = [];
    const b = [];
    for (let i = 0; i < 4; i++) {
      const [x, y] = src[i];
      const [u, v] = dst[i];
      A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]); b.push(u);
      A.push([0, 0, 0, x, y, 1, -v * x, -v * y]); b.push(v);
    }
    const n = 8;
    const M = A.map((row, i) => row.concat([b[i]]));
    for (let col = 0; col < n; col++) {
      let pivot = col;
      for (let r = col + 1; r < n; r++) {
        if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
      }
      if (Math.abs(M[pivot][col]) < 1e-10) return null;
      const tmp = M[col]; M[col] = M[pivot]; M[pivot] = tmp;
      const div = M[col][col];
      for (let j = col; j <= n; j++) M[col][j] /= div;
      for (let r = 0; r < n; r++) {
        if (r === col) continue;
        const factor = M[r][col];
        for (let j = col; j <= n; j++) M[r][j] -= factor * M[col][j];
      }
    }
    return [
      [M[0][n], M[1][n], M[2][n]],
      [M[3][n], M[4][n], M[5][n]],
      [M[6][n], M[7][n], 1]
    ];
  }

  function projectPoint(point, H) {
    if (!H) return null;
    const [x, y] = point;
    const w = H[2][0] * x + H[2][1] * y + H[2][2];
    if (Math.abs(w) < 1e-9) return null;
    return [
      (H[0][0] * x + H[0][1] * y + H[0][2]) / w,
      (H[1][0] * x + H[1][1] * y + H[1][2]) / w
    ];
  }

  function drawHeatmapCanvas(canvas, points, options) {
    if (!canvas) return;
    const opts = Object.assign({ intensity: 1, showLabels: true, zoneFilter: "all", overlayColor: "thermal" }, options);
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Outer apron (pickleball green-slate dark)
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b1a2e");
    bg.addColorStop(1, "#0f2d24");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const mx = w * 0.08, my = h * 0.1;
    const cw = w - mx * 2, ch = h - my * 2;

    // Court blue play surface
    const courtGrad = ctx.createLinearGradient(mx, my, mx + cw, my + ch);
    courtGrad.addColorStop(0, "#1d4ed8");
    courtGrad.addColorStop(1, "#1e3a8a");
    ctx.fillStyle = courtGrad;
    ctx.fillRect(mx, my, cw, ch);

    // Kitchen / NVZ shading (horizontal orientation for dashboard/explorer)
    const netX = mx + cw * 0.5;
    const kitchenHalf = cw * (7 / 44);
    ctx.fillStyle = "rgba(0, 220, 255, 0.12)";
    ctx.fillRect(netX - kitchenHalf, my, kitchenHalf * 2, ch);

    // Heat blobs filtered by zone
    (points || []).forEach(p => {
      const [nx, ny, weight = 0.7] = p;
      const px = mx + nx * cw;
      const py = my + ny * ch;
      if (opts.zoneFilter === "kitchen" && Math.abs(nx - 0.5) > 0.16) return;
      if (opts.zoneFilter === "baseline" && Math.abs(nx - 0.5) < 0.32) return;
      if (opts.zoneFilter === "mid" && (Math.abs(nx - 0.5) < 0.16 || Math.abs(nx - 0.5) > 0.34)) return;

      const rad = Math.min(w, h) * (0.14 + weight * 0.12) * Math.min(1.5, Math.max(0.5, opts.intensity));
      const g = ctx.createRadialGradient(px, py, 2, px, py, rad);
      const alpha = Math.min(0.85, weight * 0.65 * opts.intensity);
      if (opts.overlayColor === "cyan") {
        g.addColorStop(0, `rgba(216,232,91,${alpha})`);
        g.addColorStop(0.45, `rgba(0,220,255,${alpha * 0.65})`);
        g.addColorStop(1, "rgba(0,220,255,0)");
      } else {
        g.addColorStop(0, `rgba(244,63,94,${alpha})`);
        g.addColorStop(0.35, `rgba(250,204,21,${alpha * 0.72})`);
        g.addColorStop(0.68, `rgba(34,197,94,${alpha * 0.42})`);
        g.addColorStop(1, "rgba(59,130,246,0)");
      }
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    });

    // Crisp court lines on top
    ctx.strokeStyle = "rgba(255,255,255,0.82)";
    ctx.lineWidth = Math.max(1.5, w * 0.003);
    ctx.strokeRect(mx, my, cw, ch);

    // Kitchen lines
    ctx.beginPath();
    ctx.moveTo(netX - kitchenHalf, my); ctx.lineTo(netX - kitchenHalf, my + ch);
    ctx.moveTo(netX + kitchenHalf, my); ctx.lineTo(netX + kitchenHalf, my + ch);
    // Center service lines
    ctx.moveTo(mx, my + ch * 0.5); ctx.lineTo(netX - kitchenHalf, my + ch * 0.5);
    ctx.moveTo(netX + kitchenHalf, my + ch * 0.5); ctx.lineTo(mx + cw, my + ch * 0.5);
    ctx.stroke();

    // Net line (lime neon)
    ctx.strokeStyle = "#d8e85b";
    ctx.lineWidth = Math.max(2.5, w * 0.005);
    ctx.beginPath();
    ctx.moveTo(netX, my - 4);
    ctx.lineTo(netX, my + ch + 4);
    ctx.stroke();

    if (opts.showLabels) {
      ctx.fillStyle = "rgba(255,255,255,0.72)";
      ctx.font = `600 ${Math.max(10, Math.round(w * 0.017))}px "Space Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText("NVZ / KITCHEN", netX, my - 10);
      ctx.fillText("P1 SIDE", mx + cw * 0.2, my + ch + 18);
      ctx.fillText("P2 SIDE", mx + cw * 0.8, my + ch + 18);
    }
  }

  window.AceData = {
    DEFAULT_MATCHES,
    COURT_POINTS_KEY,
    loadMatches,
    saveMatches,
    getMatchById,
    getActiveMatch,
    setActiveMatch,
    addAnalyzedMatch,
    deleteMatch,
    resetAllData,
    getSettings,
    saveSettings,
    getCompletedDrills,
    toggleCompletedDrill,
    formatSpeed,
    formatDist,
    computeHomography,
    projectPoint,
    drawHeatmapCanvas
  };
})();
