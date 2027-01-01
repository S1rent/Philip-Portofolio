// Design 3 — editorial résumé + "Ask me" panel. Vanilla JS; all content comes from data.js.
(() => {
const { profile, experience, projects, skills, education, proCerts, highlights, community, certificates } = window.PORTFOLIO;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ── helpers ── */
const yearsOf = (s) => {
  const y = String(s).match(/\d{4}/g) || [];
  if (!y.length) return "";
  if (/present/i.test(s)) return `${y[0]}–now`;
  return y[1] && y[1] !== y[0] ? `${y[0]}–${y[1]}` : y[0];
};
const splitTitle = (t) => { const [a, ...b] = t.split(" — "); return [a, b.join(" — ")]; };
const orgName = (o) => o.split(" · ")[0];
const plain = (t = "") => String(t).replace(/ · /g, ", ").replace(/ — /g, ", ");
const toastEl = $("#toast");
let tt;
const toast = (m) => { toastEl.textContent = m; toastEl.classList.add("on"); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove("on"), 1800); };
const copyEmail = async () => { try { await navigator.clipboard.writeText(profile.email); toast("Email copied"); } catch { location.href = `mailto:${profile.email}`; } };
const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });

// screenshots: local file, then a live preview, then a plain placeholder
const live = (url) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1280&h=800`;
const ph = (p) => `<div class="ph">${p.icon ? `<img src="${esc(p.icon)}" alt="" />` : `<span>${esc(p.title[0])}</span>`}</div>`;
const shot = (s, p, eager) => `<img class="s" src="${esc(s.shot)}" data-live="${s.manual ? "" : esc(live(s.url))}" data-pid="${p.id}" alt="Screenshot of ${esc(s.label)}" ${eager ? "" : 'loading="lazy"'} decoding="async" />`;
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement) || !img.classList.contains("s")) return;
  if (img.dataset.live && !img.dataset.tried) { img.dataset.tried = "1"; img.src = img.dataset.live; return; }
  if (img.closest(".wall-col")) { img.closest("button").remove(); return; }
  const p = projects.find((x) => x.id === img.dataset.pid);
  if (p) img.outerHTML = ph(p);
}, true);

/* ── hero ── */
$("#hero-meta").textContent = `${profile.role}, ${profile.location.split(",")[0]}.${profile.available ? " Open to new roles." : ""}`;
$("#avail-dot").hidden = !profile.available;
$("#hero-lead").textContent = profile.intro || profile.summary;
$("#avatar").src = profile.avatar;
if (profile.cv) ["#bar-cv", "#hero-cv"].forEach((s) => { const a = $(s); a.href = profile.cv; a.setAttribute("download", "CV - Philip Indra Prayitno.pdf"); a.hidden = false; });

/* ── the "Ask me" panel ── */
const real = projects.filter((p) => !p.practice);
const featured = projects.filter((p) => p.featured);
const QA = [
  { q: "What do you do?", a: "I'm a full stack and product engineer at eComindo in Jakarta, working end to end from concept and UI to back end and testing, and one of the key developers at Qlar.AI, where I build the Meta Agent, an assistant that builds and repairs other AI agents through chat. I also run my studio, Dziloconsult, and own a crypto community, Crypto Retail Indonesia.", go: [["Open Qlar AI", () => openProject("qlar")]] },
  { q: "What are you proudest of?", a: "Cutting the Meta Agent's AI cost per conversation by about 90% while keeping its pass rate near 97% on a 105-case test suite. Before that, hardening Singapore's GRL@PA platform until it passed penetration testing.", go: [["Qlar AI", () => openProject("qlar")], ["GRL@PA", () => openProject("grlpa")]] },
  { q: "Where have you worked?", a: "eComindo (on Qlar.AI, Traktor Nusantara and IFG), Inphosoft on Singapore's People's Association platform, and BINUS IT Division, on the learning apps used across the university. I also run Dziloconsult, my freelance studio.", go: [["Read my experience", () => goTo("experience")]] },
  { q: "What do you build with?", a: "TypeScript, React and Next.js on the front end, C# and .NET 8 or NestJS on the back end, Azure, PostgreSQL and Cosmos DB underneath, and Azure OpenAI with MCP for the agent work.", go: [["See all skills", () => goTo("skills")]] },
  { q: "How do you work with AI?", a: "Spec first. I write the spec and implementation plan before any code, with GitHub Spec Kit on my freelance work, and keep each repo's context in CLAUDE.md, memory-bank and conventions files. Claude Code or Copilot then builds it task by task while I review every diff and run the tests. On Qlar, a 105-case test suite is what let us cut cost per conversation by about 90% without losing quality.", go: [["See my AI skills", () => goTo("skills")], ["Open Qlar AI", () => openProject("qlar")]] },
  { q: "Can I see your work?", a: `Sure. The ${featured.length} at the top of Projects are products people use today, from an AI agent platform and a paid crypto community to App Store apps, each with screenshots and a live link. ${real.length - featured.length} more client and government projects are listed below them.`, go: [["Go to projects", () => goTo("projects")], ["Open Crypto Retail Indonesia", () => openProject("cri")]] },
  { q: "How do I reach you?", a: `Email me at ${profile.email}, or send a message with the form at the bottom of this page.`, go: [["Copy email", copyEmail], ...(profile.cv ? [["Download CV", () => $("#hero-cv").click()]] : []), ["Open the form", () => { goTo("contact"); setTimeout(() => $("#contact-form input[name=name]").focus({ preventScroll: true }), 600); }]] },
];
const logEl = $("#agent-log"), askEl = $("#agent-ask");
let busy = false;
askEl.innerHTML = QA.map((x, i) => `<button data-q="${i}">${esc(x.q)}</button>`).join("");
function ask(i) {
  if (busy) return;
  const item = QA[i];
  busy = true;
  $(`[data-q="${i}"]`, askEl).disabled = true;
  logEl.insertAdjacentHTML("beforeend", `<div class="msg q">${esc(item.q)}</div>`);
  const a = document.createElement("div");
  a.className = "msg a";
  logEl.appendChild(a);
  const finish = () => {
    a.textContent = item.a;
    const go = document.createElement("div");
    go.className = "go";
    item.go.forEach(([label, fn]) => { const b = document.createElement("button"); b.textContent = label; b.addEventListener("click", fn); go.appendChild(b); });
    a.appendChild(go);
    logEl.scrollTop = logEl.scrollHeight;
    busy = false;
  };
  if (reduced) return finish();
  let n = 0;
  const step = () => {
    n = Math.min(item.a.length, n + 3);
    a.innerHTML = esc(item.a.slice(0, n)) + '<span class="caret"></span>';
    logEl.scrollTop = logEl.scrollHeight;
    if (n < item.a.length) setTimeout(step, 16); else finish();
  };
  setTimeout(step, 280);
}
askEl.addEventListener("click", (e) => { const b = e.target.closest("[data-q]"); if (b && !b.disabled) ask(+b.dataset.q); });
setTimeout(() => ask(0), 700);

/* ── experience: one entry per role, newest first ── */
$("#log").innerHTML = experience.flatMap((x) => x.roles.map((r, k) => ({ x, r, k }))).map(({ x, r, k }) => {
  const [title, team] = splitTitle(r.title);
  const span = /[A-Z][a-z]{2} \d{4}/.test(r.period) ? yearsOf(r.period) : yearsOf(x.period);
  const where = (r.period.split(" · ")[1] || x.location).replace(/ · /g, ", ");
  const extra = r.points.length - 3;
  return `
  <li class="entry">
    <div class="years">${esc(span)}${(r.logo || x.logo) ? `<img class="co" src="${esc(r.logo || x.logo)}" alt="${esc(team || x.company)} logo" width="44" height="44" loading="lazy" />` : `<span class="co co-mono" aria-hidden="true">${esc(x.company.charAt(0))}</span>`}</div>
    <div>
      <h4>${esc(title)}</h4>
      <div class="at">${team ? `${esc(team)} at ` : ""}${esc(x.company)}, ${esc(where)}</div>
      <ul>${r.points.map((pt, i) => `<li class="${i >= 3 ? "more" : ""}">${esc(pt)}</li>`).join("")}</ul>
      ${extra > 0 ? `<button class="toggle" data-toggle>Show ${extra} more</button>` : ""}
      ${k === 0 && x.stack.length ? `<p class="stack"><b>Built with</b> ${esc(x.stack.join(", "))}</p>` : ""}
    </div>
  </li>`;
}).join("");
$$("[data-toggle]").forEach((b) => b.addEventListener("click", () => {
  const e = b.closest(".entry"), on = e.classList.toggle("full");
  b.textContent = on ? "Show less" : `Show ${$$("li.more", e).length} more`;
}));

/* ── projects ── */
(() => {
  const items = [];
  real.forEach((p) => p.screens.forEach((s) => items.push({ p, s })));
  const cols = [[], [], [], []];
  items.forEach((it, i) => cols[(i + Math.floor(i / 4)) % 4].push(it));
  cols.forEach((c, ci) => { let k = 0; while (c.length < 5) c.push(items[(ci * 3 + k++) % items.length]); });
  $("#wall").innerHTML = cols.map((c) => { const set = c.map(({ p, s }) => `<button data-open="${p.id}" tabindex="-1">${shot(s, p, true)}</button>`).join(""); return `<div class="wall-col">${set}${set}</div>`; }).join("");

  $("#featured").innerHTML = projects.filter((p) => p.featured).map((p) => {
    const [name, kind] = splitTitle(p.title);
    return `
    <button class="feat" data-open="${p.id}">
      <div class="shot">${p.screens[0] ? shot(p.screens[0], p) : ph(p)}</div>
      <h4>${esc(name)}</h4>
      <div class="for">${esc(kind ? kind + ", " : "")}${esc(orgName(p.org))}, ${esc(yearsOf(p.org))}</div>
      <p>${esc(p.summary)}</p>
      ${p.highlights[0] ? `<p class="win">${esc(p.highlights[0])}</p>` : ""}
    </button>`;
  }).join("");

  const row = (p) => {
    const [name] = splitTitle(p.title);
    return `<tr data-open="${p.id}" tabindex="0"><td>${esc(name)}</td><td>${esc(orgName(p.org))}</td><td>${esc(yearsOf(p.org) || "")}</td><td>${esc(p.stack.slice(0, 3).join(", "))}</td></tr>`;
  };
  $("#index tbody").innerHTML = real.filter((p) => !p.featured).map(row).join("");
  $("#index-practice tbody").innerHTML = projects.filter((p) => p.practice).map(row).join("");
  ["#index", "#index-practice"].forEach((t) => $(t).addEventListener("keydown", (e) => { const tr = e.target.closest("tr[data-open]"); if (tr && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(tr.dataset.open); } }));
})();

function openProject(id) {
  const p = projects.find((x) => x.id === id);
  if (!p) return;
  const [name, kind] = splitTitle(p.title);
  const thumbs = p.screens.length > 1 ? `<div class="thumbs">${p.screens.map((s, i) => `<button data-screen="${i}" class="${i ? "" : "on"}" aria-label="${esc(s.label)}">${shot(s, p)}</button>`).join("")}</div>` : "";
  const links = p.links.map((l, i) => `<a class="btn ${i ? "" : "btn-ink"}" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");
  $("#sheet-body").innerHTML = `
    <div class="media" id="media">${p.screens[0] ? shot(p.screens[0], p, true) : ph(p)}</div>${thumbs}
    <div class="body">
      <h4>${esc(name)}</h4>
      <div class="for">${esc(kind ? kind + ". " : "")}${esc(p.org.replace(/ · /g, ", "))}</div>
      <p>${esc(p.summary)}</p>
      ${p.highlights.length ? `<ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      <p class="stack"><b>Built with</b> ${esc(p.stack.join(", "))}</p>
      ${links ? `<div class="acts">${links}</div>` : ""}
    </div>`;
  const dlg = $("#project-sheet");
  dlg.showModal();
  dlg.scrollTop = 0;
  $$(".thumbs button", dlg).forEach((b) => b.addEventListener("click", () => {
    $$(".thumbs button", dlg).forEach((x) => x.classList.toggle("on", x === b));
    $("#media").innerHTML = shot(p.screens[+b.dataset.screen], p, true);
  }));
}

/* ── education ── */
$("#edu").innerHTML = education.map((e) => {
  const g = (e.badge || "").match(/([\d.]+)\s*\/\s*([\d.]+)/);
  return `
  <div class="school">
    <div><h4>${esc(e.school)}</h4><p>${esc(e.degree)}, ${esc(e.period)}. ${esc(e.detail)}</p></div>
    ${g ? `<div class="gpa"><strong>${esc(g[1])}</strong><span>GPA out of ${esc(g[2])}</span></div>` : ""}
  </div>`;
}).join("");

/* ── skills ── */
$("#skills-list").innerHTML = skills.map((g) => `<dt>${esc(g.group)}</dt><dd>${esc(g.items.join(", "))}</dd>`).join("");

/* ── certificates & achievements ── */
$("#wins").innerHTML = highlights.map((h) => `<li><b>${esc(h.title)}</b><span>${esc(h.text)}</span>${h.url ? ` <a href="${esc(h.url)}" target="_blank" rel="noopener">Read the paper</a>` : ""}</li>`).join("");
$("#pro-certs").innerHTML = proCerts.map((c) => `<li><b>${c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.title)}</a>` : esc(c.title)}</b><span>${esc(plain(c.issuer))}, ${esc(c.date)}${c.note ? `. ${esc(plain(c.note))}` : ""}</span></li>`).join("");
$("#community").innerHTML = community.map((c) => `<li><b>${esc(c.title.replace(" — ", ", "))}</b><span>${esc(c.org.replace(/ · /g, ", "))}. ${esc(c.text)}</span></li>`).join("");
$("#cert-count").textContent = `(${certificates.length})`;
$("#shelf").innerHTML = certificates.map((c, i) => `<button data-cert="${i}"><img src="${esc(c.img)}" alt="${esc(c.title)} certificate" loading="lazy" /><b>${esc(plain(c.title))}</b><span>${esc(plain(c.issuer))}, ${esc(c.date)}</span></button>`).join("");

