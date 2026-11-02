/* ============================================================
   VERDANT SIGNAL — THEME CONTROLLER
   ============================================================ */
const THEME_COLORS = {
  light: "#F6F8F5",
  dark: "#0E1111"
};

function updateMetaThemeColor(theme) {
  const color = THEME_COLORS[theme] || THEME_COLORS.light;
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", color);
}

function getTheme() {
  return document.documentElement.dataset.theme === "dark" ||
    document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";
}

function setTheme(theme) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = nextTheme;
  document.documentElement.setAttribute("data-theme", nextTheme);
  updateMetaThemeColor(nextTheme);

  try {
    localStorage.setItem("theme", nextTheme);
  } catch (err) {
    /* storage may be restricted */
  }

  updateThemeButtons(nextTheme);

  window.dispatchEvent(
    new CustomEvent("themechange", { detail: { theme: nextTheme } })
  );
}

function toggleTheme() {
  const current = getTheme();
  const next = current === "dark" ? "light" : "dark";
  setTheme(next);
  return next;
}

function updateThemeButtons(currentTheme) {
  const theme = currentTheme || getTheme();
  const isDark = theme === "dark";
  const btns = document.querySelectorAll(".theme-btn");

  btns.forEach((btn) => {
    btn.innerHTML = isDark
      ? `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
      : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    btn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  });
}

function initTheme() {
  let saved = null;
  try {
    saved = localStorage.getItem("theme");
  } catch (err) {}

  if (saved === "dark" || saved === "light") {
    setTheme(saved);
  } else {
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }

  const btns = document.querySelectorAll(".theme-btn");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => toggleTheme());
  });

  if (window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
      let currentSaved = null;
      try {
        currentSaved = localStorage.getItem("theme");
      } catch (err) {}
      if (!currentSaved) {
        setTheme(e.matches ? "dark" : "light");
      }
    });
  }
}

/* ============================================================
   MOBILE NAV
   ============================================================ */
function initMobileNav() {
  const hamburger = document.getElementById("hamburger");
  const dropdown = document.getElementById("mobile-dropdown");
  const mobileHomeLink = document.querySelector(".mobile-home-link");
  if (!hamburger || !dropdown) return;

  function closeMenu() {
    hamburger.classList.remove("open");
    dropdown.classList.remove("open");
  }

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    dropdown.classList.toggle("open");
  });

  dropdown.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  mobileHomeLink?.addEventListener("click", () => {
    closeMenu();
  });

  document.addEventListener("click", (e) => {
    const clickedInsideMenu = dropdown.contains(e.target);
    const clickedHamburger = hamburger.contains(e.target);
    if (!clickedInsideMenu && !clickedHamburger) {
      closeMenu();
    }
  });
}

/* ============================================================
   ACTIVE NAV HIGHLIGHT
   ============================================================ */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(
    ".sidebar-nav a, .mobile-dropdown a",
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove("active"));
          const active = document.querySelectorAll(
            `a[href="#${entry.target.id}"]`,
          );
          active.forEach((a) => a.classList.add("active"));
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ============================================================
   TYPING EFFECT (Polished with Zero-Void Initial Load)
   ============================================================ */
function initTyping() {
  const el = document.getElementById("typed-text");
  if (!el) return;

  const roles = [
    "Full Stack Developer",
    "Java & Spring Boot Engineer",
    "MERN Stack Specialist",
    "Cloud & REST API Builder"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = false;

  // The initial text "Full Stack Developer" is already in the DOM.
  // Pause for 2.2 seconds before starting the deletion/cycling loop.
  function start() {
    setTimeout(tick, 2200);
  }

  function tick() {
    const current = roles[roleIdx];
    if (!deleting) {
      el.textContent = current.slice(0, charIdx + 1);
      charIdx++;
      if (charIdx === current.length) {
        setTimeout(tick, 2000);
        deleting = true;
        return;
      }
      setTimeout(tick, 75);
    } else {
      el.textContent = current.slice(0, charIdx - 1);
      charIdx--;
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 350);
        return;
      }
      setTimeout(tick, 45);
    }
  }

  start();
}

/* ============================================================
   CLEAN & CRISP STAGGERED SCROLL REVEAL CONTROLLER
   - High-fidelity intersection observer with grouped stagger
   - Staggered entrances for project cards, skill cards, and section elements
   - Respects prefers-reduced-motion
   ============================================================ */
function initScrollReveal() {
  const isReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length === 0) return;

  if (isReducedMotion) {
    revealElements.forEach((el) => el.classList.add("visible"));
    return;
  }

  // Observe elements with threshold tuned for smooth entry
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;

          // Check if element is part of a sibling card group for staggered cascading
          const parent = el.parentElement;
          if (parent && (parent.classList.contains("skills-grid") || parent.classList.contains("projects-grid") || parent.classList.contains("education-cards") || parent.classList.contains("stats-grid"))) {
            const siblings = Array.from(parent.querySelectorAll(".reveal"));
            const index = siblings.indexOf(el);
            const staggerDelay = Math.min(index * 90, 450); // Cap max delay to 450ms for snappy responsiveness
            setTimeout(() => {
              el.classList.add("visible");
            }, staggerDelay);
          } else {
            el.classList.add("visible");
          }

          observer.unobserve(el);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* ============================================================
   SKILLS PROGRESS BARS
   ============================================================ */
function initSkills() {
  const bars = document.querySelectorAll(".skill-bar-fill[data-pct]");
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const pct = entry.target.getAttribute("data-pct");
          entry.target.style.width = pct + "%";
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  bars.forEach((bar) => obs.observe(bar));
}

/* ============================================================
   TABS (Experience section)
   ============================================================ */
function initTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.getAttribute("data-tab");
      document
        .querySelectorAll(".tab-content")
        .forEach((c) => c.classList.remove("active"));
      document.getElementById(target)?.classList.add("active");
    });
  });
}

/* ============================================================
   PDF MODAL
   ============================================================ */
function initModal() {
  const overlay = document.getElementById("pdf-modal");
  const title = document.getElementById("modal-title");
  const certName = document.getElementById("modal-cert-name");
  const placeholder = document.getElementById("modal-placeholder");
  const pdfFrame = document.getElementById("modal-pdf");
  const imageWrap = document.getElementById("modal-image-wrap");
  const previewImage = document.getElementById("modal-image");
  const closeBtn = document.getElementById("modal-close");

  const pdfEmbedParams =
    "toolbar=0&navpanes=0&statusbar=0&messages=0&view=FitB&zoom=page-fit";

  let modalOpenState = false;
  let skipNextPopstate = false;
  let imageScale = 1;
  let pinchStartDistance = 0;
  let pinchStartScale = 1;

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function setImageScale(nextScale) {
    imageScale = clamp(nextScale, 1, 4);
    if (previewImage) {
      previewImage.style.transform = `scale(${imageScale})`;
    }
  }

  function resetImageZoom() {
    imageScale = 1;
    pinchStartDistance = 0;
    pinchStartScale = 1;
    if (previewImage) {
      previewImage.style.transform = "scale(1)";
    }
  }

  function getTouchDistance(touchA, touchB) {
    const dx = touchA.clientX - touchB.clientX;
    const dy = touchA.clientY - touchB.clientY;
    return Math.hypot(dx, dy);
  }

  function isPdfUrl(url) {
    return /\.pdf(?:$|[?#])/i.test(url);
  }

  function isImageUrl(url) {
    return /\.(png|jpe?g|gif|webp|bmp|svg)(?:$|[?#])/i.test(url);
  }

  function getPreviewUrl(rawUrl) {
    const cleanUrl = (rawUrl || "").trim();
    if (!cleanUrl) return "";

    // Hide built-in browser PDF controls when loading PDF files in the modal.
    if (!isPdfUrl(cleanUrl)) return cleanUrl;

    const [base, hashPart] = cleanUrl.split("#");
    const nextHash = hashPart
      ? `${hashPart}&${pdfEmbedParams}`
      : pdfEmbedParams;

    return `${base}#${nextHash}`;
  }

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalTitle = btn.getAttribute("data-modal") || "Document";
      const pdfUrl = btn.getAttribute("data-pdf");
      const cleanUrl = (pdfUrl || "").trim();

      title.textContent = modalTitle;
      if (certName) certName.textContent = modalTitle;
      resetImageZoom();

      if (cleanUrl && isPdfUrl(cleanUrl) && pdfFrame) {
        pdfFrame.src = getPreviewUrl(cleanUrl);
        pdfFrame.classList.add("open");
        imageWrap?.classList.remove("open");
        if (previewImage) previewImage.src = "";
        placeholder?.classList.remove("open");
      } else if (cleanUrl && isImageUrl(cleanUrl) && previewImage) {
        previewImage.src = cleanUrl;
        imageWrap?.classList.add("open");
        pdfFrame?.classList.remove("open");
        if (pdfFrame) pdfFrame.src = "";
        placeholder?.classList.remove("open");
      } else {
        pdfFrame?.classList.remove("open");
        if (pdfFrame) pdfFrame.src = "";
        imageWrap?.classList.remove("open");
        if (previewImage) previewImage.src = "";
        placeholder?.classList.add("open");
      }

      overlay.classList.add("open");
      document.body.style.overflow = "hidden";
      modalOpenState = true;

      // Push state for back button support
      window.history.pushState({ modal: true }, "");
    });
  });

  function close(fromPopstate = false) {
    overlay.classList.remove("open");
    if (pdfFrame) pdfFrame.src = "";
    imageWrap?.classList.remove("open");
    if (previewImage) previewImage.src = "";
    resetImageZoom();
    document.body.style.overflow = "";
    modalOpenState = false;

    // If user closes manually, consume the modal history entry.
    if (!fromPopstate && window.history.state?.modal) {
      skipNextPopstate = true;
      window.history.back();
    }
  }

  window.addEventListener("popstate", () => {
    if (skipNextPopstate) {
      skipNextPopstate = false;
      return;
    }

    if (modalOpenState) {
      close(true);
    }
  });

  imageWrap?.addEventListener(
    "wheel",
    (e) => {
      if (!imageWrap.classList.contains("open")) return;
      e.preventDefault();
      const step = e.deltaY < 0 ? 0.15 : -0.15;
      setImageScale(imageScale + step);
    },
    { passive: false },
  );

  imageWrap?.addEventListener(
    "touchstart",
    (e) => {
      if (!imageWrap.classList.contains("open")) return;
      if (e.touches.length === 2) {
        pinchStartDistance = getTouchDistance(e.touches[0], e.touches[1]);
        pinchStartScale = imageScale;
      }
    },
    { passive: false },
  );

  imageWrap?.addEventListener(
    "touchmove",
    (e) => {
      if (!imageWrap.classList.contains("open")) return;
      if (e.touches.length === 2 && pinchStartDistance > 0) {
        e.preventDefault();
        const currentDistance = getTouchDistance(e.touches[0], e.touches[1]);
        const ratio = currentDistance / pinchStartDistance;
        setImageScale(pinchStartScale * ratio);
      }
    },
    { passive: false },
  );

  imageWrap?.addEventListener("touchend", (e) => {
    if (e.touches.length < 2) {
      pinchStartDistance = 0;
      pinchStartScale = imageScale;
    }
  });

  closeBtn?.addEventListener("click", close);
  overlay?.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

