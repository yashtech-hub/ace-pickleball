/* ==========================================================================
   ACE × TrackPB — Shared UI Shell & Luxury Motion Controller
   Injects Nav + Footer, Scroll Progress, Cursor Glow, Hover Sparkles,
   Scroll Reveal, 3D Tilt Cards, Parallax, Letter Reveal, Toasts, Auth Helper
   ========================================================================== */

(function () {
  const PRIMARY_NAV = [
    { href: "index.html", page: "index", label: "Home" },
    { href: "upload.html", page: "upload", label: "Upload" },
    { href: "playback.html", page: "playback", label: "TrackPB Live" },
    { href: "dashboard.html", page: "dashboard", label: "Dashboard" },
    { href: "player.html", page: "player", label: "Players" },
    { href: "insights.html", page: "insights", label: "AI Insights" },
    { href: "history.html", page: "history", label: "History" }
  ];

  const MORE_NAV = [
    { href: "compare.html", page: "compare", icon: "⚖️", label: "Match Comparison" },
    { href: "heatmap.html", page: "heatmap", icon: "🗺️", label: "Court Heatmap" },
    { href: "report.html", page: "report", icon: "📄", label: "PDF Match Report" },
    { href: "about.html", page: "about", icon: "ℹ️", label: "About & 30-Day Plan" },
    { href: "contact.html", page: "contact", icon: "✉️", label: "Contact / Feedback" },
    { href: "profile.html", page: "profile", icon: "👤", label: "Profile & Settings" }
  ];

  function aceCurrentUser() {
    try { return JSON.parse(localStorage.getItem("ace_current_user") || "null"); }
    catch (e) { return null; }
  }
  window.aceCurrentUser = aceCurrentUser;

  function aceToast(message) {
    let wrap = document.querySelector(".ace-toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "ace-toast-wrap";
      document.body.appendChild(wrap);
    }
    const t = document.createElement("div");
    t.className = "ace-toast";
    t.textContent = message;
    wrap.appendChild(t);
    setTimeout(() => {
      t.style.opacity = "0";
      t.style.transform = "translateY(8px)";
      t.style.transition = "all 0.25s ease";
      setTimeout(() => t.remove(), 260);
    }, 2800);
  }
  window.aceToast = aceToast;

  function renderNav() {
    const mount = document.getElementById("ace-nav");
    if (!mount) return;
    const here = document.body.getAttribute("data-page") || "";
    const user = aceCurrentUser();
    const isMoreActive = MORE_NAV.some(i => i.page === here);

    const primaryLinks = PRIMARY_NAV.map(l =>
      `<a href="${l.href}" class="${l.page === here ? "active" : ""}">${l.label}</a>`
    ).join("");

    const moreLinks = MORE_NAV.map(l =>
      `<a href="${l.href}" class="${l.page === here ? "active" : ""}"><span>${l.icon}</span><span>${l.label}</span></a>`
    ).join("");

    const ctaHtml = user
      ? `<a href="profile.html" class="nav-user-pill">● ${user.name.split(" ")[0]}</a>
         <button class="btn btn-ghost btn-sm" id="ace-logout-btn" type="button">Sign out</button>`
      : `<a href="signin.html" class="btn btn-ghost btn-sm hide-sm">Sign in</a>
         <a href="signup.html" class="btn btn-primary btn-sm">Get started</a>`;

    mount.innerHTML = `
      <div class="nav-inner">
        <a href="index.html" class="brand" aria-label="Ace Home">
          <span class="brand-mark">PB</span>
          <span>
            <span class="brand-word">Ace</span>
            <span class="brand-sub">TrackPB Vision</span>
          </span>
        </a>
        <button class="nav-toggle" id="ace-nav-toggle" type="button" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
        <div class="nav-links" id="ace-nav-links">
          ${primaryLinks}
          <div class="nav-drop" id="ace-more-drop">
            <button type="button" class="nav-drop-btn ${isMoreActive ? "active" : ""}" id="ace-more-btn">More ▾</button>
            <div class="nav-drop-menu">${moreLinks}</div>
          </div>
        </div>
        <div class="nav-cta">${ctaHtml}</div>
      </div>
    `;

    document.getElementById("ace-nav-toggle").addEventListener("click", () => {
      document.getElementById("ace-nav-links").classList.toggle("open");
    });

    const moreDrop = document.getElementById("ace-more-drop");
    document.getElementById("ace-more-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      moreDrop.classList.toggle("open");
    });
    document.addEventListener("click", () => moreDrop.classList.remove("open"));

    const logoutBtn = document.getElementById("ace-logout-btn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("ace_current_user");
        aceToast("Signed out of demo session");
        setTimeout(() => { location.href = "index.html"; }, 350);
      });
    }
  }

  function renderFooter() {
    const mount = document.getElementById("ace-footer");
    if (!mount) return;
    mount.innerHTML = `
      <div class="wrap footer-grid">
        <div>
          <div class="footer-brand">Ace</div>
          <p style="margin-top:12px;font-size:0.86rem;line-height:1.7;color:var(--text-muted);max-width:300px;">
            AI-powered pickleball tracking &amp; coaching platform powered by YOLOv8, ByteTrack,
            MediaPipe Pose, and OpenCV court homography (TrackPB Engine).
          </p>
          <div style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap;">
            <span class="tag cyan">YOLOv8</span>
            <span class="tag violet">ByteTrack</span>
            <span class="tag lime">MediaPipe</span>
          </div>
        </div>
        <div>
          <h4>Core Suite</h4>
          <a href="upload.html">Upload Analysis</a>
          <a href="playback.html">TrackPB Live Playback</a>
          <a href="dashboard.html">Analytics Dashboard</a>
          <a href="player.html">Player Performance</a>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="insights.html">AI Coaching Insights</a>
          <a href="compare.html">Match Comparison</a>
          <a href="heatmap.html">Court Heatmap Explorer</a>
          <a href="history.html">Analysis History</a>
        </div>
        <div>
          <h4>Project</h4>
          <a href="report.html">PDF Match Report</a>
          <a href="about.html">About &amp; 30-Day Plan</a>
          <a href="contact.html">Contact / Feedback</a>
          <a href="profile.html">Profile &amp; Settings</a>
        </div>
      </div>
      <div class="wrap footer-bottom">
        <span>© 2026 Ace × TrackPB Pickleball Intelligence · Frontend Demo Build</span>
        <span>FastAPI / Flask hooks ready: /upload · /analyze · /results/&lt;id&gt;</span>
      </div>
    `;
  }

  function renderDemoBanner() {
    const guarded = ["dashboard", "player", "upload", "playback", "insights", "report", "compare", "heatmap", "history", "profile"];
    const page = document.body.getAttribute("data-page");
    if (guarded.includes(page) && !aceCurrentUser()) {
      const banner = document.createElement("div");
      banner.className = "demo-banner";
      banner.innerHTML = `Exploring TrackPB demo mode — simulated analytics &amp; local browser storage. <a href="signin.html?next=${encodeURIComponent(page + ".html")}">Sign in</a> for a personalized profile.`;
      document.body.insertBefore(banner, document.body.firstChild);
    }
  }

  function initAmbientFX() {
    // Scroll Progress Bar (#18)
    const bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);

    // Subtle Moving Film Grain (#11)
    const grain = document.createElement("div");
    grain.className = "grain-overlay";
    grain.setAttribute("aria-hidden", "true");
    document.body.appendChild(grain);

    const settings = window.AceData ? window.AceData.getSettings() : { showCursorGlow: true, showSparkles: true };
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion && settings.showCursorGlow && window.matchMedia("(pointer: fine)").matches) {
      // Soft Cursor Glow (#4)
      const glow = document.createElement("div");
      glow.className = "cursor-glow";
      glow.setAttribute("aria-hidden", "true");
      document.body.appendChild(glow);

      let gx = window.innerWidth / 2, gy = window.innerHeight / 2;
      let tx = gx, ty = gy;
      let lastSparkle = 0;

      document.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        document.body.classList.add("cursor-active");

        // Mouse Hover Sparkles (#15)
        if (settings.showSparkles) {
          const now = performance.now();
          if (now - lastSparkle > 65) {
            lastSparkle = now;
            const sp = document.createElement("span");
            sp.className = "sparkle-particle";
            const angle = Math.random() * Math.PI * 2;
            const dist = 16 + Math.random() * 26;
            sp.style.left = e.clientX + "px";
            sp.style.top = e.clientY + "px";
            sp.style.setProperty("--dx", Math.cos(angle) * dist + "px");
            sp.style.setProperty("--dy", Math.sin(angle) * dist + "px");
            const size = 3 + Math.random() * 4;
            sp.style.width = size + "px";
            sp.style.height = size + "px";
            sp.style.background = Math.random() > 0.45 ? "#00dcff" : "#d8e85b";
            document.body.appendChild(sp);
            setTimeout(() => sp.remove(), 860);
          }
        }
      });

      function tickGlow() {
        gx += (tx - gx) * 0.12;
        gy += (ty - gy) * 0.12;
        glow.style.transform = `translate3d(${gx}px, ${gy}px, 0) translate(-50%, -50%)`;
        requestAnimationFrame(tickGlow);
      }
      requestAnimationFrame(tickGlow);
    }

    // Scroll Progress + Parallax (#13) + Scroll Zoom (#14)
    const parallaxEls = document.querySelectorAll("[data-parallax]");
    const zoomEls = document.querySelectorAll(".scroll-zoom");

    function onScroll() {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + "%";

      if (!reduceMotion) {
        parallaxEls.forEach(el => {
          const speed = parseFloat(el.getAttribute("data-parallax") || "0.2");
          const rect = el.getBoundingClientRect();
          const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
        zoomEls.forEach(el => {
          const rect = el.getBoundingClientRect();
          const prog = 1 - Math.min(1, Math.max(0, rect.top / (window.innerHeight * 0.9)));
          const scale = 0.95 + prog * 0.05;
          el.style.transform = `scale(${scale.toFixed(4)})`;
        });
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal, .reveal-scale");
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach(el => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach(el => io.observe(el));
  }

  function initTiltCards() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    document.querySelectorAll(".tilt-card").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-4px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  function initSplitText() {
    document.querySelectorAll("[data-split-text]").forEach(el => {
      const text = el.textContent.trim();
      el.setAttribute("aria-label", text);
      el.innerHTML = "";
      [...text].forEach((ch, idx) => {
        const span = document.createElement("span");
        span.className = "char-anim";
        span.style.animationDelay = (idx * 0.045) + "s";
        span.textContent = ch === " " ? "\u00a0" : ch;
        el.appendChild(span);
      });
    });
  }

  function initCountUp() {
    const els = document.querySelectorAll("[data-count-to]");
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute("data-count-to"));
        const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const start = performance.now();
        const duration = 1100;
        function step(now) {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    }, { threshold: 0.3 });
    els.forEach(el => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderNav();
    renderFooter();
    renderDemoBanner();
    initSplitText();
    initScrollReveal();
    initTiltCards();
    initCountUp();
    initAmbientFX();
  });
})();
