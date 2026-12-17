  // Icon sprite shared by every page (referenced with <use href="#i-…">)
  document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="i-github" viewBox="0 0 16 16"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></symbol>
  <symbol id="i-linkedin" viewBox="0 0 16 16"><path fill="currentColor" d="M0 1.15C0 .52.52 0 1.17 0h13.66C15.48 0 16 .52 16 1.15v13.7c0 .63-.52 1.15-1.17 1.15H1.17C.52 16 0 15.48 0 14.85V1.15zM4.83 13.4V6.17H2.43v7.23h2.4zM3.63 5.18c.84 0 1.36-.56 1.36-1.26-.01-.71-.52-1.26-1.34-1.26-.82 0-1.36.55-1.36 1.26 0 .7.52 1.26 1.33 1.26h.01zM8.6 13.4V9.36c0-.21.02-.43.08-.58.17-.43.57-.88 1.23-.88.87 0 1.21.66 1.21 1.63v3.87h2.4V9.25c0-2.22-1.18-3.25-2.76-3.25-1.27 0-1.84.7-2.16 1.19V6.17H6.2c.03.68 0 7.23 0 7.23h2.4z"/></symbol>
  <symbol id="i-download" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="M8 1.5v9m0 0L4.5 7M8 10.5 11.5 7M2 12v2.5h12V12"/></symbol>
  <symbol id="i-chart" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="M2 14.5h12M4 11.5V8M8 11.5V3.5M12 11.5V6"/></symbol>
  <symbol id="i-doc" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M3.5 1.5h6l3 3v10h-9zM9.5 1.5v3h3M5.5 8.5h5M5.5 11.5h5"/></symbol>
  <symbol id="i-chevron" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" d="m4 6 4 4 4-4"/></symbol>
  <symbol id="i-search" viewBox="0 0 16 16"><circle cx="7" cy="7" r="5" fill="none" stroke="currentColor" stroke-width="1.6"/><path stroke="currentColor" stroke-width="1.6" stroke-linecap="round" d="m11 11 3.5 3.5"/></symbol>
  <symbol id="i-plus" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M8 3v10M3 8h10"/></symbol>
  <symbol id="i-pause" viewBox="0 0 12 12"><path fill="currentColor" d="M2 1h3v10H2zM7 1h3v10H7z"/></symbol>
  <symbol id="i-play" viewBox="0 0 12 12"><path fill="currentColor" d="M2 1l9 5-9 5z"/></symbol>
  <symbol id="i-flow" viewBox="0 0 20 20"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M2 5h5l3 5-3 5H2M10 10h8m-3-3 3 3-3 3"/></symbol>
  <symbol id="i-table" viewBox="0 0 20 20"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M2.5 3.5h15v13h-15zM2.5 8h15M2.5 12.5h15M8 8v8.5"/></symbol>
  <symbol id="i-mail" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M1.5 3.5h13v9h-13zM1.5 4l6.5 5 6.5-5"/></symbol>
  <symbol id="i-arrow" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M2.5 8h11m-4-4 4 4-4 4"/></symbol>
  <symbol id="i-back" viewBox="0 0 16 16"><path fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" d="M13.5 8h-11m4-4-4 4 4 4"/></symbol>
