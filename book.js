{
const $ = s => document.querySelector(s), W = 480, H = 680;
const pad = "images/";

/* ── page pieces ── */
const pic = ([n, x, y, w, t, k, d = ""], alt) =>
  `<button class="ob ${k} ${d}" style="left:${x}px;top:${y}px;width:${w}px;--t:${t}deg" aria-label="Enlarge: ${alt}"><img src="${pad + n}.webp" alt="${alt}" draggable="false"></button>`;
const pics = (l, p) => (l || []).map((i, n) => pic(i, `${p.title}, visual ${n + 1}`)).join("");
const px = (n, s, alt = "") => `<img class="px" src="${pad}t-${n}.png" alt="${alt}" style="${s}" draggable="false">`;
const ul = l => `<ul>${l.map(i => `<li>${i}</li>`).join("")}</ul>`;
const h2 = t => `<h2 class="${t.length > 13 ? "long" : ""}">${t}</h2>`;
const link = (o, base) => o.url ? `<a href="${o.url}" target="_blank" rel="noopener">${o.label}</a>` : o.label;

const pages = [];                       // {html, id, label, cls}
const add = (html, label, id, cls = "") => pages.push({ html, label, id, cls });

/* ── cover ── */
add(`<div class="cover"><div class="card"><p>Graphic designer and cybersecurity engineer, Paris</p></div>
  <div class="ph"><div class="ob print clip" style="position:relative;cursor:inherit"><img src="${pad}portrait.webp" alt="Portrait of Tissam" draggable="false"></div></div>
  <div class="veil">${px("tissam", "left:26px;top:34px;width:246px", "Tissam")}${px("portfolio", "left:36px;top:132px;width:326px", "Portfolio")}
  <h1>Graphic designer<br>&amp; cybersecurity engineer</h1></div>
  </div>`, "Portfolio", "cover");

/* ── about ── */
add(`${px("about", "left:26px;top:30px;width:330px", "About")}
  <div class="vellum" style="left:30px;top:172px;width:398px;height:446px;--t:-1.5deg"></div>
  <div class="txt" style="top:196px;left:54px;right:60px">
  <h3 style="margin-top:0">Experience</h3>
  <p><b>Startive</b>, 2025 to present<br>Cloud security engineer, DevSecOps, SaaS builder</p>
  <p style="margin-top:9px"><b>Ninewatt</b>, 2024 to 2025<br>Cloud security and automation engineer</p>
  <h3>Education</h3><p><b>EFREI Paris</b>, 2019 to 2025<br>Master in cybersecurity and cloud</p>
  <h3>Cloud and security</h3><p>Docker, Kubernetes, AWS, Azure, Terraform, Splunk, Prometheus, GitHub</p>
  <h3>Design</h3><p>Figma, After Effects, Photoshop, Notion</p></div>`, "About me", "about");
add(`<div class="snap tape" style="right:44px;top:40px;width:196px;--t:4deg"><img src="${pad}avatar.webp" alt="Drawn portrait of Tissam" draggable="false"><p>TISSAM ’26</p></div>
  
  <div class="txt" style="left:48px;right:38px;top:298px">
  <p style="font-size:15.5px">I’m a freelance graphic and UI/UX designer and a cloud and cybersecurity engineer based in Paris. I design and secure scalable infrastructures, with security built in from the start.</p>
  <p style="font-size:15.5px;margin-top:10px">Alongside engineering, I create SaaS platforms, mobile apps, branding and web interfaces that are clear, useful and carefully finished.</p>
  <h3>Languages</h3><p>French, native. English, fluent.</p>
  <h3>Interests</h3><p>Editing, video games, graphic design</p></div>
  ${px("me", "left:46px;top:98px;width:158px", "Me")}`, "About me", "about-me");

/* ── sections ── */
const contents = (list, big) => `<div class="list ${big ? "big" : ""}">${list.map(p => `<button data-go="${p.id}"><b>${p.title}</b><span>${p.kind}</span></button>`).join("")}</div>`;
const other = (id, t) => `<button class="other" data-go="${id}">${t} →</button>`;
const links = p => p.links ? `<p class="tools links">${p.links.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`).join("")}</p>` : "";
const project = p => {
  if (!p.spread) return add(`${pics(p.images, p)}<div class="txt">${h2(p.title)}<p class="kind">${p.kind}</p><p>${p.text}</p>${links(p)}</div>`, p.title, p.id, "solo");
  add(`<div class="txt">${h2(p.title)}<p class="kind">${p.kind}</p><p>${p.text}</p>${p.did ? `<h3>${p.didTitle || "What I did"}</h3>${ul(p.did)}` : ""}${links(p)}${p.tools ? `<p class="tools">${p.tools}</p>` : ""}</div>
    ${p.note ? `<div class="vellum" style="left:92px;top:500px;width:310px;--t:-2deg"><h3 style="margin-bottom:5px">${p.note[0]}</h3><p>${p.note[1]}</p></div>` : ""}${pics(p.left, p)}`, p.title, p.id);
  add(pics(p.images, p) + (p.steps ? `<ul class="steps">${p.steps.map(s => `<li>${s}</li>`).join("")}</ul>` : "")
    + (p.flow ? `<ul class="flow">${p.flow.map(([a, b]) => `<li><b>${a}</b>${b}</li>`).join("")}</ul>` : ""), p.title, p.id + "-2");
};
add(`${px("design", "left:40px;top:216px;width:380px", "Design")}<p class="kind" style="position:absolute;left:48px;top:400px;width:300px">Branding, interfaces and print. Pick a project or keep turning.</p>`, "Design projects", "design");
add(contents(DESIGN) + other("cyber-list", "Cyber projects"), "Design projects", "design-list");
DESIGN.forEach(project);
if (pages.length % 2 === 0) add("", "Design", "pause");
add(`${px("cyber", "left:52px;top:190px;width:330px", "Cyber")}<p class="kind" style="position:absolute;left:52px;top:408px;width:300px">Pipelines, detection and cloud security, built hands-on.</p>`, "Cyber projects", "cyber");
add(contents(CYBER, 1) + other("design-list", "Design projects"), "Cyber projects", "cyber-list");
CYBER.forEach(project);

/* ── contact ── */
add(`${px("contact", "left:30px;top:200px;width:400px", "Contact")}<p class="kind" style="position:absolute;left:44px;top:352px;width:320px;font-size:20px">Want to start a new project? Let’s work together.</p>`, "Contact", "contact");
add(`<div class="vellum" style="left:56px;top:176px;width:376px;padding:34px 32px;--t:2deg"><h3 style="font-size:23px">Tissam</h3>
  <p style="margin-bottom:16px">Paris</p><p><b>Email</b><br><a href="mailto:${CONTACT.email}">${CONTACT.email}</a></p>
  <p style="margin-top:12px"><b>LinkedIn</b><br>${link(CONTACT.linkedin)}</p><p style="margin-top:12px"><b>GitHub</b><br>${link(CONTACT.github)}</p>
  <p style="margin-top:12px"><b>Discord</b><br>${CONTACT.discord}</p></div>`, "Contact", "contact-card");
add(`<div class="cover">${px("thanks", "left:56px;top:270px;width:368px", "Thank you")}</div>`, "The end", "end");

/* ── build sheets ── */
const N = pages.length / 2, last = N - 1;
const TABS = [["about", "About me", "#f7f2ea", 60], ["design", "Design", "#f3c3cd", 162], ["cyber", "Cyber", "#dcd7cc", 264], ["contact", "Contact", "#a9a4a3", 366]];
const at = id => pages.findIndex(p => p.id === id);
const tabOf = Object.fromEntries(TABS.map(t => [at(t[0]) >> 1, t]));
const face = (i, side) => {
  const p = pages[i], s = i >> 1, outer = i === 0 || i === pages.length - 1, board = s === 0 || s === last, t = tabOf[s];
  return `<div class="face ${side} ${board ? "board" : ""} ${p.cls}">${t ? `<button class="tab" data-go="${t[0]}" style="top:${t[3]}px;--c:${t[2]}">${t[1]}</button>` : ""}
    ${outer ? p.html : `<div class="page"><i class="holes"></i>${p.html}</div>`}</div>`;
};
$("#sheets").innerHTML = Array.from({ length: N }, (_, s) => `<div class="sheet">${face(2 * s, "front")}${face(2 * s + 1, "back")}</div>`).join("");
$("#rings").innerHTML = [73, 335, 597].map(y => `<i style="top:${y - 340}px"></i>`).join("");
const sheets = [...document.querySelectorAll(".sheet")], book = $("#book"), stage = $("#stage");
const keep = new Set([0, last, ...Object.keys(tabOf).map(Number)]);

/* ── state: p = page in view, n = sheets already turned ── */
const FIRST = 1;                        // le carnet s'ouvre sur About me
let p = FIRST, single = false, scale = 1, timers = [];
const turned = q => (q + 1) >> 1;
const zR = i => 10 + N - i, zL = i => 10 + i;
const calm = matchMedia("(prefers-reduced-motion:reduce)");

function place() {
  const n = turned(p), shift = n === 0 ? -.5 : n === N ? .5 : single ? (p % 2 ? .5 : -.5) : 0;
  book.style.transform = `translateX(${shift * W * scale}px) scale(${scale})`;
  book.className = n === 0 ? "closed" : n === N ? "done" : "open";
  $("#prev").disabled = turned(p) <= 1 && !(single && p > FIRST); $("#next").disabled = n === N;
  $("#where").textContent = pages[p].label;
  sheets.forEach((s, i) => { s.children[0].inert = i !== n; s.children[1].inert = i !== n - 1; });
  sheets.forEach((s, i) => { const t = tabOf[i]; if (t) s.children[i < n ? 1 : 0].inert = false; });
}
function settle() {
  const n = turned(p);
  sheets.forEach((s, i) => {
    s.classList.add("now");
    s.style.setProperty("--r", i < n ? "-180deg" : "0deg");
    s.style.zIndex = i < n ? zL(i) : zR(i);
    s.style.visibility = keep.has(i) || (i >= n - 2 && i <= n + 1) ? "" : "hidden";
  });
}
function go(q, from) {
  q = Math.max(FIRST, Math.min(pages.length - 1, q));
  timers.forEach(clearTimeout); timers = [];
  if (from === undefined) settle();
  const a = turned(p), b = turned(q); p = q;
  if (a !== b) {
    const fwd = b > a, ids = [];
    for (let i = fwd ? a : a - 1; fwd ? i < b : i >= b; i += fwd ? 1 : -1) ids.push(i);
    const show = ids.length > 3 ? [ids[0], ids[1], ids.at(-1)] : ids;
    ids.forEach(i => { if (!show.includes(i) && !keep.has(i)) sheets[i].style.visibility = "hidden"; });
    [b - 1, b, b + 1].forEach(i => sheets[i] && (sheets[i].style.visibility = ""));
    book.offsetWidth;
    show.forEach((i, k) => {
      const s = sheets[i], d = k * 110; s.style.visibility = "";
      timers.push(setTimeout(() => { s.classList.remove("now"); s.style.setProperty("--r", fwd ? "-180deg" : "0deg"); }, d));
      timers.push(setTimeout(() => s.style.zIndex = fwd ? zL(i) : zR(i), d + (calm.matches ? 0 : 330)));
    });
    timers.push(setTimeout(settle, calm.matches ? 0 : show.length * 110 + 900));
  }
  place();
  try { history.replaceState(null, "", "#" + pages[p].id); } catch {}
}
const next = () => go(single ? p + 1 : 2 * turned(p) + 1);
const prev = () => go(single ? p - 1 : 2 * turned(p) - 3);
const jump = id => at(id) >= 0 && go(at(id));

function fit() {
  const w = stage.clientWidth, h = stage.clientHeight;
  single = w < 760 || w / h < .95;
  scale = Math.min((h - 44) / H, (w - (single ? 28 : 110)) / (single ? W + 18 : W * 2 + 18), 1.5);
  place();
}

/* ── input ── */
$("#home").onclick = () => jump("about");
$("#next").onclick = next; $("#prev").onclick = prev;
$("#toc").onclick = () => jump(p >= at("cyber") ? "cyber-list" : "design-list");
addEventListener("keydown", e => { if ($("#zoom").open) return; if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); if (e.key === "Home") go(FIRST); });
addEventListener("resize", fit);
addEventListener("hashchange", () => jump(location.hash.slice(1)));

let g = null, moved = false;
stage.addEventListener("pointerdown", e => { if (e.button) return; g = { x: e.clientX, t: e.timeStamp, i: -1 }; moved = false; });
addEventListener("pointermove", e => {
  if (!g) return;
  const dx = e.clientX - g.x;
  if (!moved && Math.abs(dx) > 8) {
    moved = true; g.f = dx < 0; stage.classList.add("drag");
    timers.forEach(clearTimeout); timers = []; settle();
    const n = turned(p);
    if (g.f ? n < N && !(single && p % 2) : n > 1 && !(single && p % 2 === 0 && p)) { g.i = g.f ? n : n - 1; sheets[g.i].style.visibility = ""; }
  }
  if (moved && g.i >= 0) {
    const k = Math.max(0, Math.min(1, (g.f ? -dx : dx) / (W * scale * (single ? .9 : 1.7))));
    g.k = k;
    const turn = g.f ? k : 1 - k;
    sheets[g.i].style.setProperty("--r", -180 * turn + "deg");
    sheets[g.i].style.zIndex = turn > .5 ? zL(g.i) : zR(g.i);
  }
});
const drop = e => {
  if (!g) return;
  const o = g, dx = e.clientX - o.x; g = null; stage.classList.remove("drag");
  if (!moved) return;
  const quick = Math.abs(dx) / (e.timeStamp - o.t) > .35 && Math.abs(dx) > 24, far = o.i >= 0 ? o.k > .3 : Math.abs(dx) > 50;
  if (e.type !== "pointercancel" && (quick || far) && (o.f ? dx < 0 : dx > 0)) {
    const n = turned(p);
    go(single ? p + (o.f ? 1 : -1) : o.f ? 2 * n + 1 : Math.max(0, 2 * n - 3), 1);
  } else if (o.i >= 0) { const s = sheets[o.i]; s.classList.remove("now"); s.style.setProperty("--r", o.f ? "0deg" : "-180deg"); timers.push(setTimeout(settle, 900)); }
};
addEventListener("pointerup", drop); addEventListener("pointercancel", drop);
stage.addEventListener("click", e => {
  if (moved) { moved = false; e.preventDefault(); return; }
  const t = e.target.closest("[data-go]"); if (t) return jump(t.dataset.go);
  if (e.target.closest("a")) return;
  const im = e.target.closest("button.ob img, button.ob"); if (im) { const i = im.closest(".ob").querySelector("img"), z = $("#zoom"); z.firstElementChild.src = i.src; z.firstElementChild.alt = i.alt; return z.showModal(); }
  const r = book.getBoundingClientRect(), mid = single ? stage.clientWidth / 2 : r.left;
  if (turned(p) === 0 || (turned(p) < N && e.clientX > mid)) next(); else prev();
});
$("#zoom").onclick = () => $("#zoom").close();

$("#mail").textContent = CONTACT.email;
const s0 = at(location.hash.slice(1)); if (s0 > 0) { p = s0; $("#carnet").scrollIntoView({ behavior: "instant" }); }
settle(); book.style.transition = "none"; fit(); book.offsetWidth; book.style.transition = "";
}
