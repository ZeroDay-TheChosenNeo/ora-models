/* IMM — Ionian Model Management — shared behaviour + page renderers.
   Every page has <div id="siteHeader"></div> and <div id="siteFooter"></div>;
   the header/footer are injected here so they're edited in one place.
   The page type comes from <body data-page="home|models|model|news">.
   Content: js/data.js (window.ORA). Text/translations: js/i18n.js (window.ORA_I18N). */
(function () {
  const D = window.ORA;
  const I = window.ORA_I18N;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const qs = (k) => new URLSearchParams(location.search).get(k);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page;

  if (!I) { console.error("[ORA] i18n.js failed to load — text will be missing."); return; }
  if (!D) { console.error("[ORA] data.js failed to load — page content will be empty."); return; }
  const { t, v } = I;

  const fmtDate = (d) => new Date(d).toLocaleDateString(I.locale, { day: "2-digit", month: "short", year: "numeric" });
  const divLabel = (key) => t("div." + key);
  const modelUrl = (m) => `model.html?m=${encodeURIComponent(m.slug)}`;
  const newsUrl = (n) => `news.html?n=${encodeURIComponent(n.slug)}`;
  // Bookings happen by phone only — every "book" action is a tel: link
  const tel = `tel:${D.brand.phoneHref}`;
  const phoneIcon = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>`;
  const newsTitle = (n) => {
    const m = D.modelBySlug(n.model);
    return t("newsTitle", { model: m ? m.name : "", brand: n.brand, season: n.season }).trim();
  };

  /* ================= HEADER / FOOTER ================= */
  const langSwitch = `
    <div class="lang" role="group" aria-label="${esc(t("nav.lang"))}">
      <button type="button" data-lang="en" lang="en" aria-pressed="${I.lang === "en"}">EN</button><span aria-hidden="true">/</span><button type="button" data-lang="el" lang="el" aria-pressed="${I.lang === "el"}">GR</button>
    </div>`;
  const header = $("#siteHeader");
  if (header) {
    header.outerHTML = `
    <div class="topbar"><a href="${tel}">${esc(t("contact.phoneLead"))} &nbsp;·&nbsp; ${esc(D.brand.phone)}</a></div>
    <header class="nav" id="nav">
      <a href="index.html" class="logo" aria-label="IMM — Ionian Model Management"><img src="assets/brand/imm-mark-navy.png?v=20" alt="IMM" width="88" height="33"><small>Ionian Model Management</small></a>
      <nav class="nav__links" id="navLinks" aria-label="Main">
        ${D.divisions.map((d) => `<a href="models.html?cat=${d.key}">${esc(divLabel(d.key))}</a>`).join("")}
        <a href="contact.html#apply">${esc(t("nav.join"))}</a>
        <a href="contact.html">${esc(t("nav.contact"))}</a>
        <a href="${tel}" class="nav__cta" aria-label="${esc(t("nav.callAria"))}">${phoneIcon}<span>${esc(t("nav.call"))}</span></a>
        <div class="lang-mobile">${langSwitch}</div>
      </nav>
      <div class="nav__right">
        ${langSwitch}
        <button class="nav__search" id="searchOpen" aria-label="${esc(t("nav.search"))}">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="1.5"/></svg>
        </button>
        <button class="nav__toggle" id="navToggle" aria-label="${esc(t("nav.menuOpen"))}" aria-expanded="false" aria-controls="navLinks"><span></span><span></span></button>
      </div>
    </header>
    <div class="search" id="search" role="dialog" aria-modal="true" aria-label="${esc(t("nav.search"))}" hidden>
      <div class="search__inner">
        <input type="search" id="searchInput" placeholder="${esc(t("search.placeholder"))}" autocomplete="off" aria-label="${esc(t("search.placeholder"))}">
        <button class="search__close" id="searchClose" aria-label="${esc(t("search.close"))}">×</button>
        <ul class="search__results" id="searchResults"></ul>
      </div>
    </div>`;
  }
  const footer = $("#siteFooter");
  if (footer) {
    footer.outerHTML = `
    <footer class="footer">
      <div class="footer__big"><img src="assets/brand/imm-lockup-navy.png?v=20" alt="IMM — Ionian Model Management" width="310" height="133"></div>
      <div class="footer__cols">
        <div><p class="footer__h">${esc(t("footer.divisions"))}</p>${D.divisions.map((d) => `<p><a href="models.html?cat=${d.key}">${esc(divLabel(d.key))}</a></p>`).join("")}</div>
        <div><p class="footer__h">${esc(t("footer.booking"))}</p><p><a href="mailto:${esc(D.brand.email)}">${esc(D.brand.email)}</a></p><p><a href="${tel}">${esc(D.brand.phone)}</a></p></div>
        <div><p class="footer__h">${esc(t("footer.studio"))}</p><p>${esc(t("brand.address"))}</p><p>${esc(D.brand.instagram)}</p></div>
        <div><p class="footer__h">&nbsp;</p><p>© ${new Date().getFullYear()} Ionian Model Management.<br>${esc(t("footer.note"))}</p><p><a href="privacy.html">${esc(t("footer.privacy"))}</a></p></div>
      </div>
    </footer>`;
  }

  // Static text marked with data-i18n in the page HTML
  I.apply();
  // Pages written in both languages (privacy) show only the current one
  $$("[data-only-lang]").forEach((el) => { el.hidden = el.dataset.onlyLang !== I.lang; });
  $$("[data-tel]").forEach((a) => { a.href = tel; a.textContent = D.brand.phone; });
  $$("[data-mail]").forEach((a) => { a.href = `mailto:${D.brand.email}`; a.textContent = D.brand.email; });
  if (page === "home") document.title = t("meta.home");
  if (page === "contact") document.title = t("meta.contact");

  // Language switch
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => I.setLang(b.dataset.lang)));

  /* ---- Nav behaviour ---- */
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const forceSolid = document.body.dataset.navSolid === "true";
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-solid", forceSolid || y > window.innerHeight * 0.75);
    nav.classList.toggle("is-hidden", y > lastY && y > 400 && !nav.classList.contains("is-open"));
    lastY = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", t(open ? "nav.menuClose" : "nav.menuOpen"));
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  const cat = qs("cat");
  if (cat) $$(`#navLinks a[href="models.html?cat=${cat}"]`).forEach((a) => a.setAttribute("aria-current", "page"));

  /* ---- Search overlay (search models by name) ---- */
  const search = $("#search"), sInput = $("#searchInput"), sResults = $("#searchResults");
  const openSearch = () => { search.hidden = false; requestAnimationFrame(() => search.classList.add("is-on")); sInput.focus(); renderSearch(); };
  const closeSearch = () => { search.classList.remove("is-on"); setTimeout(() => (search.hidden = true), 300); };
  const renderSearch = () => {
    const q = sInput.value.trim().toLowerCase();
    const hits = D.models.filter((m) => !q || m.name.toLowerCase().includes(q)).slice(0, 8);
    sResults.innerHTML = hits.length
      ? hits.map((m) => `<li><a href="${modelUrl(m)}"><img src="${m.thumb}" alt="" loading="lazy"><span>${esc(m.name)}</span><em>${esc(divLabel(m.cat))} · ${esc(v(m.city))}</em></a></li>`).join("")
      : `<li class="search__empty">${esc(t("search.none", { q: sInput.value }))}</li>`;
  };
  $("#searchOpen").addEventListener("click", openSearch);
  $("#searchClose").addEventListener("click", closeSearch);
  sInput.addEventListener("input", renderSearch);
  search.addEventListener("click", (e) => { if (e.target === search) closeSearch(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { setMenu(false); if (!search.hidden) closeSearch(); }
  });

  /* ================= REUSABLE BLOCKS ================= */
  const modelCard = (m) => `
    <a class="mcard reveal" href="${modelUrl(m)}">
      <div class="mcard__media">
        <img src="${m.thumb}" alt="${esc(m.name)}" loading="lazy">
        <img class="mcard__alt" src="${m.thumb2}" alt="" loading="lazy">
        ${m.isNew ? `<span class="tag">${esc(t("card.newFace"))}</span>` : ""}
      </div>
      <h3 class="mcard__name">${esc(m.name)}</h3>
      <p class="mcard__meta">${m.height} cm · ${esc(v(m.city))}</p>
    </a>`;

  const newsCard = (n) => {
    const m = D.modelBySlug(n.model);
    return `
    <a class="ncard reveal" href="${newsUrl(n)}">
      <div class="ncard__media"><img src="${n.cover.replace("-lg.jpg", "-sm.jpg")}" alt="${esc(newsTitle(n))}" loading="lazy"></div>
      <p class="ncard__meta"><strong>${esc(m ? m.name : "")}</strong><span>${esc(t("card.for", { type: v(n.type), brand: n.brand }))}</span></p>
      <p class="ncard__date">${fmtDate(n.date)}</p>
    </a>`;
  };

  const railControls = (rail, prev, next) => {
    if (!rail) return;
    const step = () => (rail.firstElementChild ? rail.firstElementChild.offsetWidth + 24 : 300);
    prev && prev.addEventListener("click", () => rail.scrollBy({ left: -step(), behavior: "smooth" }));
    next && next.addEventListener("click", () => rail.scrollBy({ left: step(), behavior: "smooth" }));
  };

  /* ================= PAGES ================= */
  if (page === "home") renderHome();
  if (page === "models") renderModels();
  if (page === "model") renderModel();
  if (page === "news") renderNews();
  if (page === "contact") setupForms();

  function renderHome() {
    $("#divisions").innerHTML = D.divisions.map((d) => {
      const count = D.models.filter((m) => m.cat === d.key).length;
      return `<a class="division reveal" href="models.html?cat=${d.key}">
        <img src="${d.cover}" alt="" loading="lazy">
        <span class="division__label">${esc(divLabel(d.key))}</span>
        <span class="division__count">${esc(t("home.talents", { n: String(count).padStart(2, "0") }))}</span>
      </a>`;
    }).join("");

  }

  function renderModels() {
    const current = D.divisions.some((d) => d.key === cat) ? cat : "women";
    const label = divLabel(current);
    document.title = `${label} — IMM`;
    $("#divTitle").textContent = label;
    const all = D.models.filter((m) => m.cat === current);
    const cities = ["All", ...D.cities];
    let city = "All";
    const cityWrap = $("#cityFilter");
    const draw = () => {
      const list = all.filter((m) => city === "All" || m.city === city);
      $("#rosterGrid").innerHTML = list.length ? list.map(modelCard).join("") : `<p class="empty">${esc(t("roster.empty"))}</p>`;
      $$("#rosterGrid .reveal").forEach((el) => el.classList.add("is-in"));
      $("#rosterCount").textContent = list.length === 1 ? t("roster.count1") : t("roster.countN", { n: list.length });
    };
    cityWrap.innerHTML = cities.map((c) => `<button type="button" data-city="${esc(c)}" class="${c === "All" ? "is-active" : ""}">${esc(c === "All" ? t("roster.all") : v(c))}</button>`).join("");
    cityWrap.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      city = b.dataset.city;
      $$("button", cityWrap).forEach((x) => x.classList.toggle("is-active", x === b));
      draw();
    });
    draw();
  }

  function renderModel() {
    const m = D.modelBySlug(qs("m")) || D.models[0];
    const first = m.name.split(" ")[0];
    document.title = `${m.name} — IMM`;
    const stats = [[t("p.height"), m.height], [t(m.cat === "men" ? "p.chest" : "p.bust"), m.bust ?? m.chest], [t("p.waist"), m.waist], [t("p.hips"), m.hips], [t("p.shoe"), m.shoe], [t("p.hair"), v(m.hair)], [t("p.eyes"), v(m.eyes)]]
          .filter(([, val]) => val != null);
    const work = D.news.filter((n) => n.model === m.slug);
    const more = D.models.filter((x) => x.cat === m.cat && x.slug !== m.slug);

    // One row of photos (portfolio / polaroids): swipe or side arrows, click to enlarge
    const photoRow = (key, title, pics) => !pics.length ? "" : `
        <section class="book__row book__row--${key}" aria-label="${esc(m.name)} — ${esc(title)}">
          <h2 class="book__title">${esc(title)}</h2>
          <div class="book__wrap">
            <button class="book__arrow book__arrow--prev" aria-label="${esc(t("p.prev"))}">‹</button>
            <div class="rail book__rail">${pics.map((src, i) => `<button class="book__photo" data-i="${i}" aria-label="${esc(t("p.zoom", { n: i + 1 }))}"><img src="${src}" alt="${esc(m.name)} — ${esc(title)} ${i + 1}" ${key === "portfolio" ? "" : 'loading="lazy"'}></button>`).join("")}</div>
            <button class="book__arrow book__arrow--next" aria-label="${esc(t("p.next"))}">›</button>
          </div>
        </section>`;

    $("#model").innerHTML = `
      <div class="book">
        <a class="back" href="models.html?cat=${m.cat}">← ${esc(divLabel(m.cat))}</a>
        ${photoRow("portfolio", t("p.portfolioTitle"), m.images)}
        ${photoRow("polaroids", t("p.polaroids"), m.polaroids)}
      </div>
      <section class="profile profile--below">
        <aside class="profile__info">
          <h1 class="profile__name">${esc(first)}<br>${esc(m.name.split(" ").slice(1).join(" "))}</h1>
          <dl class="stats-list">${stats.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join("")}</dl>
          <p class="profile__ig">Instagram <a href="#" aria-label="Instagram (placeholder)">${esc(m.instagram)}</a></p>
          <a class="btn btn--dark btn--call" href="${tel}">${phoneIcon}<span>${esc(t("p.call", { name: first }))}</span></a>
          <p class="profile__callnote">${esc(t("p.callNote"))} <a href="${tel}">${esc(D.brand.phone)}</a></p>
        </aside>
      </section>
      ${work.length ? `
      <section class="block">
        <header class="section-head"><h2 class="section-title section-title--sm">${esc(t("p.latest"))}</h2></header>
        <div class="news-grid">${work.map(newsCard).join("")}</div>
      </section>` : ""}
      ${more.length ? `
      <section class="block">
        <header class="section-head"><p class="eyebrow">${esc(t("p.more", { div: divLabel(m.cat) }))}</p><h2 class="section-title section-title--sm">${esc(t("p.alsoLike"))}</h2></header>
        <div class="rail">${more.slice(0, 6).map(modelCard).join("")}</div>
      </section>` : ""}`;

    // Rows: arrows appear only when there are more photos than fit
    const rows = { portfolio: m.images, polaroids: m.polaroids };
    Object.keys(rows).forEach((key) => {
      const row = $(`.book__row--${key}`); if (!row) return;
      const rail = $(".book__rail", row);
      railControls(rail, $(".book__arrow--prev", row), $(".book__arrow--next", row));
      const fit = () => row.classList.toggle("has-more", rail.scrollWidth > rail.clientWidth + 4);
      new ResizeObserver(fit).observe(rail); fit();
      rail.addEventListener("click", (e) => { const b = e.target.closest(".book__photo"); if (b) openBox(rows[key], +b.dataset.i); });
    });

    // Full-screen photo viewer (Esc closes, arrow keys / swipe / click on the sides move)
    const box = document.createElement("dialog");
    box.className = "lightbox";
    box.setAttribute("aria-label", m.name);
    box.innerHTML = `<img alt=""><button class="lightbox__close" aria-label="${esc(t("p.close"))}">×</button>
      <button class="lightbox__nav lightbox__nav--prev" aria-label="${esc(t("p.prev"))}">‹</button>
      <button class="lightbox__nav lightbox__nav--next" aria-label="${esc(t("p.next"))}">›</button><p class="lightbox__n" aria-live="polite"></p>`;
    document.body.append(box);
    let pics = [], i = 0, x0 = null;
    const go = (n) => {
      i = (n + pics.length) % pics.length;
      $("img", box).src = pics[i]; $("img", box).alt = `${m.name} ${i + 1}`;
      $(".lightbox__n", box).textContent = `${i + 1} / ${pics.length}`;
    };
    const openBox = (list, n) => { pics = list; go(n); box.showModal(); };
    $(".lightbox__close", box).addEventListener("click", () => box.close());
    $(".lightbox__nav--prev", box).addEventListener("click", () => go(i - 1));
    $(".lightbox__nav--next", box).addEventListener("click", () => go(i + 1));
    box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
    box.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); });
    box.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    box.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    });
  }

  function renderNews() {
    const sorted = [...D.news].sort((a, b) => b.date.localeCompare(a.date));
    let idx = sorted.findIndex((n) => n.slug === qs("n"));
    if (idx < 0) idx = 0;
    const n = sorted[idx], next = sorted[(idx + 1) % sorted.length];
    const m = D.modelBySlug(n.model);
    if (!m) { console.error("[ORA] news item has unknown model slug:", n.model); return; }
    document.title = `${newsTitle(n)} — IMM`;

    $("#news").innerHTML = `
      <section class="story-hero">
        <img src="${n.cover}" alt="${esc(newsTitle(n))}">
        <div class="story-hero__content">
          <p class="eyebrow">${esc(v(n.type))} · ${fmtDate(n.date)}</p>
          <h1>${esc(m.name)} <em>${esc(t("s.for"))}</em> ${esc(n.brand)} <span>${esc(n.season)}</span></h1>
        </div>
      </section>
      <section class="credits">
        <dl>
          <div><dt>${esc(t("s.model"))}</dt><dd><a href="${modelUrl(m)}">${esc(m.name)}</a></dd></div>
          <div><dt>${esc(t("s.client"))}</dt><dd>${esc(n.brand)}</dd></div>
          <div><dt>${esc(t("s.photo"))}</dt><dd>${esc(n.photographer)}</dd></div>
          <div><dt>${esc(t("s.styling"))}</dt><dd>${esc(n.stylist)}</dd></div>
        </dl>
      </section>
      <section class="block block--flush">
        <header class="section-head section-head--row">
          <p class="eyebrow">${esc(t("s.gallery"))}</p>
          <div class="rail-nav"><button class="circle-btn" id="galPrev" aria-label="${esc(t("s.prev"))}">←</button><button class="circle-btn" id="galNext" aria-label="${esc(t("s.next"))}">→</button></div>
        </header>
        <div class="rail rail--gallery" id="gallery" tabindex="0" aria-label="${esc(t("s.galleryRail"))}">
          ${n.gallery.map((g) => `<figure><img src="${g}" alt="" loading="lazy"></figure>`).join("")}
        </div>
      </section>
      <section class="full-profile">
        <a href="${modelUrl(m)}" class="full-profile__card">
          <img src="${m.thumb}" alt="${esc(m.name)}" loading="lazy">
          <div><p class="eyebrow">${esc(t("s.full"))}</p><p class="full-profile__name">${esc(m.name)} →</p></div>
        </a>
      </section>
      <a class="next-story" href="${newsUrl(next)}">
        <p class="eyebrow">${esc(t("s.nextStory"))}</p>
        <h2 class="section-title section-title--sm">${esc(newsTitle(next))} →</h2>
      </a>`;
    railControls($("#gallery"), $("#galPrev"), $("#galNext"));
  }

  /* ================= FORMS (home: scouting application only) ================= */

  // Photos are shrunk to max 1600px JPEG before sending, so 4 photos fit in one email.
  // A format the browser cannot read (e.g. HEIC in Chrome) is sent as it is.
  function shrink(file) {
    return new Promise((res) => {
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        const k = Math.min(1, 1600 / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob((b) => res(b ? new File([b], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" }) : file), "image/jpeg", 0.85);
      };
      img.onerror = () => { URL.revokeObjectURL(url); res(file); };
      img.src = url;
    });
  }

  const b64 = (file) => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result).split(",")[1]); fr.onerror = rej; fr.readAsDataURL(file); });

  // Sends the application by email through formsubmit.co (no own server needed).
  async function send(form, status, done) {
    const to = D.brand && D.brand.applyEmail;
    const btn = $('[type="submit"]', form);
    const fd = new FormData();
    for (const [k, v] of new FormData(form)) if (!(v instanceof File)) fd.append(k, v);
    for (const inp of $$('input[type="file"]', form)) if (inp.files[0]) fd.append(inp.name, await shrink(inp.files[0]));
    fd.append("language", I.lang);
    fd.append("_subject", `IMM application — ${fd.get("name") || ""}`);
    fd.append("_template", "table");
    fd.append("_captcha", "false");
    fd.append("_replyto", fd.get("email") || "");
    status.textContent = t("f.sending");
    if (btn) btn.disabled = true;
    try {
      let r;
      if (D.brand.applyUrl) {
        // Own Google Apps Script (apps-script/Code.gs) sends the email from the owner's Gmail.
        // text/plain avoids a CORS preflight, which Apps Script cannot answer.
        const fields = {}, files = [];
        for (const [k, v] of fd) {
          if (v instanceof File) files.push({ name: `${k}-${v.name}`, type: v.type, data: await b64(v) });
          else if (!k.startsWith("_")) fields[k] = v;
        }
        r = await fetch(D.brand.applyUrl, { method: "POST", body: JSON.stringify({ fields, files }), headers: { "Content-Type": "text/plain;charset=utf-8" } });
      } else {
        r = await fetch(`https://formsubmit.co/ajax/${D.brand.applyKey || to}`, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      }
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) === "false") throw new Error(j.message || r.status);
      console.info("[ORA] application sent", j);
      status.textContent = t("f.ok");
      done();
    } catch (err) {
      console.error("[ORA] application NOT sent:", err);
      status.textContent = t("f.failed");
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function setupForms() {
    // Only the scouting application form exists — bookings are by phone.
    $$(".contact__form").forEach((form) => {
      // Photo slots: show a preview of the chosen picture inside its square
      const clearSlot = (slot) => {
        if (slot.dataset.url) URL.revokeObjectURL(slot.dataset.url);
        delete slot.dataset.url;
        slot.style.backgroundImage = "";
        slot.classList.remove("has-file", "no-preview");
      };
      $$(".photo-slot input", form).forEach((inp) => inp.addEventListener("change", () => {
        const slot = inp.closest(".photo-slot"), f = inp.files[0], status = $(".form__status", form);
        clearSlot(slot);
        if (!f) return;
        // Some systems give HEIC photos an empty type, so the extension is accepted too
        const isImage = f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name);
        const bad = !isImage || f.size > 10 * 1024 * 1024;
        slot.classList.toggle("has-error", bad);
        status.textContent = bad ? t("f.ph.bad") : "";
        if (bad) { inp.value = ""; return; }
        const url = slot.dataset.url = URL.createObjectURL(f);
        slot.style.backgroundImage = `url("${url}")`;
        slot.classList.add("has-file");
        // If the browser cannot preview the format (e.g. HEIC in Chrome), the slot shows a tick instead
        const probe = new Image();
        probe.onerror = () => { if (slot.dataset.url === url) slot.classList.add("no-preview"); };
        probe.src = url;
      }));
      // Agency name only when "represented by an agency" = Yes
      const agencyField = $("#agencyField", form);
      if (agencyField) $$('[name="represented"]', form).forEach((r) => r.addEventListener("change", () => { agencyField.hidden = !(r.checked && r.value === "yes"); }));
      const age = (v) => { const d = new Date(v + "T00:00"), n = new Date(); let a = n.getFullYear() - d.getFullYear(); if (n < new Date(n.getFullYear(), d.getMonth(), d.getDate())) a--; return a; };
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        let ok = true, msg = t("f.error");
        $$("[required]", form).forEach((f) => {
          let bad;
          if (f.type === "radio") bad = !form.querySelector(`[name="${f.name}"]:checked`);
          else if (f.type === "checkbox") bad = !f.checked;
          else if (f.type === "file") bad = !(f.files && f.files.length);
          else bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
          if (!bad && f.dataset.minAge && age(f.value) < +f.dataset.minAge) { bad = true; msg = t("f.tooYoung"); }
          (f.closest(".photo-slot") || f.closest(".field")).classList.toggle("has-error", bad);
          if (bad) ok = false;
        });
        const status = $(".form__status", form);
        if (!ok) { status.textContent = msg; return; }
        send(form, status, () => {
          form.reset();
          $$(".photo-slot", form).forEach(clearSlot);
          if (agencyField) agencyField.hidden = true;
        });
      });
    });
  }


  /* ================= SCROLL REVEAL ================= */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));
})();
