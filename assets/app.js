(function () {
  const K = window.KIT;
  const $app = document.getElementById("app");
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("srh." + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem("srh." + k, JSON.stringify(v)); }
  };
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const drive = id => `https://drive.google.com/file/d/${id}/view`;
  const att = id => K.attitudes.find(a => a.id === id);
  const badge = id => { const a = att(id); return a ? `<span class="badge" style="background:${a.color}">${a.name}</span>` : ""; };

  let pref = store.get("pref", { audience: null, mode: null });

  // ---------- Views ----------
  function home() {
    if (!pref.audience || !pref.mode) return onboarding();
    const a = K.audiences.find(x => x.id === pref.audience);
    return `
      <div class="card">
        <p class="muted small">Your next session</p>
        <h1>${esc(a.name)} &middot; ${pref.mode === "online" ? "Online" : "Face-to-face"}</h1>
        <p>60 minutes on two skills: <b>Identify</b> (pause and check before acting) and <b>Respond &amp; Report</b> (the first five minutes after a scam).</p>
        <div class="row">
          <a class="btn" href="${drive(a.decks[pref.mode])}" target="_blank" rel="noopener">Open your deck</a>
          <a class="btn alt" href="#/run">Run of show</a>
          <a class="btn alt" href="#/checklist">Pre-session checklist</a>
          <button class="btn alt" data-act="reset">Change session</button>
        </div>
        <p class="small muted">Audience tip: ${esc(a.tip)}</p>
      </div>
      <h2>The four Kontra Scam Attitudes</h2>
      <div class="grid g4">${K.attitudes.map(x => `
        <div class="att" style="background:${x.color}">
          <h3>${x.name}</h3>
          <ul>${x.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
          <em>${esc(x.line)}</em>
        </div>`).join("")}</div>
      <div class="card" style="margin-top:16px">
        <h2>Session at a glance</h2>
        ${timeline()}
      </div>`;
  }

  function onboarding() {
    const step = pref.audience ? 2 : 1;
    return `
      <div class="card" style="max-width:680px;margin:30px auto">
        <p class="muted small">Step ${step} of 2</p>
        <h1>Mabuhay, Master Trainer!</h1>
        <p>Tell the hub about your next Express Training and it will line up the right deck, script and checklist.</p>
        <p class="warn">New to the kit? Start with the <a href="#/study">Study path</a>: videos, script, deck and a practice run.</p>
        <h3 style="margin-top:18px">Who is your audience?</h3>
        <div class="seg">${K.audiences.map(a => `<button data-aud="${a.id}" class="${pref.audience === a.id ? "on" : ""}">${a.name}</button>`).join("")}</div>
        <h3 style="margin-top:18px">How will you run it?</h3>
        <div class="seg">
          <button data-mode="online" class="${pref.mode === "online" ? "on" : ""}">Online (Zoom / Meet)</button>
          <button data-mode="f2f" class="${pref.mode === "f2f" ? "on" : ""}">Face-to-face</button>
        </div>
        <div class="row" style="margin-top:22px">
          <button class="btn" data-act="go" ${pref.audience && pref.mode ? "" : "disabled"}>Open my session</button>
        </div>
      </div>`;
  }

  function timeline() {
    const colors = ["#14324f", "#3a86c8", "#5aa2dc", "#f2a541", "#2f9e6b", "#f2a541", "#e0563b", "#14324f"];
    return `<div class="bar">${K.parts.map((p, i) => `<span title="${esc(p.name)} ${p.min} min" style="width:${p.min / 60 * 100}%;background:${colors[i]}"></span>`).join("")}</div>
      <table style="margin-top:10px"><tr><th>Part</th><th>Slides</th><th>Time</th></tr>
      ${K.parts.map(p => `<tr><td>${esc(p.name)}</td><td>${p.slides}</td><td>${p.min} min</td></tr>`).join("")}</table>`;
  }

  function kit() {
    return `
      <h1>Session kit</h1>
      <p class="muted">Shared files are view-only. Open your deck, then File &gt; Make a copy before editing or presenting.</p>
      <div class="card">
        <h2>Decks</h2>
        <table><tr><th>Audience</th><th>Online (47 slides)</th><th>Face-to-face (49 slides)</th></tr>
        ${K.audiences.map(a => `<tr${a.id === pref.audience ? ' style="background:#f3f8ff"' : ""}><td><b>${a.name}</b></td>
          <td><a href="${drive(a.decks.online)}" target="_blank" rel="noopener">Open deck</a></td>
          <td><a href="${drive(a.decks.f2f)}" target="_blank" rel="noopener">Open deck</a></td></tr>`).join("")}
        </table>
        <p class="small"><a href="${K.script}" target="_blank" rel="noopener">Facilitator script (Taglish, DOCX)</a> &middot;
        <a href="${K.folder}" target="_blank" rel="noopener">Whole kit folder</a></p>
      </div>
      <div class="card">
        <h2>Worksheets and cards (optional)</h2>
        <table><tr><th>Material</th><th>When</th><th></th></tr>
        ${K.printables.map(p => `<tr><td>${esc(p.name)}</td><td>${esc(p.use)}</td><td><a href="${drive(p.id)}" target="_blank" rel="noopener">Open PDF</a></td></tr>`).join("")}
        </table>
      </div>
      <div class="card">
        <h2>Links to paste</h2>
        <table><tr><th>Link</th><th>When</th><th></th></tr>
        ${K.links.map(l => `<tr><td>${esc(l.name)}</td><td>${esc(l.when)}</td><td>${l.url ? `<a href="${l.url}" target="_blank" rel="noopener">Open</a> <button class="btn alt small" data-copy="${l.url}">Copy</button>` : '<span class="muted small">Waiting for SmartCT</span>'}</td></tr>`).join("")}
        </table>
      </div>`;
  }

  function run() {
    const f2f = pref.mode === "f2f";
    return `
      <div class="row" style="justify-content:space-between">
        <div><h1>Run of show</h1><p class="muted">Online slide numbers. ${f2f ? "Face-to-face notes shown in blue." : ""} SAY lines are a starting point; use your own words.</p></div>
        <div class="card no-print" style="margin:0;text-align:center;min-width:200px">
          <div class="timer" id="t">60:00</div>
          <div class="row" style="justify-content:center;margin:6px 0 0">
            <button class="btn" data-act="tstart">Start</button><button class="btn alt" data-act="treset">Reset</button>
          </div>
        </div>
      </div>
      <div class="card"><b>Short on time?</b><ul>${K.shortOnTime.map(s => `<li>${esc(s)}</li>`).join("")}</ul></div>
      ${K.parts.map((p, i) => `
        <div class="card part">
          <div class="part-head" data-toggle="${i}"><h2>${esc(p.name)}</h2><span class="muted">Slides ${p.slides} &middot; ${p.min} min</span></div>
          <div id="p${i}">
          ${p.items.map(it => `
            <div class="slide"><div class="n">${it.s}</div><div>
              <div><b>${esc(it.t)}</b> ${it.badge ? badge(it.badge) : ""}</div>
              ${it.say ? `<p class="cue"><b>SAY</b> ${esc(it.say)}</p>` : ""}
              ${it.ask ? `<p class="cue"><b>ASK</b> ${esc(it.ask)}</p>` : ""}
              ${it.note ? `<p class="cue"><b>NOTE</b> ${esc(it.note)}</p>` : ""}
              ${f2f && it.f2f ? `<div class="f2f">Face-to-face: ${esc(it.f2f)}</div>` : ""}
              ${it.warn ? `<div class="warn">${esc(it.warn)}</div>` : ""}
            </div></div>`).join("")}
          </div>
        </div>`).join("")}`;
  }

  function keys() {
    const pile = (cls, title, ids) => ids ? `<div class="card pile ${cls}"><h3>${title}</h3><ol>${ids.map(n => `<li value="${n}">${esc(K.cards[n])}</li>`).join("")}</ol></div>` : "";
    return `
      <h1>Answer keys</h1>
      <div class="card">
        <h2>Spot the Red Flags</h2>
        <p class="muted small">Set A has obvious red flags. Set B is harder: no typos. Sort answers into "what the message looks like" vs "what it asks me to do".</p>
        <div class="grid g2">${K.redFlags.map(r => `<div><h3>${r.id} &middot; ${esc(r.title)}</h3><ul>${r.flags.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>`).join("")}</div>
        <h3>Key points to land</h3><ul>${K.keyPoints.map(k => `<li>${esc(k)}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <h2>Scam or Legit?</h2>
        <table><tr><th>#</th><th>Answer</th><th>Why</th></tr>
        <tr><td>1</td><td>SCAM ${badge("mangisnab")}</td><td>Banks never ask for info by SMS link. "Avoid service interruption" is urgency.</td></tr>
        <tr><td>2</td><td>LEGIT, if you asked for it ${badge("magdamot")}</td><td>OTP confirms your own transaction. Didn't request it? Call your bank. Never share it.</td></tr>
        <tr><td>3</td><td>SCAM ${badge("magdamot")}</td><td>Free pre-loaded prize, lookalike brand link, "claim now before it's gone".</td></tr></table>
      </div>
      <h2>What Should I Do Next? Card sort</h2>
      <p class="muted">Suggested sorts for discussion. The curriculum has no official answer key. Two things matter most: call the bank first, and never pay to get money back.</p>
      ${K.sorts.map(s => `
        <div class="card">
          <h3>${esc(s.persona)}</h3><p>${esc(s.story)}</p>
          ${s.now ? `<div class="grid g4">${pile("now", "Do now", s.now)}${pile("day", "Within 24 hours", s.day)}${pile("never", "Never", s.never)}</div>` : ""}
          <p><b>First move:</b> ${esc(s.point)}</p>
        </div>`).join("")}
      <div class="card"><h3>All 19 action cards</h3><ol>${Object.values(K.cards).map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>`;
  }

  function checklist() {
    const done = store.get("check", {});
    const list = (key, items) => items.map((t, i) => {
      const id = key + i;
      return `<label><input type="checkbox" data-check="${id}" ${done[id] ? "checked" : ""}><span>${esc(t)}</span></label>`;
    }).join("");
    return `
      <div class="row" style="justify-content:space-between"><h1>Checklist</h1><button class="btn alt no-print" data-act="clearcheck">Clear ticks</button></div>
      <div class="grid g2">
        <div class="card check"><h2>Before the session</h2>${list("b", K.checklist.before)}</div>
        <div class="card check"><h2>After the session</h2>${list("a", K.checklist.after)}</div>
      </div>`;
  }

  function hotlines() {
    return `
      <h1>Philippine hotlines</h1>
      <p class="muted">Show this at slide 44. Verify each number before every session.</p>
      <div class="grid g2">${K.hotlines.map(h => `<div class="card"><div class="hot">${esc(h.num)}</div><b>${esc(h.name)}</b><p class="muted small">${esc(h.note)}</p></div>`).join("")}</div>
      <div class="card"><h2>Report in three steps</h2><ol>
        <li><b>Your bank or e-wallet.</b> Official fraud channel first, to try to stop the transfer.</li>
        <li><b>Call 1326 or use eReport in eGovPH.</b> Routes your case to the right agency.</li>
        <li><b>File a complaint</b> with PNP Anti-Cybercrime Group or NBI Cybercrime Division.</li></ol>
        <p class="small muted">A call to 1326 is not a criminal complaint. Do both and keep every case number.</p></div>
      <div class="card"><h2>Where to report by scam type</h2><table><tr><th>Scam</th><th>Report to</th></tr>
        ${[["Online shopping","Seller in the app"],["Fake delivery","The courier"],["Call scam","1326"],["Task or job","The recruiter or listing"],["Investment","SEC"],["Love scam","Profile in the app"],["Loan","SEC"],["Impersonation","Fake account in the app"],["Travel","The platform"],["Charity","The platform"],["Middleman","Transaction in the app"],["Online gambling","PAGCOR"]].map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}
      </table><p class="small">Always: save the evidence, call 1326, and contact your bank or e-wallet if money moved.</p></div>`;
  }

  function embedUrl(u) {
    if (!u) return "";
    let m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    if (m) return `https://www.youtube-nocookie.com/embed/${m[1]}`;
    m = u.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
    if (m) return `https://drive.google.com/file/d/${m[1]}/preview`;
    return "";
  }

  function study() {
    const done = store.get("study", {});
    const vids = store.get("videos", {});
    const total = K.study.length, n = K.study.filter(s => done[s.id]).length;
    const mins = K.study.reduce((t, s) => t + s.mins, 0);
    return `
      <h1>Study path</h1>
      <p class="muted">Your own prep before the first session: about ${Math.round(mins / 60 * 10) / 10} hours. Tick each step when done.</p>
      <div class="card">
        <b>${n} of ${total} done</b>
        <div class="bar" style="margin-top:8px"><span style="width:${n / total * 100}%;background:var(--magsumbong)"></span></div>
      </div>
      ${K.study.map((s, i) => {
        const url = s.video || vids[s.id] || "";
        const emb = embedUrl(url);
        return `
        <div class="card part" style="border-left-color:${done[s.id] ? "var(--magsumbong)" : "var(--line)"}">
          <div class="row" style="justify-content:space-between;margin:0">
            <h2 style="margin:0">${i + 1}. ${esc(s.title)}</h2>
            <label class="small"><input type="checkbox" data-study="${s.id}" ${done[s.id] ? "checked" : ""}> Done</label>
          </div>
          <p>${esc(s.what)} <span class="muted small">(${s.mins} min)</span></p>
          ${s.kind === "doc" ? `<a class="btn alt" href="${s.url}" target="_blank" rel="noopener">Open</a>` : ""}
          ${s.kind === "video" ? (emb
            ? `<div style="position:relative;padding-top:56.25%;border-radius:10px;overflow:hidden;background:#000"><iframe src="${emb}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="encrypted-media; fullscreen" allowfullscreen></iframe></div>
               ${s.video ? "" : `<p class="small"><button class="btn alt" data-clearvid="${s.id}">Change video</button></p>`}`
            : url ? `<p><a href="${esc(url)}" target="_blank" rel="noopener">Open video</a></p>`
            : `<div class="warn">No video yet. SmartCT has not shared it. Paste a YouTube or Google Drive link when you get it:</div>
               <div class="row"><input data-vidin="${s.id}" placeholder="https://..." style="flex:1;min-width:220px;padding:9px;border:1px solid var(--line);border-radius:8px;font:inherit">
               <button class="btn" data-savevid="${s.id}">Save</button></div>`) : ""}
        </div>`;
      }).join("")}`;
  }

  // ---------- Router ----------
  const routes = { home, study, kit, run, keys, checklist, hotlines };
  function render() {
    const r = (location.hash.replace("#/", "") || "home");
    const view = routes[r] || home;
    $app.innerHTML = view();
    document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#/" + r));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", render);

  // ---------- Timer ----------
  let tLeft = 3600, tId = null;
  const tShow = () => { const el = document.getElementById("t"); if (el) el.textContent = `${String(Math.floor(tLeft / 60)).padStart(2, "0")}:${String(tLeft % 60).padStart(2, "0")}`; };

  // ---------- Events ----------
  $app.addEventListener("click", e => {
    const b = e.target.closest("button,[data-toggle]");
    if (!b) return;
    if (b.dataset.aud) { pref.audience = b.dataset.aud; store.set("pref", pref); render(); }
    if (b.dataset.mode) { pref.mode = b.dataset.mode; store.set("pref", pref); render(); }
    if (b.dataset.toggle) { const p = document.getElementById("p" + b.dataset.toggle); p.hidden = !p.hidden; }
    if (b.dataset.savevid) {
      const v = document.querySelector(`[data-vidin="${b.dataset.savevid}"]`).value.trim();
      if (/^https:\/\//.test(v)) { const vids = store.get("videos", {}); vids[b.dataset.savevid] = v; store.set("videos", vids); render(); }
    }
    if (b.dataset.clearvid) { const vids = store.get("videos", {}); delete vids[b.dataset.clearvid]; store.set("videos", vids); render(); }
    if (b.dataset.copy) { navigator.clipboard?.writeText(b.dataset.copy); b.textContent = "Copied"; }
    switch (b.dataset.act) {
      case "go": location.hash = "#/home"; render(); break;
      case "reset": pref = { audience: null, mode: null }; store.set("pref", pref); render(); break;
      case "clearcheck": store.set("check", {}); render(); break;
      case "tstart":
        if (tId) { clearInterval(tId); tId = null; b.textContent = "Start"; }
        else { tId = setInterval(() => { tLeft = Math.max(0, tLeft - 1); tShow(); }, 1000); b.textContent = "Pause"; }
        break;
      case "treset": clearInterval(tId); tId = null; tLeft = 3600; tShow(); break;
    }
  });
  $app.addEventListener("change", e => {
    if (e.target.dataset.study) {
      const d = store.get("study", {}); d[e.target.dataset.study] = e.target.checked; store.set("study", d); render(); return;
    }
    const id = e.target.dataset.check; if (!id) return;
    const done = store.get("check", {}); done[id] = e.target.checked; store.set("check", done);
  });

  render();
})();