/* ── contact ── */
const mail = $("#mail");
mail.href = `mailto:${profile.email}`;
mail.textContent = profile.email;
const handle = (s) => { const last = s.url.split("/").filter(Boolean).pop(); return s.icon === "linkedin" ? last.replace(/-[a-z0-9]{6,}$/i, "") : last; };
$("#links").innerHTML =
  `<li><button data-copy>Copy email <span>${esc(profile.email)}</span></button></li>` +
  profile.socials.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)} <span>${esc(handle(s))}</span></a></li>`).join("") +
  (profile.cv ? `<li><a href="${esc(profile.cv)}" download="CV - Philip Indra Prayitno.pdf">CV <span>PDF</span></a></li>` : "");
$("[data-copy]").addEventListener("click", copyEmail);
$("#contact-form").action = profile.contactForm;
$("#year").textContent = new Date().getFullYear();

/* ── dialogs ── */
document.addEventListener("click", (e) => {
  const o = e.target.closest("[data-open]");
  if (o) return openProject(o.dataset.open);
  const c = e.target.closest("[data-cert]");
  if (c) {
    const x = certificates[+c.dataset.cert];
    $("#cert-img").src = x.img;
    $("#cert-img").alt = x.title;
    $("#cert-cap").innerHTML = `${esc(plain(x.title))}, ${esc(plain(x.issuer))}, ${esc(x.date)}${x.url ? ` <a href="${esc(x.url)}" target="_blank" rel="noopener">Verify</a>` : ""}`;
    return $("#cert-sheet").showModal();
  }
  if (e.target.closest("[data-close]")) e.target.closest("dialog").close();
  if (e.target.tagName === "DIALOG") e.target.close();
});

/* ── current section in the top bar ── */
const nav = new Map($$(".bar-nav a").map((a) => [a.getAttribute("href").slice(1), a]));
const spy = new IntersectionObserver((en) => en.forEach((x) => { if (x.isIntersecting) nav.forEach((a, id) => a.classList.toggle("on", id === x.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
nav.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

/* ── scroll: page rises over the hero, top bar hides/returns, back-to-top button ── */
const bar = $(".bar"), stage = $("#stage"), page = $("#page"), totop = $("#totop");
let lastY = scrollY, ticking = false;
// A hero taller than the screen (phones) scrolls fully into view before it sticks.
const sizeStage = () => stage.style.setProperty("--stick", `${Math.min(0, innerHeight - stage.offsetHeight)}px`);
const frame = () => {
  ticking = false;
  const y = scrollY, vh = innerHeight, top = page.getBoundingClientRect().top;
  const p = Math.min(1, Math.max(0, 1 - top / vh));
  if (!reduced) {
    stage.style.setProperty("--p", p.toFixed(3));
    page.style.setProperty("--r", `${(28 * (1 - p)).toFixed(1)}px`);
  }
  const barH = bar.offsetHeight;
  bar.classList.toggle("dark", top > barH / 2);
  bar.classList.toggle("solid", y > 8);
  if (Math.abs(y - lastY) > 6) { bar.classList.toggle("hide", y > lastY && y > barH * 2); lastY = y; }
  totop.classList.toggle("show", y > 720);
};
const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", () => { sizeStage(); onScroll(); });
new ResizeObserver(() => { sizeStage(); onScroll(); }).observe(stage);
sizeStage(); frame();
totop.addEventListener("click", () => { scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); bar.classList.remove("hide"); });
})();
