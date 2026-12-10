(function () {
  const K = window.KIT;
  const $app = document.getElementById("app");
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem("srh." + k)) ?? d; } catch { return d; } },
    set(k, v) { localStorage.setItem("srh." + k, JSON.stringify(v)); }
  };
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const drive = id => `https://drive.google.com/file/d/${id}/view`;
  const preview = id => `https://drive.google.com/file/d/${id}/preview`;
  const att = id => K.attitudes.find(a => a.id === id);
  const badge = id => { const a = att(id); return a ? `<span class="badge ${a.id}">${a.name}</span>` : ""; };
  const ext = `target="_blank" rel="noopener"`;

  // ---------- Language ----------
  let lang = store.get("lang", "en");
  const L = v => (v && typeof v === "object" && !Array.isArray(v)) ? (v[lang] ?? v.en) : v;
  const t = v => esc(L(v));
  const UI = {
    home: ["Home", "Home"], study: ["Study path", "Pag-aaral"], kit: ["Session kit", "Session kit"],
    run: ["Run of show", "Daloy ng session"], keys: ["Answer keys", "Mga sagot"], checklist: ["Checklist", "Checklist"],
    hotlines: ["Hotlines", "Hotlines"],
    nextSession: ["Your next session", "Ang susunod mong session"],
    twoSkills: ["60 minutes on two skills: <b>Identify</b> (pause and check before acting) and <b>Respond &amp; Report</b> (the first five minutes after a scam).",
                "60 minuto, dalawang skills: <b>Identify</b> (huminto at mag-check bago kumilos) at <b>Respond &amp; Report</b> (ang unang limang minuto pagkatapos ma-scam)."],
    openDeck: ["Open your deck", "Buksan ang deck mo"], preCheck: ["Pre-session checklist", "Checklist bago ang session"],
    change: ["Change session", "Palitan ang session"], tip: ["Audience tip", "Tip para sa audience"],
    attitudes: ["The four Kontra Scam Attitudes", "Ang apat na Kontra Scam Attitudes"], glance: ["Session at a glance", "Buod ng session"],
    part: ["Part", "Bahagi"], slides: ["Slides", "Slides"], time: ["Time", "Oras"],
    step: ["Step", "Hakbang"], of: ["of", "sa"],
    welcome: ["Mabuhay, Master Trainer!", "Mabuhay, Master Trainer!"],
    welcomeSub: ["Tell the hub about your next Express Training and it will line up the right deck, script and checklist.",
                 "Sabihin ang detalye ng susunod mong Express Training at ihahanda ng hub ang tamang deck, script at checklist."],
    newKit: ["New to the kit? Start with the <a href=\"#/study\">Study path</a>: module videos, guides, script and a practice run.",
             "Bago ka pa lang sa kit? Magsimula sa <a href=\"#/study\">Pag-aaral</a>: module videos, guides, script at practice run."],
    language: ["Language", "Wika"], audience: ["Who is your audience?", "Sino ang audience mo?"],
    how: ["How will you run it?", "Paano mo ito gagawin?"], online: ["Online (Zoom / Meet)", "Online (Zoom / Meet)"],
    f2f: ["Face-to-face", "Face-to-face"], go: ["Open my session", "Buksan ang session ko"],
    viewOnly: ["Shared files are view-only. Open your deck, then File &gt; Make a copy before editing or presenting.",
               "View-only ang shared files. Buksan ang deck, tapos File &gt; Make a copy bago mag-edit o mag-present."],
    decks: ["Decks", "Mga deck"], audienceCol: ["Audience", "Audience"], openDeckShort: ["Open deck", "Buksan"],
    scriptLink: ["Facilitator script (Taglish, DOCX)", "Facilitator script (Taglish, DOCX)"], kitFolder: ["Whole kit folder", "Buong kit folder"],
    worksheets: ["Worksheets and cards (optional)", "Worksheets at cards (optional)"], material: ["Material", "Materyal"],
    when: ["When", "Kailan"], openPdf: ["Open PDF", "Buksan"], linksPaste: ["Links to paste", "Mga link na ipe-paste"],
    link: ["Link", "Link"], open: ["Open", "Buksan"], copy: ["Copy", "Kopyahin"], copied: ["Copied", "Nakopya"],
    waiting: ["Waiting for SmartCT", "Hinihintay sa SmartCT"],
    runSub: ["Online slide numbers. SAY lines are a starting point; use your own words.", "Online slide numbers. Panimula lang ang SAY lines; gamitin ang sariling salita."],
    f2fShown: ["Face-to-face notes shown in blue.", "Nasa asul ang face-to-face notes."],
    start: ["Start", "Simulan"], pause: ["Pause", "I-pause"], reset: ["Reset", "I-reset"],
    short: ["Short on time?", "Kulang sa oras?"], faceToFace: ["Face-to-face", "Face-to-face"],
    rfSub: ["Set A has obvious red flags. Set B is harder: no typos. Sort answers into \"what the message looks like\" vs \"what it asks me to do\".",
            "Halata ang red flags sa Set A. Mas mahirap ang Set B: walang typo. Ipangkat ang sagot: \"itsura ng message\" vs \"ano ang pinapagawa sa akin\"."],
    keyPoints: ["Key points to land", "Mga dapat tumatak"], answer: ["Answer", "Sagot"], why: ["Why", "Bakit"],
    sortTitle: ["What Should I Do Next? Card sort", "What Should I Do Next? Card sort"],
    sortSub: ["Suggested sorts for discussion. The curriculum has no official answer key. Two things matter most: call the bank first, and never pay to get money back.",
              "Suggested sort para sa diskusyon; walang official answer key. Pinakamahalaga: tawagan muna ang bangko, at huwag magbayad para mabawi ang pera."],
    doNow: ["Do now", "Gawin ngayon"], within24: ["Within 24 hours", "Sa loob ng 24 oras"], never: ["Never", "Hinding-hindi"],
    firstMove: ["First move", "Unang gagawin"], allCards: ["All 19 action cards", "Lahat ng 19 action cards"],
    clearTicks: ["Clear ticks", "Burahin ang ticks"], before: ["Before the session", "Bago ang session"], after: ["After the session", "Pagkatapos ng session"],
    phHot: ["Philippine hotlines", "Philippine hotlines"], phHotSub: ["Show this at slide 44. Verify each number before every session.", "Ipakita sa slide 44. I-verify ang bawat number bago ang bawat session."],
    report3: ["Report in three steps", "Mag-report sa tatlong hakbang"],
    not1326: ["A call to 1326 is not a criminal complaint. Do both and keep every case number.", "Ang pagtawag sa 1326 ay hindi pa criminal complaint. Gawin pareho at itago ang case numbers."],
    byType: ["Where to report by scam type", "Saan ire-report ayon sa klase ng scam"], scam: ["Scam", "Scam"], reportTo: ["Report to", "I-report sa"],
    always: ["Always: save the evidence, call 1326, and contact your bank or e-wallet if money moved.", "Lagi: i-save ang ebidensya, tumawag sa 1326, at kontakin ang bangko o e-wallet kung may napadalang pera."],
    studyTitle: ["Study path", "Pag-aaral"],
    studySub: ["Work through the six Training of Trainers modules, then prep for the Express Training. Tick each step when done.",
               "Tapusin ang anim na Training of Trainers modules, tapos maghanda para sa Express Training. I-tick ang bawat hakbang kapag tapos na."],
    done: ["done", "tapos"], doneLbl: ["Done", "Tapos"],
    express: ["Express Training module", "Express Training module"],
    moduleWord: ["Module", "Module"],
    guide: ["Master Trainer guide", "Master Trainer guide"], focus: ["Country focus (PH)", "Country focus (PH)"],
    ind: ["Individual work", "Individual work"], grp: ["Group work", "Group work"],
    openDrive: ["Open in Drive", "Buksan sa Drive"],
    vidNote: ["Video not playing? Open it in Drive, or ask the folder owner to share it as \"Anyone with the link\".",
              "Hindi nagpe-play ang video? Buksan sa Drive, o hilingin sa may-ari na i-share bilang \"Anyone with the link\"."],
    prepTitle: ["Express Training prep", "Paghahanda sa Express Training"],
    allModules: ["All module files", "Lahat ng module files"],
    quickRun: ["Slide by slide cues and a 60 minute timer", "Cues bawat slide at 60 minutong timer"],
    quickStudy: ["Module videos, guides and practice run", "Module videos, guides at practice run"],
    quickKeys: ["Red flags, Scam or Legit, card sort", "Red flags, Scam or Legit, card sort"],
    quickHot: ["1326, PNP-ACG, NBI and where to report", "1326, PNP-ACG, NBI at saan magre-report"],
    quickCheck: ["What to do before and after", "Gagawin bago at pagkatapos"],
    watch: ["Watch the module video", "Panoorin ang module video"], watchSub: ["Loads from Google Drive", "Galing sa Google Drive"],
    files: ["Files", "Files"], studyProgress: ["Your progress", "Progress mo"],
    stepsLeft: ["Express modules first: 2 and 4 are what you will teach.", "Unahin ang Express modules: 2 at 4 ang ituturo mo."],
    min: ["min", "min"], online2: ["Online", "Online"],
    footer: ["Scam Ready ASEAN is a programme of the ASEAN Foundation with support from Google.org, implemented in the Philippines by SmartCT. Curriculum by the Internet Society (ISOC), enhanced by the Global Cyber Alliance (GCA). Used under license. For Master Trainers. Verify hotline numbers before each session.",
             "Ang Scam Ready ASEAN ay programa ng ASEAN Foundation, with support from Google.org, at ipinapatupad sa Pilipinas ng SmartCT. Curriculum ng Internet Society (ISOC), pinahusay ng Global Cyber Alliance (GCA). Used under license. Para sa Master Trainers. I-verify ang hotlines bago ang bawat session."]
  };
  const u = k => (UI[k] ? UI[k][lang === "tl" ? 1 : 0] : k);

  let pref = store.get("pref", { audience: null, mode: null });

  // ---------- Views ----------
  function home() {
    if (!pref.audience || !pref.mode) return onboarding();
    const a = K.audiences.find(x => x.id === pref.audience);
    const q = (href, icon, key, sub) => `<a href="${href}"><i aria-hidden="true">${icon}</i><b>${u(key)}</b><span>${u(sub)}</span></a>`;
    return `
      <section class="card hero">
        <p class="eyebrow">${u("nextSession")}</p>
        <h1>${esc(a.name)} &middot; ${pref.mode === "online" ? u("online2") : u("f2f")}</h1>
        <p><span class="chip">Module 2 &middot; Identify</span><span class="chip">Module 4 &middot; Respond &amp; Report</span><span class="chip">60 ${u("min")}</span></p>
        <p>${u("twoSkills")}</p>
        <div class="row">
          <a class="btn big" href="${drive(a.decks[pref.mode])}" ${ext}>${u("openDeck")} &#8599;</a>
          <button class="btn alt" data-act="reset">${u("change")}</button>
        </div>
        <p class="tip"><b>${u("tip")}:</b> ${t(a.tip)}</p>
      </section>
      <nav class="quick" aria-label="Shortcuts">
        ${q("#/run", "&#9201;", "run", "quickRun")}
        ${q("#/study", "&#9654;", "study", "quickStudy")}
        ${q("#/keys", "&#10003;", "keys", "quickKeys")}
        ${q("#/hotlines", "&#9742;", "hotlines", "quickHot")}
        ${q("#/checklist", "&#9744;", "checklist", "quickCheck")}
      </nav>
      <h2 class="section-title">${u("attitudes")}</h2>
      <div class="grid g4">${K.attitudes.map(x => `
        <div class="att ${x.id}">
          <h3>${x.name}</h3>
          <ul>${x.points.map(p => `<li>${t(p)}</li>`).join("")}</ul>
          <em>${t(x.line)}</em>
        </div>`).join("")}</div>
      <div class="card" style="margin-top:var(--s4)">
        <h2>${u("glance")}</h2>
        ${timeline()}
      </div>`;
  }

  function onboarding() {
    const step = pref.audience ? 2 : 1;
    return `
      <div class="card onboard">
        <div class="steps" aria-hidden="true"><span class="${pref.audience ? "on" : ""}"></span><span class="${pref.mode ? "on" : ""}"></span></div>
        <p class="eyebrow">${u("step")} ${step} ${u("of")} 2</p>
        <h1>${u("welcome")}</h1>
        <p class="muted">${u("welcomeSub")}</p>
        <p class="notice">${u("newKit")}</p>
        <div class="q"><h3><span class="num">1</span>${u("language")}</h3>
        <div class="seg">
          <button data-lang="en" aria-pressed="${lang === "en"}" class="${lang === "en" ? "on" : ""}">English</button>
          <button data-lang="tl" aria-pressed="${lang === "tl"}" class="${lang === "tl" ? "on" : ""}">Taglish</button>
        </div>
        </div>
        <div class="q"><h3><span class="num">2</span>${u("audience")}</h3>
        <div class="choices">${K.audiences.map(a => `<button data-aud="${a.id}" aria-pressed="${pref.audience === a.id}" class="${pref.audience === a.id ? "on" : ""}">${a.name}</button>`).join("")}</div></div>
        <div class="q"><h3><span class="num">3</span>${u("how")}</h3>
        <div class="choices">
          <button data-mode="online" aria-pressed="${pref.mode === "online"}" class="${pref.mode === "online" ? "on" : ""}">${u("online")}</button>
          <button data-mode="f2f" aria-pressed="${pref.mode === "f2f"}" class="${pref.mode === "f2f" ? "on" : ""}">${u("f2f")}</button>
        </div></div>
        <div class="row" style="margin-top:var(--s5)">
          <button class="btn big" data-act="go" ${pref.audience && pref.mode ? "" : "disabled"}>${u("go")}</button>
        </div>
      </div>`;
  }

  function timeline() {
    const colors = ["#14324f", "#3a86c8", "#5aa2dc", "#f2a541", "#2f9e6b", "#f2a541", "#e0563b", "#14324f"];
    return `<div class="bar">${K.parts.map((p, i) => `<span title="${esc(p.name)} ${p.min} min" style="width:${p.min / 60 * 100}%;background:${colors[i]}"></span>`).join("")}</div>
      <div class="table-wrap"><table style="margin-top:10px"><tr><th>${u("part")}</th><th>${u("slides")}</th><th>${u("time")}</th></tr>
      ${K.parts.map(p => `<tr><td>${esc(p.name)}</td><td>${p.slides}</td><td>${p.min} min</td></tr>`).join("")}</table></div>`;
  }

  function study() {
    const done = store.get("study", {});
    const ids = [...K.modules.map(m => "m" + m.n), ...K.prep.map(p => p.id)];
    const n = ids.filter(id => done[id]).length;
    const pct = Math.round(n / ids.length * 100);
    const tick = (id, label) => `<label class="tick"><input type="checkbox" data-study="${id}" ${done[id] ? "checked" : ""} aria-label="${u("doneLbl")}: ${esc(label)}"> ${u("doneLbl")}</label>`;
    return `
      <div class="page-head">
        <h1>${u("studyTitle")}</h1>
        <p class="muted">${u("studySub")}</p>
      </div>
      <div class="card progress">
        <div class="ring" style="--p:${pct}" role="img" aria-label="${n} / ${ids.length} ${u("done")}"><b>${pct}%</b></div>
        <div class="grow">
          <p class="eyebrow">${u("studyProgress")}</p>
          <b>${n} / ${ids.length} ${u("done")}</b>
          <p class="small muted" style="margin:4px 0 0">${u("stepsLeft")}</p>
        </div>
        <a class="btn alt sm" href="${K.modulesFolder}" ${ext}>${u("allModules")} &#8599;</a>
      </div>
      ${K.modules.map(m => {
        const id = "m" + m.n, title = `${u("moduleWord")} ${m.n}: ${m.name}`;
        return `
        <article class="card module ${m.express ? "express" : ""} ${done[id] ? "isdone" : ""}">
          <div class="num" aria-hidden="true">${done[id] ? "&#10003;" : m.n}</div>
          <div>
            <div class="module-top">
              <div>
                <h2>${esc(title)}</h2>
                ${m.express ? `<span class="badge express">${u("express")}</span>` : ""}
              </div>
              ${tick(id, title)}
            </div>
            <p style="margin-top:8px">${t(m.about)}</p>
            <div id="v${m.n}">
              <button class="poster" data-video="${m.video}" data-slot="v${m.n}">
                <span class="play" aria-hidden="true">&#9654;</span>
                <span><b>${u("watch")}</b><small>${u("watchSub")}</small></span>
              </button>
            </div>
            <p class="small muted" style="margin:0">${u("vidNote")} <a href="${drive(m.video)}" ${ext}>${u("openDrive")}</a></p>
            <div class="files" aria-label="${u("files")}">${m.files.map(f => `<a href="${drive(f[1])}" ${ext}><i>${f[0] === "guide" ? "Guide" : f[0] === "focus" ? "PH" : "Sheet"}</i>${u(f[0])}${f[2] ? ": " + esc(f[2]) : ""}</a>`).join("")}</div>
          </div>
        </article>`;
      }).join("")}
      <h2 class="section-title">${u("prepTitle")}</h2>
      ${K.prep.map((p, i) => `
        <article class="card module ${done[p.id] ? "isdone" : ""}">
          <div class="num" aria-hidden="true">${done[p.id] ? "&#10003;" : i + 1}</div>
          <div>
            <div class="module-top">
              <h3>${t(p.title)} <span class="muted small" style="font-weight:400">&middot; ${p.mins} min</span></h3>
              ${tick(p.id, L(p.title))}
            </div>
            <p style="margin-top:6px">${t(p.what)}</p>
            ${p.url ? `<a class="btn alt sm" href="${p.url}" ${ext}>${u("open")} &#8599;</a>` : `<a class="btn alt sm" href="#/run">${u("run")}</a>`}
          </div>
        </article>`).join("")}`;
  }

  function kit() {
    return `
      <div class="page-head"><h1>${u("kit")}</h1>
      <p class="notice">${u("viewOnly")}</p></div>
      <div class="card">
        <h2>${u("decks")}</h2>
        <div class="table-wrap"><table><tr><th>${u("audienceCol")}</th><th>Online (47 slides)</th><th>${u("f2f")} (49 slides)</th></tr>
        ${K.audiences.map(a => `<tr${a.id === pref.audience ? ' class="mine"' : ""}><td><b>${a.name}</b></td>
          <td><a href="${drive(a.decks.online)}" target="_blank" rel="noopener">${u("openDeckShort")}</a></td>
          <td><a href="${drive(a.decks.f2f)}" target="_blank" rel="noopener">${u("openDeckShort")}</a></td></tr>`).join("")}
        </table></div></div>
        <p class="small"><a href="${K.script}" target="_blank" rel="noopener">${u("scriptLink")}</a> &middot;
        <a href="${K.folder}" target="_blank" rel="noopener">${u("kitFolder")}</a></p>
      </div>
      <div class="card">
        <h2>${u("worksheets")}</h2>
        <div class="table-wrap"><table><tr><th>${u("material")}</th><th>${u("when")}</th><th></th></tr>
        ${K.printables.map(p => `<tr><td>${esc(p.name)}</td><td>${t(p.use)}</td><td><a href="${drive(p.id)}" target="_blank" rel="noopener">${u("openPdf")}</a></td></tr>`).join("")}
        </table></div>
      </div>
      <div class="card">
        <h2>${u("linksPaste")}</h2>
        <div class="table-wrap"><table><tr><th>${u("link")}</th><th>${u("when")}</th><th></th></tr>
        ${K.links.map(l => `<tr><td>${esc(l.name)}</td><td>${t(l.when)}</td><td>${l.url ? `<a href="${l.url}" target="_blank" rel="noopener">${u("open")}</a> <button class="btn alt sm" data-copy="${l.url}">${u("copy")}</button>` : `<span class="muted small">${u("waiting")}</span>`}</td></tr>`).join("")}
        </table></div>
      </div>`;
  }

  function run() {
    const f2f = pref.mode === "f2f";
    return `
      <div class="run-head page-head">
        <div><h1>${u("run")}</h1><p class="muted">${u("runSub")} ${f2f ? u("f2fShown") : ""}</p></div>
        <div class="card no-print timer-card" role="timer" aria-label="Session timer">
          <div class="timer" id="t">${fmt(tLeft)}</div>
          <div class="row" style="justify-content:center;margin:6px 0 0">
            <button class="btn" data-act="tstart">${tId ? u("pause") : u("start")}</button><button class="btn alt" data-act="treset">${u("reset")}</button>
          </div>
        </div>
      </div>
      <details class="card"><summary><b>${u("short")}</b></summary><ul>${K.shortOnTime.map(s => `<li>${t(s)}</li>`).join("")}</ul></details>
      ${K.parts.map((p, i) => `
        <div class="card part">
          <button class="part-head" data-toggle="${i}" aria-expanded="true" aria-controls="p${i}"><h2>${esc(p.name)}</h2><span class="muted small">${u("slides")} ${p.slides} &middot; ${p.min} min <span class="chev" aria-hidden="true">&#9662;</span></span></button>
          <div id="p${i}" class="part-body">
          ${p.items.map(it => `
            <div class="slide"><div class="n">${it.s}</div><div>
              <div><b>${esc(it.t)}</b> ${it.badge ? badge(it.badge) : ""}</div>
              ${it.say ? `<p class="cue"><b>SAY</b> ${t(it.say)}</p>` : ""}
              ${it.ask ? `<p class="cue"><b>ASK</b> ${t(it.ask)}</p>` : ""}
              ${it.note ? `<p class="cue"><b>NOTE</b> ${t(it.note)}</p>` : ""}
              ${f2f && it.f2f ? `<div class="f2f">${u("faceToFace")}: ${t(it.f2f)}</div>` : ""}
              ${it.warn ? `<div class="warn">${t(it.warn)}</div>` : ""}
            </div></div>`).join("")}
          </div>
        </div>`).join("")}`;
  }

  function keys() {
    const pile = (cls, title, ids) => ids ? `<div class="card pile ${cls}"><h3>${title}</h3><ol>${ids.map(n => `<li value="${n}">${esc(K.cards[n])}</li>`).join("")}</ol></div>` : "";
    return `
      <div class="page-head"><h1>${u("keys")}</h1></div>
      <div class="card">
        <h2>Spot the Red Flags</h2>
        <p class="muted small">${u("rfSub")}</p>
        <div class="grid g2">${K.redFlags.map(r => `<div><h3>${r.id} &middot; ${esc(r.title)}</h3><ul>${r.flags.map(f => `<li>${esc(f)}</li>`).join("")}</ul></div>`).join("")}</div>
        <h3>${u("keyPoints")}</h3><ul>${K.keyPoints.map(k => `<li>${t(k)}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <h2>Scam or Legit?</h2>
        <div class="table-wrap"><table><tr><th>#</th><th>${u("answer")}</th><th>${u("why")}</th></tr>
        ${K.scamOrLegit.map((s, i) => `<tr><td>${i + 1}</td><td>${t(s.ans)} ${badge(s.badge)}</td><td>${t(s.why)}</td></tr>`).join("")}</table></div>
      </div>
      <h2 class="section-title">${u("sortTitle")}</h2>
      <p class="muted">${u("sortSub")}</p>
      ${K.sorts.map(s => `
        <div class="card">
          <h3>${esc(s.persona)}</h3><p>${t(s.story)}</p>
          ${s.now ? `<div class="grid g4">${pile("now", u("doNow"), s.now)}${pile("day", u("within24"), s.day)}${pile("never", u("never"), s.never)}</div>` : ""}
          <p><b>${u("firstMove")}:</b> ${t(s.point)}</p>
        </div>`).join("")}
      <div class="card"><h3>${u("allCards")}</h3><ol>${Object.values(K.cards).map(c => `<li>${esc(c)}</li>`).join("")}</ol></div>`;
  }

  function checklist() {
    const done = store.get("check", {});
    const list = (key, items) => items.map((x, i) => {
      const id = key + i;
      return `<label><input type="checkbox" data-check="${id}" ${done[id] ? "checked" : ""}><span>${t(x)}</span></label>`;
    }).join("");
    return `
      <div class="row between page-head"><h1 style="margin:0">${u("checklist")}</h1><button class="btn alt no-print" data-act="clearcheck">${u("clearTicks")}</button></div>
      <div class="grid g2">
        <div class="card check"><h2>${u("before")}</h2>${list("b", K.checklist.before)}</div>
        <div class="card check"><h2>${u("after")}</h2>${list("a", K.checklist.after)}</div>
      </div>`;
  }

  function hotlines() {
    return `
      <div class="page-head"><h1>${u("phHot")}</h1>
      <p class="notice">${u("phHotSub")}</p></div>
      <div class="grid g2">${K.hotlines.map(h => `<div class="card hot-card"><div class="hot">${t(h.num)}</div><b>${t(h.name)}</b><p class="muted small">${t(h.note)}</p></div>`).join("")}</div>
      <div class="card"><h2>${u("report3")}</h2><ol>${K.reportSteps.map(s => `<li>${L(s)}</li>`).join("")}</ol>
        <p class="small muted">${u("not1326")}</p></div>
      <div class="card"><h2>${u("byType")}</h2><div class="table-wrap"><table><tr><th>${u("scam")}</th><th>${u("reportTo")}</th></tr>
        ${K.channels.map(r => `<tr><td>${t(r[0])}</td><td>${t(r[1])}</td></tr>`).join("")}
      </table></div><p class="small">${u("always")}</p></div>`;
  }

  // ---------- Router + chrome ----------
  const routes = { home, study, kit, run, keys, checklist, hotlines };
  function chrome(r) {
    document.documentElement.lang = lang === "tl" ? "fil" : "en";
    document.querySelectorAll("#nav a").forEach(a => {
      const key = a.getAttribute("href").replace("#/", "");
      a.textContent = u(key);
      if (key === r) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.querySelectorAll("#langswitch button").forEach(b => { b.classList.toggle("on", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    const f = document.getElementById("foot-text"); if (f) f.textContent = u("footer");
  }
  function render(keepScroll) {
    const r = (location.hash.replace("#/", "") || "home");
    const view = routes[r] || home;
    const y = window.scrollY;
    $app.innerHTML = view();
    chrome(r);
    window.scrollTo(0, keepScroll ? y : 0);
  }
  window.addEventListener("hashchange", () => render(false));

  // ---------- Timer ----------
  let tLeft = 3600, tId = null;
  function fmt(s) { return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }
  const tShow = () => { const el = document.getElementById("t"); if (el) el.textContent = fmt(tLeft); };

  // ---------- Events ----------
  document.addEventListener("click", e => {
    const sk = e.target.closest(".skip");
    if (sk) { e.preventDefault(); $app.focus(); return; }
    const b = e.target.closest("button,[data-toggle]");
    if (!b) return;
    if (b.dataset.lang) { lang = b.dataset.lang; store.set("lang", lang); render(true); return; }
    if (!$app.contains(b)) return;
    if (b.dataset.aud) { pref.audience = b.dataset.aud; store.set("pref", pref); render(true); }
    if (b.dataset.mode) { pref.mode = b.dataset.mode; store.set("pref", pref); render(true); }
    if (b.dataset.toggle) { const p = document.getElementById("p" + b.dataset.toggle); p.hidden = !p.hidden; b.setAttribute("aria-expanded", !p.hidden); }
    if (b.dataset.video) {
      const slot = document.getElementById(b.dataset.slot);
      slot.innerHTML = `<div class="video"><iframe src="${preview(b.dataset.video)}" title="${u("watch")}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
    }
    if (b.dataset.copy) { navigator.clipboard?.writeText(b.dataset.copy); b.textContent = u("copied"); }
    switch (b.dataset.act) {
      case "go": location.hash = "#/home"; render(); break;
      case "reset": pref = { audience: null, mode: null }; store.set("pref", pref); render(); break;
      case "clearcheck": store.set("check", {}); render(true); break;
      case "tstart":
        if (tId) { clearInterval(tId); tId = null; b.textContent = u("start"); }
        else { tId = setInterval(() => { tLeft = Math.max(0, tLeft - 1); tShow(); }, 1000); b.textContent = u("pause"); }
        break;
      case "treset": clearInterval(tId); tId = null; tLeft = 3600; tShow(); break;
    }
  });
  $app.addEventListener("change", e => {
    if (e.target.dataset.study) {
      const d = store.get("study", {}); d[e.target.dataset.study] = e.target.checked; store.set("study", d); render(true); return;
    }
    const id = e.target.dataset.check; if (!id) return;
    const done = store.get("check", {}); done[id] = e.target.checked; store.set("check", done);
  });

  render();
})();