</svg>`);

  // Messages from the contact form are delivered to this address.
  const CONTACT_EMAIL = "nguyenhuy2006nt@gmail.com";

  const TYPES = {
    pipeline: { label: "Pipeline", color: "var(--ingest)" },
    modeling: { label: "Data modeling", color: "var(--model)" },
    analysis: { label: "Analysis", color: "var(--analyze)" },
    bi:       { label: "Dashboard", color: "var(--serve)" }
  };
  const LINKS = {
    code:      { label: "Documentation", icon: "i-github" },
    dashboard: { label: "Dashboard", icon: "i-chart" },
    writeup:   { label: "Write-up", icon: "i-doc" }
  };

  // Preview with more projects: add ?demo (or ?demo=8) to the address. Sample cards are never shown otherwise.
  const DEMO = new URLSearchParams(location.search).get("demo");
  if (DEMO !== null) {
    const kinds = ["pipeline", "modeling", "bi", "analysis"];
    const stacks = [["Python", "Airflow", "PostgreSQL"], ["SQL", "dbt", "BigQuery"], ["Power BI", "SQL"], ["Python", "Pandas"]];
    const extra = Math.max(1, Math.min(40, parseInt(DEMO, 10) || 6) - (window.PROJECTS || []).length);
    window.PROJECTS = (window.PROJECTS || []).concat(Array.from({ length: extra }, (_, i) => ({
      title: `Sample project ${i + 1}`,
      type: kinds[i % 4],
      summary: "Placeholder card that shows how the project strip looks with more projects. Not a real project.",
      stack: stacks[i % 4],
      links: {}
    })));
  }
  const projects = (window.PROJECTS || []).map((p, i) => ({ ...p, id: "p" + i, type: TYPES[p.type] ? p.type : "analysis" }));

  // Home shows a short selection; projects.html holds the full, searchable archive.
  const PAGE = document.body.dataset.page || "home";
  const HOME_LIMIT = 6;           // projects shown on the home page
  const featured = projects.filter((p) => p.featured);
  const homeProjects = (featured.length ? featured : projects).slice(0, HOME_LIMIT);

  const params = new URLSearchParams(location.search);
  const state = { type: TYPES[params.get("type")] ? params.get("type") : "all", q: params.get("q") || "" };
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function renderFilters() {
    if (!$("filters")) return;
    const counts = projects.reduce((m, p) => (m[p.type] = (m[p.type] || 0) + 1, m), {});
    const btn = (key, label, n, color) =>
      `<button class="filter" type="button" data-type="${key}" aria-pressed="${state.type === key}"${color ? ` style="--c:${color}"` : ""}>` +
      `${color ? "<i></i>" : ""}${label} <span class="n">${n}</span></button>`;
    $("filters").innerHTML =
      btn("all", "All", projects.length) +
      Object.entries(TYPES).filter(([k]) => counts[k]).map(([k, t]) => btn(k, t.label, counts[k], t.color)).join("");
  }

  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  function linksHTML(p) {
    return Object.entries(LINKS)
      .filter(([k]) => p.links && p.links[k])
      .map(([k, l], i) => `<a class="${i ? "alt" : ""}" href="${esc(p.links[k])}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#${l.icon}"/></svg>${l.label}</a>`)
      .join("");
  }

  const MARQUEE_MIN = 4;          // from this many projects, the cards scroll past in a loop
  const PX_PER_SECOND = 42;

  function projectHTML(p, i, opts = {}) {
    const t = TYPES[p.type];
    const cover = p.image
      ? `<div class="cover"><img src="${esc(p.image)}" alt="" loading="lazy">`
      : `<div class="cover generated" aria-hidden="true">${esc(p.title)}`;
    return `
      <li class="card"${opts.marquee ? "" : " data-reveal"}${opts.clone ? ' aria-hidden="true" data-clone' : ""} style="--c:${t.color}; --i:${i % 3}">
        <article class="card-inner tilt" data-tilt="10">
          ${cover}
            <span class="badge"><i></i>${t.label}</span>
            <button class="more" type="button" data-open="${p.id}" aria-label="Details: ${esc(p.title)}"><svg aria-hidden="true"><use href="#i-plus"/></svg></button>
          </div>
          <div class="card-body lift">
            <h3><button type="button" data-open="${p.id}">${esc(p.title)}</button></h3>
            <p class="summary">${esc(p.summary)}</p>
            <ul class="pills">${(p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
            <div class="card-actions">${linksHTML(p)}</div>
          </div>
          <span class="glare"></span>
        </article>
      </li>`;
  }

  const placeholderHTML = (i) => `
      <li class="card card-placeholder" data-reveal style="--i:${i % 3}">
        <div class="card-inner">
          <h3>More projects on the way</h3>
          <p>I'm building the next one now. Follow along on GitHub.</p>
          <a class="btn btn-ghost" href="https://github.com/minhhuy2112006" target="_blank" rel="noopener"><svg><use href="#i-github"/></svg>See my GitHub</a>
        </div>
      </li>`;

  let userPaused = false;
  function render() {
    const list = $("list");
    if (!list) return;
    const q = state.q.trim().toLowerCase();
    const archive = PAGE === "archive";
    const shown = archive
      ? projects.filter((p) =>
          (state.type === "all" || p.type === state.type) &&
          (!q || [p.title, p.summary, ...(p.stack || [])].join(" ").toLowerCase().includes(q)))
      : homeProjects;
    const plural = (n) => `${n} project${n === 1 ? "" : "s"}`;
    $("count").textContent = archive ? `${shown.length} of ${plural(projects.length)}`
      : shown.length < projects.length ? `${shown.length} of ${plural(projects.length)}` : plural(projects.length);
    if (archive) {
      const u = new URLSearchParams(location.search);
      state.type === "all" ? u.delete("type") : u.set("type", state.type);
      state.q ? u.set("q", state.q) : u.delete("q");
      history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "") + location.hash);
    }
    const marquee = !archive && shown.length >= MARQUEE_MIN;
    list.classList.toggle("marquee", marquee);
    $("viewport").classList.toggle("on", marquee);
    if ($("motionToggle")) $("motionToggle").hidden = !marquee || reduceMotion;
    const showPlaceholder = state.type === "all" && !q && projects.length < 3;
    if (!shown.length) {
      list.innerHTML = `<li class="empty-state">No projects match “${esc(state.q || TYPES[state.type]?.label || "")}”.<br><button class="btn btn-ghost" type="button" id="reset">Show all projects</button></li>`;
    } else if (marquee) {
      // The set is rendered twice so the strip can loop without a gap.
      list.innerHTML = shown.map((p, i) => projectHTML(p, i, { marquee: true })).join("") +
        (reduceMotion ? "" : shown.map((p, i) => projectHTML(p, i, { marquee: true, clone: true })).join(""));
      list.querySelectorAll("[data-clone] a, [data-clone] button").forEach((el) => el.setAttribute("tabindex", "-1"));
      requestAnimationFrame(() => list.style.setProperty("--dur", `${(list.scrollWidth / 2 / PX_PER_SECOND).toFixed(1)}s`));
    } else {
      list.innerHTML = shown.map((p, i) => projectHTML(p, i)).join("") + (showPlaceholder ? placeholderHTML(shown.length) : "");
    }
    setPaused(userPaused);
    list.querySelectorAll("[data-tilt]").forEach(tilt);
    list.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));
  }

  function setPaused(paused) {
    const btn = $("motionToggle");
    if (!btn) return;
    $("list").classList.toggle("paused", paused);
    btn.setAttribute("aria-pressed", paused);
    btn.innerHTML = paused ? '<svg aria-hidden="true"><use href="#i-play"/></svg>Play' : '<svg aria-hidden="true"><use href="#i-pause"/></svg>Pause';
  }
  $("motionToggle")?.addEventListener("click", () => { userPaused = !userPaused; setPaused(userPaused); });

  // On touch screens, hold the strip still while it is being touched.
  let touchTimer;
  $("list")?.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse") return;
    clearTimeout(touchTimer);
    $("list").classList.add("paused");
  });
  $("list")?.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    touchTimer = setTimeout(() => setPaused(userPaused), 2500);
  });

  function openProject(id) {
    const p = projects.find((x) => x.id === id);
    if (!p) return;
    const t = TYPES[p.type];
    const m = $("modal");
    m.style.setProperty("--c", t.color);
    m.innerHTML = `
      <button class="modal-close" type="button" aria-label="Close">×</button>
      ${p.image ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.title)}">` : ""}
      <div class="modal-body">
        <span class="type"><i></i>${t.label}</span>
        <h3 id="modal-title">${esc(p.title)}</h3>
        <p class="summary">${esc(p.summary)}</p>
        ${p.highlights && p.highlights.length ? `<h4>What I did</h4><ul class="highlights">${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
        <ul class="pills">${(p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
        <div class="card-actions">${linksHTML(p)}</div>
      </div>`;
    m.showModal();
  }
  $("modal").addEventListener("click", (e) => {
    if (e.target === e.currentTarget || e.target.closest(".modal-close")) e.currentTarget.close();
  });

  // 3D tilt that follows the mouse
  function tilt(el) {
    if (reduceMotion || !finePointer || el.dataset.tiltOn) return;
    el.dataset.tiltOn = 1;
    const max = parseFloat(el.dataset.tilt) || 8;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.classList.add("tilting");
      el.style.setProperty("--rx", `${((0.5 - y) * max).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((x - 0.5) * max).toFixed(2)}deg`);
      el.style.setProperty("--gx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${(y * 100).toFixed(1)}%`);
    });
    el.addEventListener("pointerleave", () => {
      el.classList.remove("tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  }
  document.querySelectorAll("[data-tilt]").forEach(tilt);

  // Reveal on scroll
  const reveal = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); reveal.unobserve(en.target); }
      }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
    : { observe: (el) => el.classList.add("in"), unobserve() {} };
  document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

  // Hero: lineage panel turns toward the mouse, data packets flow along the edges
  const hero = document.querySelector(".hero"), panel = document.querySelector(".lineage");
  if (hero && panel && !reduceMotion && finePointer) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      panel.style.setProperty("--hy", `${(x * 18 - 4).toFixed(2)}deg`);
      panel.style.setProperty("--hx", `${(-y * 12 + 2).toFixed(2)}deg`);
    });
    hero.addEventListener("pointerleave", () => { panel.style.removeProperty("--hy"); panel.style.removeProperty("--hx"); });
  }
  if (!reduceMotion) {
    const NS = "http://www.w3.org/2000/svg";
    const edgeColor = ["--model", "--model", "--model", "--model", "--analyze", "--serve"];
    document.querySelectorAll(".lineage svg").forEach((svg, si) => {
      svg.querySelectorAll(".edge").forEach((path, i) => {
        path.id = `edge-${si}-${i}`;
        for (let k = 0; k < 2; k++) {
          const begin = `${(1.8 + k * 1.3 + (i > 3 ? 0.9 : i > 2 ? 0.45 : 0)).toFixed(2)}s`;
          const c = document.createElementNS(NS, "circle");
          c.setAttribute("r", "3.5");
          c.setAttribute("class", "packet");
          c.style.fill = `var(${edgeColor[i] || "--model"})`;
          c.innerHTML = `<animateMotion dur="2.6s" begin="${begin}" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"><mpath href="#${path.id}"/></animateMotion>` +
            `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="2.6s" begin="${begin}" repeatCount="indefinite"/>`;
          path.after(c);
        }
      });
    });
  }

  $("list")?.addEventListener("click", (e) => {
    if (e.target.closest("#reset")) {
      state.type = "all"; state.q = ""; if ($("q")) $("q").value = "";
      renderFilters(); render(); return;
    }
    const o = e.target.closest("[data-open]");
    if (o) openProject(o.dataset.open);
  });
  $("filters")?.addEventListener("click", (e) => {
    const b = e.target.closest(".filter");
    if (!b) return;
    state.type = b.dataset.type;
    renderFilters(); render();
  });
  if ($("q")) { $("q").value = state.q; $("q").addEventListener("input", (e) => { state.q = e.target.value; render(); }); }

  // Toolkit: two rows of tool logos that drift in opposite directions
  const TOOLS = [
    [["Python", "python"], ["PostgreSQL", "postgresql"], ["MySQL", "mysql"], ["BigQuery", "bigquery"], ["MongoDB", "mongodb"],
     ["dbt", "dbt"], ["Airflow", "airflow"], ["Apache Spark", "spark"], ["Kafka", "kafka"], ["Jupyter", "jupyter"]],
    [["Pandas", "pandas"], ["NumPy", "numpy"], ["scikit-learn", "scikitlearn"], ["Matplotlib", "matplotlib"], ["Tableau", "tableau"],
     ["Power BI", "powerbi"], ["Docker", "docker"], ["Kubernetes", "kubernetes"], ["Terraform", "terraform"], ["AWS", "aws"],
     ["Google Cloud", "gcp"], ["Azure", "azure"], ["Git", "git"]]
  ];
  const logoItem = ([name, file], hidden) =>
    `<li${hidden ? ' aria-hidden="true"' : ""}><img src="images/tools/${file}.svg" alt="" width="30" height="30">${name}</li>`;
  if ($("logoRows")) $("logoRows").innerHTML = TOOLS.map((row, i) => `
    <div class="logo-row${i % 2 ? " reverse" : ""}">
      <ul class="logo-track" aria-label="Tools">${row.map((t) => logoItem(t)).join("")}${row.map((t) => logoItem(t, true)).join("")}</ul>
    </div>`).join("");
  // Shown all at once by default; the button sets the rows drifting and back
  const toolsBtn = $("toolsToggle");
  function setToolsRunning(on) {
    $("logoRows").classList.toggle("running", on);
    toolsBtn.setAttribute("aria-pressed", on);
    toolsBtn.innerHTML = on ? '<svg aria-hidden="true"><use href="#i-pause"/></svg>Show all'
                            : '<svg aria-hidden="true"><use href="#i-play"/></svg>Play';
    if (on) document.querySelectorAll(".logo-track").forEach((tr) =>
      tr.style.setProperty("--dur", `${(tr.scrollWidth / 2 / 38).toFixed(1)}s`));
  }
  if (toolsBtn && !reduceMotion) {
    toolsBtn.hidden = false;
    setToolsRunning(false);
    toolsBtn.addEventListener("click", () => setToolsRunning(!$("logoRows").classList.contains("running")));
  }

  // Contact form → delivered to Gmail through FormSubmit (no backend needed)
  const form = $("contactForm"), status = $("formStatus");
  const setStatus = (text, cls = "") => { status.className = "form-status " + cls; status.innerHTML = text; };
  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name.trim() || !data.message.trim() || !/^\S+@\S+\.\S+$/.test(data.email)) {
      setStatus("Add your name, a valid email and a message, then send again.", "err");
      form.querySelector(":invalid, [name=name]")?.focus();
      return;
    }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true; setStatus("Sending…");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: `Portfolio message from ${data.name}`, _replyto: data.email, _template: "table", _captcha: "false" })
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.success === "false" || out.success === false) throw new Error(out.message || res.status);
      form.reset();
      setStatus("Message sent. Thanks — I'll reply to your email soon.", "ok");
    } catch (err) {
      const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio message from " + data.name)}&body=${encodeURIComponent(data.message)}`;
      setStatus(`Couldn't send the message. <a href="${href}">Email me directly</a> instead.`, "err");
    } finally {
      btn.disabled = false;
    }
  });


  const nav = $("nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const stat = $("statProjects");
  if (stat) {
    stat.textContent = projects.length;
    stat.nextElementSibling.textContent = `project${projects.length === 1 ? "" : "s"} in the archive`;
  }

  renderFilters();
  render();
