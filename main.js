(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Intro
  requestAnimationFrame(() => setTimeout(() => document.body.classList.add("loaded"), 80));

  // Local time in Tunis
  const clock = document.getElementById("clock");
  const tick = () => {
    clock.textContent = new Date().toLocaleTimeString("en-GB", { timeZone: "Africa/Tunis", hour: "2-digit", minute: "2-digit" });
  };
  tick(); setInterval(tick, 20000);

  // Top bar: background after scrolling, hides when scrolling down
  const bar = document.querySelector(".topbar");
  let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    bar.classList.toggle("scrolled", y > 20);
    bar.classList.toggle("hide", y > 400 && y > lastY);
    lastY = y;
  }, { passive: true });

  // Counters
  const fmt = (n, el) => {
    const fr = i18n.lang === "fr";
    const dec = +(el.dataset.dec || 0);
    let s = dec ? n.toFixed(dec) : Math.round(n).toString();
    if (el.dataset.sep) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, fr ? "\u00a0" : ",");
    if (fr) s = s.replace(".", ",");
    return s + (fr && el.dataset.suffix ? "\u00a0" : "") + (el.dataset.suffix || "");
  };
  const count = (el) => {
    const end = parseFloat(el.dataset.count);
    el.dataset.counted = "1";
    if (reduced) { el.textContent = fmt(end, el); return; }
    const dur = 1600, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = fmt(end * (1 - Math.pow(1 - p, 4)), el);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Numbers already shown switch to the other language's format
  document.addEventListener("langchange", () => {
    document.querySelectorAll("[data-counted]").forEach((el) => { el.textContent = fmt(parseFloat(el.dataset.count), el); });
  });

  // Match score
  const score = document.querySelector(".score");
  const runScore = () => {
    if (!score) return;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0 - 300) / 1600));
      score.textContent = (0.87 * (1 - Math.pow(1 - p, 3))).toFixed(2);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in");
      el.querySelectorAll("[data-count]").forEach(count);
      if (el.querySelector(".score")) runScore();
      io.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    // small stagger for siblings that appear together
    const sibs = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = (sibs.indexOf(el) % 5) * 70 + "ms";
    io.observe(el);
  });

  // Timeline line follows scroll
  const tl = document.querySelector(".timeline");
  const tlLine = document.querySelector(".timeline-line span");
  const onTl = () => {
    const r = tl.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.7 - r.top) / r.height));
    tlLine.style.setProperty("--prog", p);
  };
  addEventListener("scroll", onTl, { passive: true }); onTl();

  // Magnetic buttons
  if (!reduced && matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((b) => {
      b.addEventListener("mousemove", (e) => {
        const r = b.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = `translate(${x * 0.18}px, ${y * 0.28}px)`;
      });
      b.addEventListener("mouseleave", () => (b.style.transform = ""));
    });
  }

  // Copy email
  const eb = document.querySelector(".email-btn");
  eb.addEventListener("click", async () => {
    const hint = eb.querySelector(".email-hint");
    try {
      await navigator.clipboard.writeText(eb.dataset.email);
      hint.textContent = i18n.t("copied ✓");
    } catch {
      location.href = "mailto:" + eb.dataset.email;
    }
    setTimeout(() => (hint.textContent = i18n.t("click to copy")), 2200);
  });

  // Scanner demo: scan line passes, each field is boxed and typed into the JSON panel
  const rows = [...document.querySelectorAll(".doc-row")];
  const out = document.getElementById("json-out");
  const scanline = document.querySelector(".scanline");
  const fields = [
    ["name", "BEN SALAH AMINE"],
    ["insured_id", "12884417/52"],
    ["fund", "CNSS"],
    ["valid", "2026-01-01 → 2026-12-31"],
    ["doctor", "DR. TRABELSI"],
  ];
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const render = (done, partial) => {
    let html = "{\n";
    done.forEach(([k, v]) => { html += `  <span class="k">"${k}"</span>: <span class="s">"${esc(v)}"</span>,\n`; });
    if (partial) html += `  <span class="k">"${partial[0]}"</span>: <span class="s">"${esc(partial[1])}</span><span class="caret"></span>\n`;
    else if (done.length === fields.length) html += `  <span class="k">"confidence"</span>: <span class="flag">0.96</span>\n`;
    html += "}";
    out.innerHTML = html;
  };

  async function loop() {
    if (reduced) { render(fields); return; }
    for (;;) {
      rows.forEach((r) => r.classList.remove("hit", "done"));
      render([]);
      await wait(600);
      scanline.classList.remove("run"); void scanline.offsetWidth; scanline.classList.add("run");
      await wait(700);
      const done = [];
      for (let i = 0; i < fields.length; i++) {
        rows[i].classList.add("hit");
        const [k, v] = fields[i];
        for (let c = 1; c <= v.length; c++) { render(done, [k, v.slice(0, c)]); await wait(28 + Math.random() * 40); }
        done.push(fields[i]);
        rows[i].classList.remove("hit"); rows[i].classList.add("done");
        await wait(180);
      }
      render(done);
      await wait(4200);
    }
  }
  // start once the scanner is on screen
  const sc = document.querySelector(".scanner");
  const sio = new IntersectionObserver((es) => { if (es[0].isIntersecting) { sio.disconnect(); setTimeout(loop, 900); } });
  sio.observe(sc);
})();
