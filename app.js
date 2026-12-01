// dpd.dev v3 — Minimalist Dark-Only Starfield, DR4 Countdown & Figure Lightbox

(() => {
  // 1. Subtle Planck-colored starfield canvas
  const canvas = document.getElementById("starfield");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const spectralColors = ["#9bb8ff", "#cad8ff", "#f8f7ff", "#fff4ea", "#ffd2a1", "#ffcc6f"];
    let w = 0, h = 0, stars = [];
    let mx = 0.5, my = 0.5;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(185, Math.floor((w * h) / 7200));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.35 + 0.35,
        depth: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.012 + 0.004,
        color: spectralColors[Math.floor(Math.random() * spectralColors.length)],
      }));
    }

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", (e) => {
      mx = e.clientX / Math.max(w, 1);
      my = e.clientY / Math.max(h, 1);
    });
    resize();

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.phase += s.speed;
        const alpha = 0.32 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
        const px = s.x + (mx - 0.5) * 18 * s.depth;
        const py = s.y + (my - 0.5) * 14 * s.depth;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  // 2. Subtle Gaia DR4 release countdown in ledger row 6
  const cdEl = document.getElementById("dr4-countdown");
  const dr4Utc = Date.UTC(2026, 11, 2, 11, 0, 0);
  function updateCountdown() {
    if (!cdEl) return;
    const diff = dr4Utc - Date.now();
    if (diff <= 0) {
      cdEl.textContent = "LIVE NOW";
      return;
    }
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    cdEl.textContent = `T-${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // 3. Click-to-zoom figure lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-cap");
  document.querySelectorAll(".fig-wrap").forEach((wrap) => {
    wrap.addEventListener("click", () => {
      const img = wrap.querySelector("img");
      const cap = wrap.querySelector(".fig-cap");
      if (!img || !lb || !lbImg || !lbCap) return;
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = cap ? cap.textContent : "";
      lb.classList.add("open");
    });
  });
  lb?.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb?.classList.remove("open");
  });
})();