/* ============================================================
   SMOOTH SCROLL for anchor links
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        const offset = window.innerWidth < 1024 ? 64 : 0;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
}

/* ============================================================
   HERO 3D FLOWING LIGHT RIBBONS ENGINE (Dual Theme & Scroll Reaction)
   - Procedural 3D parametric spline trajectory with depth projection
   - Both Dark (Obsidian & Forest) and Light (Verdant Signal botanical) themes
   - Natural viewport bleed: ribbon domains extend beyond visible boundaries
   - Dynamic scroll parting: ribbons gracefully separate outward to frame content
   - Multi-strand light bundles with organic speed differentials and 3D twist
   - 60fps render loop with battery-saving visibility throttling
   - Full reduced-motion accessibility support
   ============================================================ */
function initAmbientBackground() {
  const canvas = document.getElementById("ambient-canvas");
  const ambientWrap = document.querySelector(".ambient-gradient");
  if (!canvas || !ambientWrap) return;

  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;

  const isReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Viewport metrics & internal resolution scale
  let width = 0;
  let height = 0;
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.max(1, Math.floor(width * DPR));
    canvas.height = Math.max(1, Math.floor(height * DPR));
  }

  // Smooth scroll & mouse parallax tracking
  let currentScrollP = 0;
  let targetScrollP = 0;
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;

  function calculateTargetScroll() {
    const docHeight =
      Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      ) - window.innerHeight;
    targetScrollP =
      docHeight > 0
        ? Math.min(Math.max(window.scrollY / docHeight, 0), 1)
        : 0;
  }

  function getActiveTheme() {
    return document.documentElement.dataset.theme === "light" ||
      document.documentElement.getAttribute("data-theme") === "light"
      ? "light"
      : "dark";
  }

  /*
    Ribbon Palette Configurations:
    - Dark: Obsidian & Forest (emerald, conifer pine, luminous mint & warm gold)
    - Light: Verdant Signal (deep botanical conifer, rich sage, soft mint & champagne gold)
  */
  const THEME_PALETTES = {
    dark: {
      bgFill: "#0E1111",
      bundles: [
        {
          strands: 34,
          baseColor: { r: 66, g: 148, b: 106 }, // Forest green (#42946A)
          highlightColor: { r: 167, g: 243, b: 208 }, // Luminous mint (#A7F3D0)
          goldColor: { r: 230, g: 185, b: 115 }, // Warm champagne gold
          baseAlpha: 0.85,
          speed: 0.00075,
          twistSpeed: 0.0013,
          spread: 95,
          phaseOffset: 0,
          scrollPartDirection: 1 // Moves right & outward
        },
        {
          strands: 26,
          baseColor: { r: 42, g: 118, b: 82 }, // Deep emerald
          highlightColor: { r: 110, g: 231, b: 183 },
          goldColor: { r: 207, g: 163, b: 99 },
          baseAlpha: 0.72,
          speed: 0.00055,
          twistSpeed: 0.00095,
          spread: 115,
          phaseOffset: 1.8,
          scrollPartDirection: -1 // Moves left & outward
        },
        {
          strands: 18,
          baseColor: { r: 52, g: 130, b: 90 },
          highlightColor: { r: 207, g: 163, b: 99 },
          goldColor: { r: 220, g: 175, b: 105 },
          baseAlpha: 0.58,
          speed: 0.00042,
          twistSpeed: 0.0007,
          spread: 140,
          phaseOffset: 3.5,
          scrollPartDirection: 1.2
        }
      ]
    },
    light: {
      bgFill: "#F6F8F5",
      bundles: [
        {
          strands: 34,
          baseColor: { r: 28, g: 100, b: 68 }, // Deep botanical conifer
          highlightColor: { r: 45, g: 135, b: 92 }, // Crisp sage-emerald
          goldColor: { r: 180, g: 130, b: 50 }, // Rich warm amber
          baseAlpha: 0.55,
          speed: 0.00075,
          twistSpeed: 0.0013,
          spread: 95,
          phaseOffset: 0,
          scrollPartDirection: 1
        },
        {
          strands: 26,
          baseColor: { r: 35, g: 110, b: 76 },
          highlightColor: { r: 55, g: 145, b: 102 },
          goldColor: { r: 165, g: 120, b: 45 },
          baseAlpha: 0.45,
          speed: 0.00055,
          twistSpeed: 0.00095,
          spread: 115,
          phaseOffset: 1.8,
          scrollPartDirection: -1
        },
        {
          strands: 18,
          baseColor: { r: 50, g: 125, b: 88 },
          highlightColor: { r: 180, g: 130, b: 50 },
          goldColor: { r: 170, g: 125, b: 48 },
          baseAlpha: 0.38,
          speed: 0.00042,
          twistSpeed: 0.0007,
          spread: 140,
          phaseOffset: 3.5,
          scrollPartDirection: 1.2
        }
      ]
    }
  };

  /*
    Parametric 3D trajectories:
    - Expanded domain (t from -0.2 to 1.2) ensures ribbons start far outside viewport boundaries.
    - Scroll Parting Logic:
      As user scrolls, scrollP introduces lateral separation (outward shift) and curvature relaxation,
      clearing the central column for content reading while preserving subtle luminous flanking streams.
  */
  function getRibbonPoint(bundleIndex, t, time, scrollP, mX, mY) {
    const p = t;

    // Outward parting modulation: separates strands toward edges as scroll progresses
    const partShift = scrollP * 0.75;
    const scrollSpread = 1 + scrollP * 0.45;

    if (bundleIndex === 0) {
      // Primary Foreground Arch: swoops across right quadrant, parts rightward
      const outwardX = partShift * 1.1;
      const x3d = ((p - 0.48) * 2.8 + outwardX) * scrollSpread + Math.sin(time * 0.45 + p * 3.2) * 0.22 + mX * 0.16;
      const y3d = Math.sin(p * Math.PI * 1.15 + 0.25) * 0.95 - 0.10 + Math.cos(time * 0.35 + p * 2.6) * 0.15 - scrollP * 0.55 + mY * 0.14;
      const z3d = 1.0 + Math.sin(p * Math.PI + time * 0.55) * 0.45 + scrollP * 0.25;
      return { x: x3d, y: y3d, z: z3d };
    } else if (bundleIndex === 1) {
      // Mid-Depth Conifer Ribbon: parts leftward to frame content
      const outwardX = -partShift * 1.15;
      const x3d = ((p - 0.45) * 3.0 + outwardX) * scrollSpread - Math.cos(time * 0.38 + p * 2.9) * 0.18 + mX * 0.12;
      const y3d = Math.sin(p * Math.PI * 1.25 + 0.10) * 1.05 - 0.05 + Math.sin(time * 0.28 + p * 2.3) * 0.12 - scrollP * 0.65 + mY * 0.10;
      const z3d = 0.80 + Math.cos(p * Math.PI * 1.2 + time * 0.45) * 0.38 + scrollP * 0.20;
      return { x: x3d, y: y3d, z: z3d };
    } else {
      // Deep Ambient Wave passing behind profile portrait
      const outwardX = partShift * 0.65;
      const x3d = ((p - 0.52) * 3.2 + outwardX) * scrollSpread + Math.sin(time * 0.30 + p * 2.1) * 0.24 + mX * 0.08;
      const y3d = Math.sin(p * Math.PI + 0.45) * 1.15 - 0.16 + Math.cos(time * 0.22 + p * 1.9) * 0.16 - scrollP * 0.75 + mY * 0.06;
      const z3d = 0.58 + Math.sin(p * Math.PI * 0.9 + time * 0.35) * 0.28;
      return { x: x3d, y: y3d, z: z3d };
    }
  }

  function renderScene(time = 0, scrollP = 0, mX = 0, mY = 0) {
    const cw = canvas.width;
    const ch = canvas.height;
    const centerX = cw * 0.5;
    const centerY = ch * 0.5;
    const scale = Math.min(cw, ch) * 0.78;

    const theme = getActiveTheme();
    const palette = THEME_PALETTES[theme];

    // Background canvas canvas foundation
    ctx.fillStyle = palette.bgFill;
    ctx.fillRect(0, 0, cw, ch);

    // Continuous graceful scroll decay: ribbons maintain a persistent subtle ambient luster (floor of 0.28)
    const ribbonVisibility = Math.max(0.28, 1 - scrollP * 0.85);

    // Composite mode: 'screen' in dark mode for luminous glow; 'source-over' with multiply/blend in light mode
    ctx.globalCompositeOperation = theme === "dark" ? "screen" : "source-over";

    // High spline sampling resolution with extended range [-0.2 to 1.2] to guarantee no visible line start/ends
    const numSamples = 72;
    const tStart = -0.25;
    const tEnd = 1.25;
    const tSpan = tEnd - tStart;

    for (let b = 0; b < palette.bundles.length; b++) {
      const bundle = palette.bundles[b];
      const bundleAlpha = bundle.baseAlpha * ribbonVisibility;
      const strands = bundle.strands;
      const spread = bundle.spread * (cw / 1440);

      for (let s = 0; s < strands; s++) {
        // Normalized strand offset [-0.5 to 0.5]
        const strandRatio = s / (strands - 1);
        const strandOffset = (strandRatio - 0.5) * spread;

        // Color & optical sheen calculation
        const isHighlight = s % 4 === 0;
        const isGold = s % 6 === 0;
        const color = isGold
          ? bundle.goldColor
          : (isHighlight ? bundle.highlightColor : bundle.baseColor);

        // Strand alpha based on theme and highlight tier
        const alphaMultiplier = theme === "dark"
          ? (isHighlight ? 0.95 : (isGold ? 0.85 : 0.62))
          : (isHighlight ? 0.70 : (isGold ? 0.62 : 0.42));
        const strandAlpha = alphaMultiplier * bundleAlpha;
        const lineWidth = (isHighlight ? 2.8 : (isGold ? 2.0 : 1.4)) * DPR;

        ctx.beginPath();
        let isFirstPoint = true;

        for (let i = 0; i <= numSamples; i++) {
          const t = tStart + (i / numSamples) * tSpan;
          const curvePt = getRibbonPoint(b, t, time * bundle.speed, scrollP, mX, mY);

          // 3D twist along the ribbon spine
          const twistAngle = time * bundle.twistSpeed + t * Math.PI * 4 + bundle.phaseOffset;
          const twistOffsetX = Math.cos(twistAngle) * strandOffset;
          const twistOffsetY = Math.sin(twistAngle) * strandOffset;

          // 3D Perspective Projection (Camera perspective factor 1 / z3d)
          const z = Math.max(0.2, curvePt.z);
          const persp = 1 / z;

          // Projected 2D screen coordinates
          const screenX = centerX + (curvePt.x * scale + twistOffsetX) * persp;
          const screenY = centerY + (curvePt.y * scale + twistOffsetY) * persp;

          if (isFirstPoint) {
            ctx.moveTo(screenX, screenY);
            isFirstPoint = false;
          } else {
            ctx.lineTo(screenX, screenY);
          }
        }

        ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${strandAlpha.toFixed(3)})`;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    }

    // Gentle bottom gradient veil to seamlessly transition canvas to subsequent page sections
    const vignetteGrad = ctx.createLinearGradient(0, ch * 0.70, 0, ch);
    const vignetteColor = theme === "dark" ? "14, 17, 17" : "246, 248, 245";
    vignetteGrad.addColorStop(0, `rgba(${vignetteColor}, 0)`);
    vignetteGrad.addColorStop(1, `rgba(${vignetteColor}, 0.92)`);

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = vignetteGrad;
    ctx.fillRect(0, ch * 0.70, cw, ch * 0.30);
  }

  // Animation Loop State
  let animationFrameId = null;
  let isRunning = false;
  let startTime = performance.now();

  function loop(now) {
    if (!isRunning) return;

    // Smooth scroll lerping (0.07 factor for buttery responsiveness)
    const diffScroll = targetScrollP - currentScrollP;
    currentScrollP += diffScroll * 0.07;

    // Smooth mouse parallax lerping (0.05 factor)
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;

    // Elapsed animation time
    const elapsed = now - startTime;

    renderScene(elapsed, currentScrollP, mouseX, mouseY);

    animationFrameId = requestAnimationFrame(loop);
  }

  function start() {
    if (isRunning) return;

    if (isReducedMotion) {
      renderScene(1200, targetScrollP, 0, 0);
      return;
    }

    isRunning = true;
    startTime = performance.now();
    animationFrameId = requestAnimationFrame(loop);
  }

  function stop() {
    if (!isRunning) return;
    isRunning = false;
    if (animationFrameId) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  }

  function onScroll() {
    calculateTargetScroll();
    if (isReducedMotion) {
      renderScene(1200, targetScrollP, 0, 0);
    }
  }

  function onMouseMove(e) {
    if (isReducedMotion) return;
    targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  }

  function handleThemeChange() {
    // Seamless theme switch without resetting animation timer or halting loop
    resize();
    if (isReducedMotion) {
      renderScene(1200, targetScrollP, 0, 0);
    }
  }

  // Initial sizing & scroll position
  resize();
  calculateTargetScroll();
  currentScrollP = targetScrollP;

  // Run in both themes!
  start();

  // Event Listeners
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("mousemove", onMouseMove, { passive: true });
  window.addEventListener(
    "resize",
    () => {
      resize();
      calculateTargetScroll();
      if (isReducedMotion) renderScene(1200, targetScrollP, 0, 0);
    },
    { passive: true }
  );

  window.addEventListener("themechange", handleThemeChange);

  // Battery saver: pause only when tab is completely hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });
}

/* ============================================================
   PROFILE IMAGE FALLBACK
   ============================================================ */
function initImageFallback() {
  document.querySelectorAll("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", function () {
      const fallback = this.getAttribute("data-fallback");
      const parent = this.parentElement;
      if (fallback && parent) {
        parent.innerHTML = fallback;
      }
    });
  });
}

/* ============================================================
   LOADING SCREEN (Fast, Cross-Device, Slow-Network Resilient)
   ============================================================ */
function initLoader() {
  const loader = document.getElementById("loader");
  const loaderBar = document.getElementById("loader-bar");
  const loaderPct = document.getElementById("loader-pct");
  if (!loader) return;

  function dismissLoader() {
    loader.classList.add("is-done");
    document.body.style.overflow = "";
  }

  // Fast-track on slow networks or reduced-motion preference
  const isReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isSlowNetwork =
    navigator.connection &&
    (navigator.connection.saveData ||
      /2g|slow-2g/.test(navigator.connection.effectiveType));

  if (isReducedMotion || isSlowNetwork) {
    dismissLoader();
    return;
  }

  document.body.style.overflow = "hidden";
  const start = performance.now();
  const duration = 750; // Snappy 750ms intro
  let isDone = false;

  function finish() {
    if (isDone) return;
    isDone = true;
    if (loaderBar) loaderBar.style.transform = "scaleX(1)";
    if (loaderPct) loaderPct.textContent = "100";
    setTimeout(dismissLoader, 200);
  }

  function tick(now) {
    if (isDone) return;
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    const pct = Math.round(eased * 100);

    if (loaderBar) loaderBar.style.transform = `scaleX(${eased})`;
    if (loaderPct) loaderPct.textContent = String(pct).padStart(3, "0");

    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      finish();
    }
  }

  requestAnimationFrame(tick);

  // Safety fallback: if anything hangs on slow devices, unblock within 1.2s max
  setTimeout(finish, 1200);
}

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initTheme();
  initAmbientBackground();
  initMobileNav();
  initActiveNav();
  initTyping();
  initScrollReveal();
  initSkills();
  initTabs();
  initModal();
  initSmoothScroll();
  initImageFallback();
});
document.getElementById("year").textContent = new Date().getFullYear();
