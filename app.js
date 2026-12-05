/* Referee Rules Trainer: single-page app, no build step, works offline. */
(function () {
  "use strict";

  const C = window.CONFIG;
  const SECTIONS = window.GUIDE.sections;
  const QUESTIONS = window.QUESTIONS.map((q, i) => Object.assign({ id: "q" + i }, q));
  const STORE_KEY = "refTrainer.v1";
  const app = document.getElementById("app");

  // ---------------------------------------------------------------- storage
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) { /* ignore */ }
    return { current: null, profiles: {} };
  }
  let db = load();
  function save() { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }

  function newProfile(name) {
    const id = "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    db.profiles[id] = {
      id, name, created: new Date().toISOString(),
      studied: {},          // sectionId -> ISO date
      quizzes: {},          // sectionId -> { best, last, attempts }
      tests: [],            // [{ date, score, total, pct, passed }]
      certificate: null,    // { id, date, pct }
      missed: {},           // questionId -> times missed (for review)
    };
    db.current = id;
    save();
    return db.profiles[id];
  }
  function me() { return db.current ? db.profiles[db.current] : null; }

  // ---------------------------------------------------------------- helpers
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pct = (x) => Math.round(x * 100) + "%";
  const fmtDate = (iso) => new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  const sectionById = (id) => SECTIONS.find((s) => s.id === id);
  const questionsFor = (id) => QUESTIONS.filter((q) => q.s === id);
  const tagLabel = { general: "General", nogi: "No-Gi", gi: "Gi" };

  function progress(p) {
    const total = SECTIONS.length;
    const studied = SECTIONS.filter((s) => p.studied[s.id]).length;
    const passed = SECTIONS.filter((s) => (p.quizzes[s.id] || {}).best >= C.sectionPassMark).length;
    const best = p.tests.reduce((m, t) => Math.max(m, t.pct), 0);
    return { total, studied, passed, best, ready: !C.requireSectionsBeforeTest || passed === total };
  }

  function setTab(name) {
    document.querySelectorAll(".tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.tab === name));
    const p = me();
    document.getElementById("who").textContent = p ? p.name : "";
  }
  function render(html, tab) {
    app.innerHTML = html;
    setTab(tab);
    window.scrollTo(0, 0);
  }

  // ---------------------------------------------------------------- views
  function viewWelcome() {
    render(`
      <section class="card hero">
        <h1>Welcome, referee</h1>
        <p>Study every NAGA rule section, practise with quizzes, then take the Apprentice Referee test.
           Your progress is saved on this phone.</p>
        <form id="nameForm" class="stack">
          <label for="name">Your name (as it should appear on your certificate)</label>
          <input id="name" required maxlength="60" autocomplete="name" placeholder="First and last name">
          <button class="btn primary" type="submit">Start</button>
        </form>
      </section>
      ${disclaimer()}`, "home");
    document.getElementById("nameForm").onsubmit = (e) => {
      e.preventDefault();
      const n = document.getElementById("name").value.trim();
      if (n) { newProfile(n); location.hash = "#/"; route(); }
    };
  }

  function viewHome() {
    const p = me();
    const g = progress(p);
    const next = SECTIONS.find((s) => !p.studied[s.id]) || SECTIONS.find((s) => (p.quizzes[s.id] || {}).best < C.sectionPassMark || !p.quizzes[s.id]);
    render(`
      <section class="card">
        <h1>Hi, ${esc(p.name)}</h1>
        ${p.certificate ? `<p class="badge ok">Certified ${esc(C.certificateTitle)} · ${fmtDate(p.certificate.date)}</p>` : ""}
        <div class="meters">
          ${meter("Sections studied", g.studied, g.total)}
          ${meter("Section quizzes passed", g.passed, g.total)}
          ${meter("Best test score", Math.round(g.best * 100), 100, "%")}
        </div>
        ${next ? `<a class="btn primary block" href="#/section/${next.id}">Continue: ${esc(next.title)}</a>`
               : `<a class="btn primary block" href="#/test">Take the ${esc(C.certificateTitle)} test</a>`}
      </section>
      <section class="grid2">
        <a class="tile" href="#/study"><b>Study</b><span>All ${g.total} rule sections</span></a>
        <a class="tile" href="#/search"><b>Lookup</b><span>Search any rule fast</span></a>
        <a class="tile" href="#/review"><b>Review</b><span>Questions you missed</span></a>
        <a class="tile wide" href="#/cheat"><b>Cheat sheets</b><span>Kids · Teens · Adults on one page each</span></a>
        <a class="tile" href="#/test"><b>Test</b><span>${C.testQuestionCount} questions · pass ${pct(C.testPassMark)}</span></a>
      </section>
      ${p.certificate ? `<a class="btn block" href="#/certificate">View certificate</a>` : ""}
      ${disclaimer()}`, "home");
  }

  function meter(label, val, max, unit) {
    const w = max ? Math.round((val / max) * 100) : 0;
    return `<div class="meter"><div class="meter-top"><span>${label}</span><b>${val}${unit || ""}${unit ? "" : " / " + max}</b></div>
      <div class="bar"><i style="width:${w}%"></i></div></div>`;
  }

  function disclaimer() {
    return `<p class="fine">Unofficial study aid, summarised from the NAGA Rules (2023) and NAGA's divisions list.
      The <a href="${C.officialRulesUrl}" target="_blank" rel="noopener">official NAGA rules</a> always take priority.</p>`;
  }

  function viewStudy() {
    const p = me();
    const groups = ["general", "nogi", "gi"];
    render(`
      <h1>Study</h1>
      <p class="muted">Read each section, mark it studied, then pass its quiz (${pct(C.sectionPassMark)}).</p>
      ${groups.map((g) => `
        <h2 class="group">${tagLabel[g]}</h2>
        <ul class="list">
          ${SECTIONS.filter((s) => s.tag === g).map((s) => {
            const q = p.quizzes[s.id];
            const passed = q && q.best >= C.sectionPassMark;
            return `<li><a href="#/section/${s.id}">
              <span class="dot ${passed ? "ok" : p.studied[s.id] ? "half" : ""}"></span>
              <span class="grow">${esc(s.title)}</span>
              <small>${q ? "Quiz " + pct(q.best) : p.studied[s.id] ? "Studied" : ""}</small></a></li>`;
          }).join("")}
        </ul>`).join("")}
      ${disclaimer()}`, "study");
  }

  function renderBlocks(blocks) {
    return blocks.map((b) => {
      const check = b.check ? ' <span class="check" title="Confirm against the official rules">check</span>' : "";
      if (b.type === "list") return `<ul class="rules">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
      if (b.type === "steps") return `<ol class="rules">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ol>`;
      if (b.type === "callout") return `<div class="callout">${esc(b.text)}${check}</div>`;
      if (b.type === "table") return table(b.head, b.rows);
      if (b.type === "sub") return `<h3>${esc(b.title)}</h3>
        ${b.table ? table(b.table.head, b.table.rows) : ""}
        ${b.items ? `<ul class="rules">${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
        ${b.note ? `<div class="callout">${esc(b.note)}</div>` : ""}`;
      return "";
    }).join("");
  }
  function table(head, rows) {
    const cell = (c) => {
      const t = esc(c);
      if (/^No\b/.test(c)) return `<td class="no">${t}</td>`;
      if (/^Yes\b/.test(c)) return `<td class="yes">${t}</td>`;
      return `<td>${t}</td>`;
    };
    return `<div class="tablewrap"><table><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : cell(c))).join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function viewSection(id) {
    const s = sectionById(id);
    if (!s) return viewStudy();
    const p = me();
    const idx = SECTIONS.indexOf(s);
    const prev = SECTIONS[idx - 1], next = SECTIONS[idx + 1];
    const q = p.quizzes[s.id];
    const n = questionsFor(s.id).length;
    render(`
      <a class="back" href="#/study">‹ All sections</a>
      <article class="card">
        <p class="tag ${s.tag}">${tagLabel[s.tag]} · Rulebook p. ${esc(s.pages)}</p>
        <h1>${esc(s.title)}</h1>
        ${renderBlocks(s.blocks)}
      </article>
      <div class="actions">
        <button class="btn ${p.studied[s.id] ? "" : "primary"}" id="mark">${p.studied[s.id] ? "Studied ✓" : "Mark as studied"}</button>
        <a class="btn primary" href="#/quiz/${s.id}">Section quiz (${n})${q ? " · best " + pct(q.best) : ""}</a>
      </div>
      <div class="pager">
        ${prev ? `<a href="#/section/${prev.id}">‹ ${esc(prev.title)}</a>` : "<span></span>"}
        ${next ? `<a href="#/section/${next.id}">${esc(next.title)} ›</a>` : "<span></span>"}
      </div>`, "study");
    document.getElementById("mark").onclick = () => {
      if (!p.studied[s.id]) { p.studied[s.id] = new Date().toISOString(); save(); }
      viewSection(id);
    };
  }

  // ---------------------------------------------------------------- cheat sheets
  function viewCheat(id) {
    const sheets = window.CHEATSHEETS || [];
    const sh = sheets.find((c) => c.id === id) || sheets[0];
    const box = (b) => `<div class="cbox ${b.good ? "good" : b.bad ? "badbox" : ""}">
        <h3>${esc(b.title)}</h3>
        ${b.table ? table(b.table.head, b.table.rows) : ""}
        ${b.items ? `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
        ${b.note ? `<p class="cnote">${esc(b.note)}</p>` : ""}</div>`;
    render(`
      <div class="segs noprint">${sheets.map((c) => `<a href="#/cheat/${c.id}" class="${c.id === sh.id ? "on" : ""}">${esc(c.title)}</a>`).join("")}</div>
      <article class="sheet">
        <h1>${esc(sh.title)} cheat sheet <small>${esc(sh.subtitle)}</small></h1>
        <div class="cgrid">${sh.boxes.map(box).join("")}</div>
        <p class="fine">Quick summary only. Unofficial; the official NAGA rules take priority.</p>
      </article>
      <div class="actions noprint"><button class="btn primary" id="print">Print or save as PDF</button></div>`, "search");
    document.getElementById("print").onclick = () => window.print();
  }

  // ---------------------------------------------------------------- search
  function searchIndex() {
    const out = [];
    SECTIONS.forEach((s) => {
      const push = (text, sub) => out.push({ s, text, sub });
      s.blocks.forEach((b) => {
        if (b.items) b.items.forEach((t) => push(t, b.title));
        if (b.text) push(b.text);
        if (b.note) push(b.note, b.title);
        const t = b.type === "table" ? b : b.table;
        if (t) t.rows.forEach((r) => push(r.map((c, i) => (i === 0 ? c : t.head[i] + ": " + c)).join(" · "), b.title));
      });
    });
    return out;
  }
  let INDEX = null;
  function viewSearch(qs) {
    INDEX = INDEX || searchIndex();
    render(`
      <h1>Rule lookup</h1>
      <div class="sheetlinks">${(window.CHEATSHEETS || []).map((c) => `<a class="btn" href="#/cheat/${c.id}">${esc(c.title)} sheet</a>`).join("")}</div>
      <input id="q" type="search" placeholder="e.g. heel hook, blood, overtime, knee on belly" value="${esc(qs || "")}" autocomplete="off">
      <div class="chips">
        ${["heel hook", "stalling", "guillotine", "blood", "overtime", "advantage", "jumping guard", "blue belt"].map((c) => `<button class="chip" data-q="${c}">${c}</button>`).join("")}
      </div>
      <div id="results"></div>`, "search");
    const input = document.getElementById("q");
    const run = () => {
      const terms = input.value.toLowerCase().split(/\s+/).filter(Boolean);
      const box = document.getElementById("results");
      if (!terms.length) { box.innerHTML = `<p class="muted">Type a technique, position or situation.</p>`; return; }
      const hits = INDEX.filter((r) => terms.every((t) => (r.text + " " + r.s.title + " " + (r.sub || "")).toLowerCase().includes(t))).slice(0, 60);
      box.innerHTML = hits.length ? `<ul class="hits">${hits.map((h) => `<li><a href="#/section/${h.s.id}">
          <small class="tag ${h.s.tag}">${tagLabel[h.s.tag]} · ${esc(h.s.title)}${h.sub ? " · " + esc(h.sub) : ""}</small>
          <span>${highlight(h.text, terms)}</span></a></li>`).join("")}</ul>`
        : `<p class="muted">No matches. Try fewer words.</p>`;
    };
    input.oninput = run;
    document.querySelectorAll(".chip").forEach((b) => (b.onclick = () => { input.value = b.dataset.q; run(); }));
    run();
    if (!qs) input.focus();
  }
  function highlight(text, terms) {
    let h = esc(text);
    terms.forEach((t) => { h = h.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>"); });
    return h;
  }

  // ---------------------------------------------------------------- quiz engine
  let session = null; // { mode, sectionId, items:[{q, order}], i, answers:[] }

  function prepare(qs) {
    return qs.map((q) => ({ q, order: shuffle(q.o.map((_, i) => i)) }));
  }

  function startQuiz(sectionId) {
    session = { mode: "quiz", sectionId, items: prepare(shuffle(questionsFor(sectionId))), i: 0, answers: [] };
    viewQuestion();
  }
  function startReview() {
    const p = me();
    const ids = Object.keys(p.missed).filter((k) => p.missed[k] > 0);
    const qs = QUESTIONS.filter((q) => ids.includes(q.id));
    if (!qs.length) return render(`<h1>Review</h1><div class="card"><p>No missed questions to review yet. Nice work.</p>
      <a class="btn primary" href="#/study">Back to study</a></div>`, "home");
    session = { mode: "review", items: prepare(shuffle(qs).slice(0, 20)), i: 0, answers: [] };
    viewQuestion();
  }
  function startTest() {
    // At least one question from every section, then fill the rest at random.
    const picked = [];
    shuffle(SECTIONS).forEach((s) => { const q = shuffle(questionsFor(s.id))[0]; if (q) picked.push(q); });
    const rest = shuffle(QUESTIONS.filter((q) => !picked.includes(q)));
    const all = shuffle(picked.slice(0, C.testQuestionCount).concat(rest.slice(0, Math.max(0, C.testQuestionCount - picked.length))));
    session = { mode: "test", items: prepare(all), i: 0, answers: [], started: new Date().toISOString() };
    viewQuestion();
  }

  function viewQuestion() {
    const s = session;
    const it = s.items[s.i];
    const answered = s.answers[s.i] !== undefined;
    const feedback = answered; // every mode shows the result (and the rule if missed) before moving on
    const missed = answered && s.answers[s.i] !== it.q.a;
    const sec = sectionById(it.q.s);
    const title = s.mode === "test" ? C.certificateTitle + " test" : s.mode === "review" ? "Review" : sectionById(s.sectionId).title;
    render(`
      <div class="qhead"><span>${esc(title)}</span><span>${s.i + 1} / ${s.items.length}</span></div>
      <div class="bar thin"><i style="width:${Math.round((s.i / s.items.length) * 100)}%"></i></div>
      <section class="card">
        <h2 class="question">${esc(it.q.q)}</h2>
        <div class="options">
          ${it.order.map((oi) => {
            let cls = "";
            if (feedback) { if (oi === it.q.a) cls = "right"; else if (oi === s.answers[s.i]) cls = "wrong"; }
            else if (answered && oi === s.answers[s.i]) cls = "chosen";
            return `<button class="opt ${cls}" data-i="${oi}" ${feedback ? "disabled" : ""}>${esc(it.q.o[oi])}</button>`;
          }).join("")}
        </div>
        ${feedback && !missed ? `<div class="explain ok"><b>Correct.</b> ${esc(it.q.e)}</div>` : ""}
        ${missed ? `<div class="explain bad">
            <b>Missed. This counts as a wrong answer.</b>
            <p class="rulebox-label">The rule</p>
            <blockquote class="rulebox">${esc(it.q.r || it.q.e)}</blockquote>
            <p class="rule-src">${esc(sec.title)} · Rulebook p. ${esc(sec.pages)}</p>
            ${it.q.r && it.q.r !== it.q.e ? `<p>${esc(it.q.e)}</p>` : ""}
            <details class="fullrule"><summary>Show the whole section</summary>${renderBlocks(sec.blocks)}</details>
          </div>` : ""}
      </section>
      <div class="actions">
        ${s.mode === "test" ? `<button class="btn" id="quit">Quit test</button>` : `<button class="btn" id="quit">Stop</button>`}
        ${feedback ? `<button class="btn primary" id="next">${s.i + 1 === s.items.length ? "Finish" : "Next question"}</button>` : ""}
      </div>`, s.mode === "test" ? "test" : "study");
    if (missed) document.querySelector(".explain").scrollIntoView({ block: "start" });

    document.querySelectorAll(".opt").forEach((b) => (b.onclick = () => {
      s.answers[s.i] = Number(b.dataset.i);
      viewQuestion();
    }));
    const next = document.getElementById("next");
    if (next) next.onclick = () => { if (s.i + 1 < s.items.length) { s.i++; viewQuestion(); } else finish(); };
    document.getElementById("quit").onclick = () => {
      if (s.mode === "test" && !confirmInline()) return;
      session = null; location.hash = s.mode === "quiz" ? "#/section/" + s.sectionId : "#/"; route();
    };
  }
  function confirmInline() {
    const b = document.getElementById("quit");
    if (b.dataset.armed) return true;
    b.dataset.armed = "1"; b.textContent = "Tap again to quit (attempt not saved)";
    return false;
  }

  function finish() {
    const s = session, p = me();
    let right = 0;
    s.items.forEach((it, i) => {
      const ok = s.answers[i] === it.q.a;
      if (ok) right++;
      p.missed[it.q.id] = ok ? Math.max(0, (p.missed[it.q.id] || 0) - 1) : (p.missed[it.q.id] || 0) + 1;
    });
    const score = right / s.items.length;
    let passed = false, newCert = false;
    if (s.mode === "quiz") {
      const prev = p.quizzes[s.sectionId] || { best: 0, attempts: 0 };
      p.quizzes[s.sectionId] = { best: Math.max(prev.best, score), last: score, attempts: prev.attempts + 1, date: new Date().toISOString() };
      if (!p.studied[s.sectionId]) p.studied[s.sectionId] = new Date().toISOString();
      passed = score >= C.sectionPassMark;
    } else if (s.mode === "test") {
      passed = score >= C.testPassMark;
      p.tests.push({ date: new Date().toISOString(), score: right, total: s.items.length, pct: score, passed });
      if (passed && (!p.certificate || score > p.certificate.pct)) {
        newCert = !p.certificate;
        p.certificate = {
          id: (p.certificate && p.certificate.id) || "AR-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
          date: (p.certificate && p.certificate.date) || new Date().toISOString(),
          pct: score,
        };
      }
    }
    save();
    viewResults(s, right, score, passed, newCert);
    session = null;
  }

  function viewResults(s, right, score, passed, newCert) {
    const wrong = s.items.map((it, i) => ({ it, a: s.answers[i] })).filter((x) => x.a !== x.it.q.a);
    const mark = s.mode === "test" ? C.testPassMark : C.sectionPassMark;
    render(`
      <section class="card center">
        <p class="big ${passed ? "ok" : "bad"}">${pct(score)}</p>
        <p>${right} of ${s.items.length} correct${s.mode !== "review" ? ` · pass mark ${pct(mark)}` : ""}</p>
        ${s.mode === "test" ? (passed
            ? `<h2>You passed${newCert ? "! You are now a certified " + esc(C.certificateTitle) : ""}.</h2><a class="btn primary" href="#/certificate">View certificate</a>`
            : `<h2>Not this time.</h2><p class="muted">Review the questions below, study those sections, and try again.</p>`)
          : s.mode === "quiz" ? (passed ? `<h2>Section passed</h2>` : `<h2>Keep going</h2><p class="muted">Re-read the section and try again.</p>`) : ""}
      </section>
      ${wrong.length ? `<h2>Questions to review</h2>
        <ul class="review">${wrong.map((x) => `<li>
          <b>${esc(x.it.q.q)}</b>
          <span class="no">Your answer: ${x.a === undefined ? "none" : esc(x.it.q.o[x.a])}</span>
          <span class="yes">Correct: ${esc(x.it.q.o[x.it.q.a])}</span>
          <small>${esc(x.it.q.e)} <a href="#/section/${x.it.q.s}">Read the rule</a></small></li>`).join("")}</ul>` : ""}
      <div class="actions">
        ${s.mode === "quiz" ? `<a class="btn" href="#/section/${s.sectionId}">Back to section</a><a class="btn primary" href="#/study">All sections</a>`
          : `<a class="btn primary" href="#/">Home</a>`}
      </div>`, s.mode === "test" ? "test" : "study");
  }

  function viewTestIntro() {
    const p = me();
    const g = progress(p);
    const history = p.tests.slice().reverse();
    const locked = !g.ready;
    const todo = SECTIONS.filter((s) => !((p.quizzes[s.id] || {}).best >= C.sectionPassMark));
    render(`
      <h1>${esc(C.certificateTitle)} test</h1>
      <section class="card">
        <ul class="rules">
          <li>${C.testQuestionCount} questions drawn at random, covering every rule section.</li>
          <li>You need ${pct(C.testPassMark)} to pass.</li>
          <li>If you miss a question you will see the rule straight away, then carry on. It still counts as missed.</li>
          <li>You can retake the test as often as you like.</li>
        </ul>
        ${locked ? `<div class="callout">Pass every section quiz first. Still to do (${todo.length}):</div>
            <ul class="list">${todo.map((s) => `<li><a href="#/section/${s.id}"><span class="grow">${esc(s.title)}</span><small>${(p.quizzes[s.id] ? "best " + pct(p.quizzes[s.id].best) : "not started")}</small></a></li>`).join("")}</ul>`
          : `<button class="btn primary block" id="go">Start test</button>`}
      </section>
      ${history.length ? `<h2>Your attempts</h2><ul class="list">${history.map((t) => `<li><span class="grow">${fmtDate(t.date)}</span>
          <b class="${t.passed ? "ok" : "bad"}">${pct(t.pct)} ${t.passed ? "Pass" : "Fail"}</b></li>`).join("")}</ul>` : ""}
      ${p.certificate ? `<a class="btn block" href="#/certificate">View certificate</a>` : ""}`, "test");
    const go = document.getElementById("go");
    if (go) go.onclick = startTest;
  }

  function viewCertificate() {
    const p = me();
    if (!p.certificate) { location.hash = "#/test"; return; }
    const c = p.certificate;
    render(`
      <div class="cert" id="cert">
        <p class="cert-kicker">Certificate of completion</p>
        <h1>${esc(C.certificateTitle)}</h1>
        <p>This certifies that</p>
        <p class="cert-name">${esc(p.name)}</p>
        <p>has passed the ${esc(C.certificateTitle)} rules test with a score of <b>${pct(c.pct)}</b>.</p>
        <p class="cert-meta">Date: ${fmtDate(c.date)} · Certificate ID: ${esc(c.id)}</p>
        <p class="fine">Issued by the Referee Rules Trainer study app. Not an official NAGA document.</p>
      </div>
      <div class="actions noprint">
        <button class="btn primary" onclick="window.print()">Print or save as PDF</button>
        <a class="btn" href="#/">Home</a>
      </div>`, "test");
  }

  function viewProfiles() {
    const list = Object.values(db.profiles);
    render(`
      <h1>Referees on this phone</h1>
      <p class="muted">Each person keeps their own progress. Share a phone at events by switching here.</p>
      <ul class="list">${list.map((p) => {
        const g = progress(p);
        return `<li><button class="linkish grow" data-use="${p.id}">${esc(p.name)} ${p.id === db.current ? "<small>(current)</small>" : ""}</button>
          <small>${g.passed}/${g.total} sections${p.certificate ? " · certified" : ""}</small></li>`;
      }).join("")}</ul>
      <form id="add" class="row"><input id="newname" placeholder="Add another referee" maxlength="60" required><button class="btn">Add</button></form>
      <h2>Back up or move progress</h2>
      <p class="muted">Progress lives on this phone only. Export a backup file to keep it safe or move to a new phone.</p>
      <div class="actions">
        <button class="btn" id="export">Export backup</button>
        <label class="btn">Import backup<input type="file" id="import" accept="application/json" hidden></label>
      </div>
      ${me() ? `<h2>Danger zone</h2><button class="btn danger" id="del">Delete ${esc(me().name)}'s progress</button>` : ""}`, "home");

    document.querySelectorAll("[data-use]").forEach((b) => (b.onclick = () => { db.current = b.dataset.use; save(); location.hash = "#/"; route(); }));
    document.getElementById("add").onsubmit = (e) => { e.preventDefault(); const n = document.getElementById("newname").value.trim(); if (n) { newProfile(n); location.hash = "#/"; route(); } };
    document.getElementById("export").onclick = () => {
      const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "referee-trainer-backup-" + new Date().toISOString().slice(0, 10) + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    };
    document.getElementById("import").onchange = (e) => {
      const f = e.target.files[0];
      if (!f) return;
      f.text().then((t) => {
        const data = JSON.parse(t);
        if (!data || typeof data.profiles !== "object") throw new Error("bad file");
        Object.assign(db.profiles, data.profiles);
        if (!db.current) db.current = data.current || Object.keys(db.profiles)[0];
        save(); viewProfiles();
      }).catch(() => alert("That file is not a Referee Trainer backup."));
    };
    const del = document.getElementById("del");
    if (del) del.onclick = () => {
      if (!del.dataset.armed) { del.dataset.armed = "1"; del.textContent = "Tap again to permanently delete"; return; }
      delete db.profiles[db.current];
      db.current = Object.keys(db.profiles)[0] || null;
      save(); location.hash = "#/"; route();
    };
  }

  // ---------------------------------------------------------------- router
  function route() {
    const h = location.hash.replace(/^#\/?/, "");
    const [view, arg] = h.split("/");
    if (!me()) {
      if (view === "profiles" && Object.keys(db.profiles).length) return viewProfiles();
      return viewWelcome();
    }
    if (session && view !== "run") session = null;
    switch (view) {
      case "": return viewHome();
      case "study": return viewStudy();
      case "section": return viewSection(arg);
      case "quiz": return startQuiz(arg);
      case "review": return startReview();
      case "cheat": return viewCheat(arg);
      case "search": return viewSearch(arg ? decodeURIComponent(arg) : "");
      case "test": return viewTestIntro();
      case "certificate": return viewCertificate();
      case "profiles": return viewProfiles();
      default: return viewHome();
    }
  }
  window.addEventListener("hashchange", route);
  route();

  // ---------------------------------------------------------------- offline
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
})();
