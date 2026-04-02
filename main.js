/* ============================================================
   PIXEL ART PORTFOLIO — INTERACTIONS
   ============================================================ */

// ── FORM SUBMIT ──
function handleSubmit(e) {
  e.preventDefault();
  const success = document.getElementById("formSuccess");
  const form = e.target;
  form.style.display = "none";
  success.style.display = "block";
}

// ── INTERSECTION OBSERVER — skill bars animate on scroll ──
(function () {
  const skillFills = document.querySelectorAll(".skill-fill");
  // Store original widths and reset to 0
  skillFills.forEach((el) => {
    el.dataset.targetWidth = el.style.width;
    el.style.width = "0";
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          // Stepped pixel animation
          const target = parseInt(el.dataset.targetWidth);
          let current = 0;
          const step = () => {
            current = Math.min(current + 2, target);
            el.style.width = current + "%";
            if (current < target) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.3 },
  );

  skillFills.forEach((el) => observer.observe(el));
})();

// ── SECTION ENTRANCE ANIMATION ──
(function () {
  const items = document.querySelectorAll(
    ".pixel-box, .timeline-item, .badge, .section-header",
  );

  items.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(16px)";
    el.style.transition = "opacity .4s ease, transform .4s ease";
  });

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(
            () => {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
            },
            60 * (i % 6),
          );
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  items.forEach((el) => obs.observe(el));
})();

// ── NAVBAR ACTIVE LINK HIGHLIGHT ──
(function () {
  const sections = document.querySelectorAll("section[id]");
  const links = document.querySelectorAll(".nav-links a");

  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY;
      sections.forEach((sec) => {
        const top = sec.offsetTop - 80;
        const bottom = top + sec.offsetHeight;
        if (scrollY >= top && scrollY < bottom) {
          links.forEach((a) => (a.style.color = ""));
          const match = document.querySelector(
            `.nav-links a[href="#${sec.id}"]`,
          );
          if (match) match.style.color = "var(--accent)";
        }
      });
    },
    { passive: true },
  );
})();

// ── PIXEL CURSOR SPARKLE ──
(function () {
  document.addEventListener("click", (e) => {
    const sparks = ["✦", "★", "▪", "◆", "+"];
    const el = document.createElement("div");
    el.textContent = sparks[Math.floor(Math.random() * sparks.length)];
    el.style.cssText = `
      position:fixed;
      left:${e.clientX}px;
      top:${e.clientY}px;
      font-family:'Press Start 2P',monospace;
      font-size:10px;
      color:var(--accent);
      pointer-events:none;
      z-index:99999;
      animation:float .6s ease forwards;
      opacity:1;
      transform:translate(-50%,-50%);
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 700);
  });
})();

// ── KONAMI CODE EASTER EGG ──
(function () {
  const code = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];
  let pointer = 0;
  document.addEventListener("keydown", (e) => {
    if (e.key === code[pointer]) {
      pointer++;
      if (pointer === code.length) {
        pointer = 0;
        activateEasterEgg();
      }
    } else {
      pointer = 0;
    }
  });

  function activateEasterEgg() {
    const msg = document.createElement("div");
    msg.innerHTML = "🎉 +999 BONUS XP!<br><small>KONAMI CODE ACTIVATED</small>";
    msg.style.cssText = `
      position:fixed; top:50%; left:50%;
      transform:translate(-50%,-50%);
      background:var(--bg-panel);
      border:4px solid var(--yellow);
      box-shadow: 0 0 40px var(--yellow), 8px 8px 0 var(--border);
      color:var(--yellow);
      font-family:'Press Start 2P',monospace;
      font-size:14px;
      padding:40px 60px;
      z-index:99999;
      text-align:center;
      line-height:2;
      animation:pixelPop .3s ease;
    `;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 3000);
  }
})();

// ── TYPING EFFECT for hero title ──
(function () {
  const el = document.querySelector(".hero-title");
  if (!el) return;
  const text = " SOFTWARE ENGINEER";
  let i = 0;
  el.innerHTML = '<span class="blink">█</span>';

  const type = () => {
    if (i < text.length) {
      el.innerHTML = text.slice(0, i + 1) + '<span class="blink">█</span>';
      i++;
      setTimeout(type, 80);
    }
  };
  setTimeout(type, 800);
})();
