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
    soundOn: ["Sound on", "Naka-on ang tunog"], soundOff: ["Sound off", "Naka-off ang tunog"],
    home: ["Home", "Home"], study: ["Learn", "Pag-aaral"], kit: ["Run a session", "Session"],
    run: ["Run of show", "Daloy ng session"], keys: ["Answer keys", "Mga sagot"], checklist: ["Checklist", "Checklist"],
    hotlines: ["Hotlines", "Hotlines"],
    nextSession: ["Your next session", "Ang susunod mong session"],
    twoSkills: ["60 minutes on two skills: <b>Identify</b> (pause and check before acting) and <b>Respond &amp; Report</b> (the first five minutes after a scam).",
                "60 minuto, dalawang skills: <b>Identify</b> (huminto at mag-check bago kumilos) at <b>Respond &amp; Report</b> (ang unang limang minuto pagkatapos ma-scam)."],
    openDeck: ["Open your deck", "Buksan ang deck mo"], preCheck: ["Pre-session checklist", "Checklist bago ang session"],
    change: ["Change session", "Palitan ang session"], tip: ["Audience tip", "Tip para sa audience"],
    attitudes: ["The four Kontra Scam Attitudes", "Ang apat na Kontra Scam Attitudes"],
    attNote: ["The names stay as they appear in the official curriculum, with an English meaning under each.", ""], glance: ["Session at a glance", "Buod ng session"],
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
    studyTitle: ["Learn the lessons", "Aralin ang lessons"],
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
    checkpoint: ["Checkpoint", "Checkpoint"],
    cpHint: ["Tick Done to unlock the next step.", "I-tick ang Done para mabuksan ang susunod."],
    cpOk: ["Nice. You can move on.", "Ayos! Puwede nang magpatuloy."],
    prepShort: ["Express prep", "Express prep"],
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
    min: ["min", "min"], minutes: ["Minutes", "Minuto"], modulesWord: ["Modules", "Modules"], startsAt: ["Starts", "Simula"],
    homeTitle: ["Scam Ready Trainer Hub", "Scam Ready Trainer Hub"],
    homeLede: ["Scam Ready ASEAN teaches people to spot scams and act fast when one happens. As a Master Trainer, you first learn the lessons yourself, then run a 60-minute Express Training for your community. This hub holds everything for both.",
               "Tinuturuan ng Scam Ready ASEAN ang mga tao na makakita ng scam at kumilos agad kapag nangyari ito. Bilang Master Trainer, aaralin mo muna ang lessons, tapos magpapatakbo ka ng 60-minutong Express Training para sa komunidad mo. Nandito ang lahat para sa dalawa."],
    homeAsk: ["Where are you right now? Pick one.", "Nasaan ka na ngayon? Pumili ng isa."],
    pathA: ["Start here if you are new", "Dito magsimula kung bago ka"], pathB: ["When you have a session coming up", "Kapag may session ka na"],
    learnTitle: ["Learn the lessons", "Aralin ang lessons"],
    learnBody: ["Go through the six Training of Trainers modules at your own pace. Modules 2 and 4 are the ones you will teach.", "Tapusin ang anim na Training of Trainers modules sa sarili mong oras. Modules 2 at 4 ang ituturo mo."],
    l1t: ["Watch each module video", "Panoorin ang bawat module video"], l1b: ["About 10 to 20 minutes each.", "Mga 10 hanggang 20 minuto bawat isa."],
    l2t: ["Read the Master Trainer guide", "Basahin ang Master Trainer guide"], l2b: ["Plus the Philippine country focus and worksheets.", "Kasama ang Philippine country focus at worksheets."],
    l3t: ["Do a practice run", "Mag-practice run"], l3b: ["Read the script and click through the deck once.", "Basahin ang script at i-browse ang deck nang isang beses."],
    learnGo: ["Start the study path", "Simulan ang pag-aaral"], learnGoOn: ["Continue the study path", "Ituloy ang pag-aaral"],
    planTitle: ["Run a session", "Magpatakbo ng session"],
    planBody: ["Pick who you are training and how. The hub lines up the right deck and walks you through the 60 minutes.", "Sabihin kung sino ang tuturuan mo at paano. Ihahanda ng hub ang tamang deck at gagabayan ka sa session."],
    p1t: ["Get your deck and handouts", "Kunin ang deck at handouts"], p1b: ["then make your own copy.", "tapos gumawa ng sariling kopya."], p1b0: ["Choose your audience above first.", "Piliin muna ang audience sa itaas."],
    p2t: ["Follow the run of show", "Sundan ang run of show"], p2b: ["Slide by slide cues with a 60-minute timer.", "Cues bawat slide at may 60-minutong timer."],
    p3t: ["Tick the checklist", "I-tick ang checklist"], p3b: ["Before you start and after you finish.", "Bago magsimula at pagkatapos."],
    homeQ: ["What do you need today?", "Ano ang kailangan mo ngayon?"],
    homeSub: ["Tools for Scam Ready ASEAN Master Trainers.", "Mga gamit para sa Scam Ready ASEAN Master Trainers."],
    learnShort: ["Six module videos and guides", "Anim na module videos at guides"],
    planShort: ["Deck, script, timer and checklist", "Deck, script, timer at checklist"],
    startHere: ["Start here if you are new", "Dito magsimula kung bago ka"], openKit: ["Pick your audience", "Piliin ang audience"],
    pickFirst: ["Pick both to get your deck.", "Piliin pareho para makuha ang deck."],
    f1: ["Read the script", "Basahin ang script"], f3: ["Red flags, Scam or Legit, card sort", "Red flags, Scam or Legit, card sort"],
    sn1: ["Setup", "Setup"], sn2: ["Deck", "Deck"], sn3: ["Extras", "Extras"], sn4: ["Run", "Takbo"], sn5: ["Wrap up", "Wakas"],
    stepWord: ["Step", "Hakbang"], back: ["Back", "Balik"], next: ["Next", "Susunod"], finish: ["Done", "Tapos na"],
    t1: ["Who are you training?", "Sino ang tuturuan mo?"], d1: ["Pick your audience and format. The next steps use your choice.", "Piliin ang audience at format. Gagamitin ito ng susunod na hakbang."],
    t2: ["Get your deck and script", "Kunin ang deck at script"], d2: ["Open both, then make your own copy of the deck.", "Buksan ang dalawa, tapos gumawa ng sariling kopya ng deck."],
    t3: ["Handouts and links", "Handouts at links"], d3: ["Optional. Skip this step if you are not printing or sharing anything.", "Optional. Laktawan kung wala kang ipi-print o ibabahagi."],
    t4: ["Run the session", "Patakbuhin ang session"], d4: ["Open the run of show on a second screen. It has cues for every slide and a timer.", "Buksan ang run of show sa pangalawang screen. May cues bawat slide at timer."],
    t5: ["After the session", "Pagkatapos ng session"], d5: ["Close it out and keep the reporting numbers handy.", "Tapusin at itago ang mga reporting number."],
    phBefore: ["Before", "Bago"], phDuring: ["During", "Habang"], phAfter: ["After", "Pagkatapos"],
    rDeck: ["Open your deck", "Buksan ang deck mo"], rDeckSub: ["Then File > Make a copy. Shared files are view-only.", "Tapos File > Make a copy. View-only ang shared files."],
    rScript: ["Read the facilitator script", "Basahin ang facilitator script"], rScriptSub: ["Taglish, slide by slide, with timings.", "Taglish, bawat slide, may timings."], rScriptBtn: ["Open script", "Buksan ang script"],
    rPrint: ["Print handouts", "I-print ang handouts"], rPrintSub: ["Only if you will use them.", "Kung gagamitin lang."],
    rLinks: ["Add links to your slides", "Ilagay ang links sa slides"], rLinksSub: ["Copy each link into the slide shown.", "Kopyahin ang link sa slide na nakasaad."],
    rRun: ["Run the session", "Patakbuhin ang session"], rRunSub: ["Cues for every slide and a 60-minute timer.", "Cues bawat slide at 60-minutong timer."], rKeysBtn: ["Open answers", "Buksan ang sagot"],
    rHot: ["Share hotlines and reporting steps", "Ibahagi ang hotlines at hakbang sa pag-report"], rHotSub: ["Philippine numbers, verified before each session.", "Philippine numbers, i-verify bago ang bawat session."],
    collapse: ["Collapse", "I-collapse"], expand: ["Expand", "I-expand"], partsWord: ["parts", "bahagi"],
    yourSession: ["Your session", "Ang session mo"], stepsTitle: ["Four steps", "Apat na hakbang"], yours: ["Yours", "Sa iyo"],
    choose: ["Choose...", "Pumili..."],
    planGo: ["Open the session kit", "Buksan ang session kit"],
    prepare: ["Prepare", "Paghahanda"], during: ["During the session", "Habang nasa session"], afterwards: ["Before and after", "Bago at pagkatapos"],
    implBy: ["Implemented in the Philippines by", "Ipinapatupad sa Pilipinas ng"], progOf: ["A programme of", "Programa ng"],
    overrun: ["Script timings add up to {n} min. Use Short on time to fit 60.", "{n} min ang kabuuan ng script timings. Gamitin ang Kulang sa oras para magkasya sa 60."],
    footer: ["Scam Ready ASEAN is a programme of the ASEAN Foundation with support from Google.org, implemented in the Philippines by SmartCT. Curriculum by the Internet Society (ISOC), enhanced by the Global Cyber Alliance (GCA). Used under license. For Master Trainers. Verify hotline numbers before each session.",
             "Ang Scam Ready ASEAN ay programa ng ASEAN Foundation, with support from Google.org, at ipinapatupad sa Pilipinas ng SmartCT. Curriculum ng Internet Society (ISOC), pinahusay ng Global Cyber Alliance (GCA). Used under license. Para sa Master Trainers. I-verify ang hotlines bago ang bawat session."]
  };
  const u = k => (UI[k] ? UI[k][lang === "tl" ? 1 : 0] : k);

  let pref = store.get("pref", { audience: null, mode: null });

  // ---------- Views ----------
  const PART_TONE = ["ink", "blue", "blue", "yellow", "green", "yellow", "green", "ink"];
  const clock = m => `${String(m).padStart(2, "0")}:00`;
  const starts = () => { let c = 0; return K.parts.map(p => { const s = c; c += p.min; return s; }); };

  function home() {
    const done = store.get("study", {});
    const total = K.modules.length + K.prep.length;
    const n = Object.values(done).filter(Boolean).length;
    return `
      <section class="home">
        <h1>${u("homeQ")}</h1>
        <p class="lede">${u("homeSub")}</p>
        <div class="doors">
          <a class="door learn jh" href="#/study"><span class="door-art">${ji("book",200)}</span>
            
            <span class="door-t">${u("learnTitle")}</span>
            <span class="door-s">${u("learnShort")}</span>
            <span class="door-go">${n ? `${n} / ${total} ${u("done")}` : u("startHere")} <span aria-hidden="true">&rarr;</span></span>
          </a>
          <a class="door plan jh" href="#/kit"><span class="door-art">${ji("clock",200)}</span>
            
            <span class="door-t">${u("planTitle")}</span>
            <span class="door-s">${u("planShort")}</span>
            <span class="door-go">${u("openKit")} <span aria-hidden="true">&rarr;</span></span>
          </a>
        </div>
      </section>`;
  }

  const agOpen = new Set();
  function agRow(p, i, st, total) {
    const f2f = pref.mode === "f2f", on = agOpen.has(i);
    return `<div class="ag-item tone-${PART_TONE[i]}">
          <button class="ag-row" data-ag="${i}" aria-expanded="${on}" aria-controls="ag${i}">
            <span class="ag-t">${clock(st[i])}</span>
            <i class="ag-dot" aria-hidden="true"></i>
            <span class="ag-n"><b>${esc(p.name)}</b><small>${u("slides")} ${esc(p.slides)}</small></span>
            <span class="ag-bar" aria-hidden="true"><i style="left:${st[i] / total * 100}%;width:${Math.max(p.min / total * 100, 1.2)}%"></i></span>
            <span class="ag-m">${p.min} ${u("min")}<svg class="ag-chev" width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
          </button>
          <div class="ag-detail" id="ag${i}" ${on ? "" : "hidden"}>${p.items.map(it => `
            <div class="slide"><div class="n">${it.s}</div><div>
              <div><b>${esc(it.t)}</b> ${it.badge ? badge(it.badge) : ""}</div>
              ${it.say ? `<p class="cue"><b>SAY</b> ${t(it.say)}</p>` : ""}
              ${it.ask ? `<p class="cue"><b>ASK</b> ${t(it.ask)}</p>` : ""}
              ${it.note ? `<p class="cue"><b>NOTE</b> ${t(it.note)}</p>` : ""}
              ${f2f && it.f2f ? `<div class="f2f">${u("faceToFace")}: ${t(it.f2f)}</div>` : ""}
              ${it.warn ? `<div class="warn">${t(it.warn)}</div>` : ""}
            </div></div>`).join("")}</div>
        </div>`;
  }

  function timeline(force) {
    const st = starts(), total = K.parts.reduce((n, p) => n + p.min, 0);
    const open = force || store.get("ui", {}).glance === true;
    if (force) return `<div class="agenda" id="agenda" aria-label="${u("glance")}">${K.parts.map((p, i) => `
          ${agRow(p, i, st, total)}`).join("")}<p class="ag-note">${total > 60 ? u("overrun").replace("{n}", total) : ""}</p></div>`;
    return `
      <button class="sec-toggle" data-act="glance" aria-expanded="${open}" aria-controls="agenda"><h2 class="sec">${u("glance")}</h2><span class="tg"><svg width="14" height="9" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span></button>
      ${open ? "" : `<button class="hit" data-act="glance" aria-expanded="false" aria-controls="agenda" aria-label="${u("expand")}: ${u("glance")}"><ol class="hstep">${K.parts.map((p, i) => `<li class="tone-${PART_TONE[i]}"><span class="hs-t">${clock(st[i])}</span><i class="hs-dot"></i><b>${esc(p.name)}</b><small>${p.min} ${u("min")}</small></li>`).join("")}</ol>
      <span class="mini-note">${K.parts.length} ${u("partsWord")} &middot; ${total} ${u("min")}</span></button>`}
      <div class="agenda" id="agenda" ${open ? "" : "hidden"} aria-label="${u("glance")}">
        ${K.parts.map((p, i) => `
          ${agRow(p, i, st, total)}`).join("")}
        <p class="ag-note">${total > 60 ? u("overrun").replace("{n}", total) : ""}</p>
      </div>`;
  }

  function onboarding() {
    const opt = (attr, val, on, label) => `<button data-${attr}="${val}" aria-pressed="${on}" class="opt ${on ? "on" : ""}">${label}</button>`;
    return `
      <section class="setup">
        <h1>${u("welcome")}</h1>
        <p class="lede">${u("welcomeSub")}</p>
        <fieldset><legend>${u("language")}</legend>
          <div class="opts two">${opt("lang", "en", lang === "en", "English")}${opt("lang", "tl", lang === "tl", "Taglish")}</div></fieldset>
        <fieldset><legend>${u("audience")}</legend>
          <div class="opts">${K.audiences.map(a => opt("aud", a.id, pref.audience === a.id, a.name)).join("")}</div></fieldset>
        <fieldset><legend>${u("how")}</legend>
          <div class="opts two">${opt("mode", "online", pref.mode === "online", u("online"))}${opt("mode", "f2f", pref.mode === "f2f", u("f2f"))}</div></fieldset>
        <div class="actions">
          <button class="btn" data-act="go" ${pref.audience && pref.mode ? "" : "disabled"}>${u("go")}</button>
          <span class="muted small">${u("newKit")}</span>
        </div>
      </section>`;
  }

  const MOD_ICON = ["lightbulb", "eye", "lock", "bell", "heart", "handshake", "book"];
  function study() {
    const done = store.get("study", {});
    const ids = [...K.modules.map(m => "m" + m.n), ...K.prep.map(p => p.id)];
    const n = ids.filter(id => done[id]).length;
    const total = K.modules.length + 1;
    const step = Math.min(Math.max(store.get("studyStep", 1), 1), total);
    const tick = (id, label) => `<label class="tick"><input type="checkbox" data-study="${id}" ${done[id] ? "checked" : ""}><span>${u("doneLbl")}</span><span class="sr">: ${esc(label)}</span></label>`;
    const ftype = { guide: "Guide", focus: "PH", ind: "Solo", grp: "Group" };
    const row = (name, sub, act) => `<li><div><b>${name}</b><span>${sub}</span></div><div class="row-act">${act}</div></li>`;
    const names = [...K.modules.map(m => m.name), u("prepShort")];
    let body;
    if (step <= K.modules.length) {
      const m = K.modules[step - 1], id = "m" + m.n, title = `${u("moduleWord")} ${m.n}: ${m.name}`;
      body = `
        <h2 class="wiz-h">${esc(m.name)}${m.express ? ` <span class="tag">${u("express")}</span>` : ""}</h2>
        <p class="wiz-p">${t(m.about)}</p>
        <div id="v${m.n}" class="vslot">
          <button class="play" data-video="${m.video}" data-slot="v${m.n}"><span class="tri" aria-hidden="true"></span>${u("watch")}</button>
          <a class="small" href="${drive(m.video)}" ${ext}>${u("openDrive")}</a>
        </div>
        <ul class="rows big">${m.files.map(f => row(u(f[0]), f[2] ? esc(f[2]) : "", `<a class="btn alt" href="${drive(f[1])}" ${ext}>${u("open")}</a>`)).join("")}</ul>
        <div class="checkpoint ${done[id] ? "isdone" : ""}"><span class="cp-flag" aria-hidden="true"></span><div><b>${u("checkpoint")}</b><span>${done[id] ? u("cpOk") : u("cpHint")}</span></div>${tick(id, title)}</div>`;
    } else {
      body = `
        <h2 class="wiz-h">${u("prepTitle")}</h2>
        <ul class="rows big">${K.prep.map(p => row(t(p.title), `${t(p.what)} ${p.mins} min.`, `${p.url ? `<a class="btn alt" href="${p.url}" ${ext}>${u("open")}</a>` : `<a class="btn alt" href="#/run">${u("run")}</a>`}${tick(p.id, L(p.title))}`)).join("")}</ul>`;
    }
    return `
      <section class="pagehead">
        <div>
          <h1>${u("studyTitle")}</h1>
          <p class="lede">${u("studySub")}</p>
        </div>
        <div class="cells" role="img" aria-label="${n} / ${ids.length} ${u("done")}">
          <div class="cells-row">${ids.map(id => `<i class="${done[id] ? "on" : ""}"></i>`).join("")}</div>
          <p><b>${n}</b> / ${ids.length} ${u("done")}</p>
        </div>
      </section>
      <ol class="stepper wide" style="--n:${total}" aria-label="${u("studyTitle")}">${names.map((nm, i) => {
        const ok = i < K.modules.length ? done["m" + K.modules[i].n] : K.prep.every(p => done[p.id]);
        return `
        <li class="jh ${i + 1 === step ? "cur" : ""} ${ok ? "past" : ""}"><button data-sstep="${i + 1}" ${i + 1 === step ? 'aria-current="step"' : ""}><span class="dot">${ok ? "&#10003;" : i + 1}</span><span class="nm">${ji(MOD_ICON[i], 18)}<span>${esc(nm)}</span></span></button></li>`;
      }).join("")}
      </ol>
      <section class="wiz">
        <p class="kicker">${u("stepWord")} ${step} ${u("of")} ${total}</p>
        ${body}
        <div class="wiz-nav">
          ${step > 1 ? `<button class="btn alt" data-sstep="${step - 1}">${u("back")}</button>` : "<span></span>"}
          ${step < total ? `<button class="btn big" data-sstep="${step + 1}" ${step <= K.modules.length && !done["m" + step] ? "disabled" : ""}>${u("next")}</button>` : `<a class="btn big" href="#/kit">${u("planTitle")}</a>`}
        </div>
      </section>`;
  }

  function kit() {
    const a = K.audiences.find(x => x.id === pref.audience);
    const ready = !!(a && pref.mode);
    const step = Math.min(Math.max(store.get("kitStep", 1), 1), 5);
    const names = [u("sn1"), u("sn2"), u("sn3"), u("sn4"), u("sn5")];
    const opt = (attr, val, on, label) => `<button data-${attr}="${val}" aria-pressed="${on}" class="opt ${on ? "on" : ""}">${label}</button>`;
    const row = (name, sub, act) => `<li><div><b>${name}</b><span>${sub}</span></div><div class="row-act">${act}</div></li>`;
    let body = "";
    if (step === 1) body = `
      <h2>${u("t1")}</h2><p class="lede">${u("d1")}</p>
      <fieldset><legend>${u("audience")}</legend><div class="opts">${K.audiences.map(x => opt("aud", x.id, pref.audience === x.id, x.name)).join("")}</div></fieldset>
      <fieldset><legend>${u("how")}</legend><div class="opts two">${opt("mode", "online", pref.mode === "online", u("online"))}${opt("mode", "f2f", pref.mode === "f2f", u("f2f"))}</div></fieldset>
      ${ready ? `<p class="tipline"><b>${u("tip")}.</b> ${t(a.tip)}</p>` : ""}`;
    if (step === 2) body = `
      <h2>${u("t2")}</h2><p class="lede">${u("d2")}</p>
      <ul class="rows big">
        ${row(u("rDeck"), u("rDeckSub"), `<a class="btn" href="${drive(a.decks[pref.mode])}" ${ext}>${u("openDeck")}</a>`)}
        ${row(u("rScript"), u("rScriptSub"), `<a class="btn alt" href="${K.script}" ${ext}>${u("rScriptBtn")}</a>`)}
      </ul>`;
    if (step === 3) body = `
      <h2>${u("t3")}</h2><p class="lede">${u("d3")}</p>
      <h3 class="sub-h">${u("rPrint")}</h3>
      <ul class="rows">${K.printables.map(p => row(esc(p.name), t(p.use), `<a class="btn alt sm" href="${drive(p.id)}" ${ext}>${u("openPdf")}</a>`)).join("")}</ul>
      <h3 class="sub-h">${u("rLinks")}</h3>
      <ul class="rows">${K.links.map(l => row(esc(l.name), t(l.when), l.url ? `<a class="btn alt sm" href="${l.url}" ${ext}>${u("open")}</a><button class="btn alt sm" data-copy="${l.url}">${u("copy")}</button>` : `<span class="muted small">${u("waiting")}</span>`)).join("")}</ul>`;
    if (step === 4) body = `
      <h2>${u("t4")}</h2><p class="lede">${u("d4")}</p>
      <div class="actions"><a class="btn big" href="#/run">${u("run")}</a><a class="btn alt big" href="#/keys" data-open="keys">${u("keys")}</a></div>
      <h3 class="sub-h">${u("glance")}</h3>
      ${timeline(true)}`;
    if (step === 5) body = `
      <h2>${u("t5")}</h2><p class="lede">${u("d5")}</p>
      <ul class="rows big">
        ${row(u("checklist"), u("p3b"), `<a class="btn" href="#/checklist">${u("checklist")}</a>`)}
        ${row(u("rHot"), u("rHotSub"), `<a class="btn alt" href="#/hotlines">${u("hotlines")}</a>`)}
      </ul>`;
    return `
      <ol class="stepper" aria-label="${u("planTitle")}">${names.map((n, i) => `
        <li class="jh ${i + 1 === step ? "cur" : ""} ${i + 1 < step ? "past" : ""}"><button data-step="${i + 1}" ${i + 1 > 1 && !ready ? "disabled" : ""} ${i + 1 === step ? 'aria-current="step"' : ""}><span class="dot">${i + 1 < step ? "&#10003;" : i + 1}</span><span class="nm">${ji(STEP_ICON[i], 18)}<span>${n}</span></span></button></li>`).join("")}
      </ol>
      <section class="wiz">
        <p class="kicker">${u("stepWord")} ${step} ${u("of")} 5${ready && step > 1 ? ` &middot; ${esc(a.name)}, ${pref.mode === "online" ? "online" : u("f2f").toLowerCase()}` : ""}</p>
        ${body}
        <div class="wiz-nav">
          ${step > 1 ? `<button class="btn alt" data-step="${step - 1}">${u("back")}</button>` : "<span></span>"}
          ${step < 5 ? `<button class="btn big" data-step="${step + 1}" ${step === 1 && !ready ? "disabled" : ""}>${u("next")}</button>` : `<button class="btn big" data-act="finish">${u("finish")}</button>`}
        </div>
      </section>`;
  }

  function run() {
    const f2f = pref.mode === "f2f";
    return `
      <div class="run-head page-head">
        <div><h1>${u("run")}</h1><p class="muted">${u("runSub")} ${f2f ? u("f2fShown") : ""}</p></div>
        <div class="no-print timer-card" role="timer" aria-label="Session timer">
          <div class="timer" id="t">${fmt(tLeft)}</div>
          <div class="row" style="justify-content:center;margin:6px 0 0">
            <button class="btn" data-act="tstart">${tId ? u("pause") : u("start")}</button><button class="btn alt" data-act="treset">${u("reset")}</button>
          </div>
        </div>
      </div>
      <details class="short"><summary>${u("short")}</summary><ul>${K.shortOnTime.map(s => `<li>${t(s)}</li>`).join("")}</ul></details>
      ${K.parts.map((p, i) => `
        <div class="card part tone-${PART_TONE[i]}">
          <button class="part-head" data-toggle="${i}" aria-expanded="true" aria-controls="p${i}"><span class="clock">${clock(starts()[i])}</span><h2>${esc(p.name)}</h2><span class="muted small">${u("slides")} ${p.slides} &middot; ${p.min} min <span class="chev" aria-hidden="true">&#9662;</span></span></button>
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

  function keys() { return `<div class="page-head"><h1>${u("keys")}</h1></div>${keysBody()}`; }
  function keysBody() {
    const pile = (cls, title, ids) => ids ? `<div class="pile ${cls}"><h3>${title}</h3><ol>${ids.map(n => `<li value="${n}">${esc(K.cards[n])}</li>`).join("")}</ol></div>` : "";
    return `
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
      <div class="grid g2">${K.hotlines.map(h => `<div class="card hot-card jh">${ji("phone", 28)}<div class="hot">${t(h.num)}</div><b>${t(h.name)}</b><p class="muted small">${t(h.note)}</p></div>`).join("")}</div>
      <div class="card"><h2>${u("report3")}</h2><ol>${K.reportSteps.map(s => `<li>${L(s)}</li>`).join("")}</ol>
        <p class="small muted">${u("not1326")}</p></div>
      <div class="card"><h2>${u("byType")}</h2><div class="table-wrap"><table><tr><th>${u("scam")}</th><th>${u("reportTo")}</th></tr>
        ${K.channels.map(r => `<tr><td>${t(r[0])}</td><td>${t(r[1])}</td></tr>`).join("")}
      </table></div><p class="small">${u("always")}</p></div>`;
  }

  // ---------- Jiggicons (free set) ----------
  const ji = (name, size = 24, variant = "duotone") => `<jigg-icon name="${name}" variant="${variant}" size="${size}" animate="none" aria-hidden="true"></jigg-icon>`;
  let sound = store.get("sound", false) === true;
  const applySound = () => {
    document.querySelectorAll("jigg-icon").forEach(i => { if (sound) i.setAttribute("sound", ""); else i.removeAttribute("sound"); });
    const b = document.getElementById("soundbtn");
    if (b) { b.setAttribute("aria-pressed", String(sound)); b.querySelector(".sl").textContent = u(sound ? "soundOn" : "soundOff"); b.classList.toggle("on", sound); b.setAttribute("aria-label", u(sound ? "soundOn" : "soundOff")); }
  };
  let lastJh = null;
  document.addEventListener("mouseover", e => {
    const h = e.target.closest && e.target.closest(".jh");
    if (h === lastJh) return; lastJh = h;
    const i = h && h.querySelector("jigg-icon");
    if (i && i.play) i.play();
  });
  document.addEventListener("focusin", e => { const h = e.target.closest && e.target.closest(".jh"); const i = h && h.querySelector("jigg-icon"); if (i && i.play) i.play(); });

  const STEP_ICON = ["calendar", "laptop", "folder", "megaphone", "trophy"];
  const AT_ICON = { magdamot: "lock", magduda: "eye", mangisnab: "door", magsumbong: "bell" };
  // ---------- Modal ----------
  let modalOpener = null;
  function openModal(which) {
    let d = document.getElementById("modal");
    if (!d) { d = document.createElement("dialog"); d.id = "modal"; d.setAttribute("aria-labelledby", "modal-t"); document.body.appendChild(d); d.addEventListener("close", () => { document.body.classList.remove("noscroll"); if (modalOpener) modalOpener.focus(); }); }
    modalOpener = document.activeElement;
    d.innerHTML = `<div class="modal-box"><div class="modal-head"><h2 id="modal-t">${u("keys")}</h2><button class="modal-x" data-close aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg></button></div><div class="modal-body">${keysBody()}</div></div>`;
    document.body.classList.add("noscroll");
    d.showModal();
    d.querySelector(".modal-body").scrollTop = 0;
  }
  function closeModal() { const d = document.getElementById("modal"); if (d && d.open) d.close(); }
  // ---------- Router + chrome ----------
  const routes = { home, study, kit, run, keys, checklist, hotlines };
  function chrome(r) {
    document.documentElement.lang = lang === "tl" ? "fil" : "en";
    document.querySelectorAll("#nav a, .footnav a").forEach(a => {
      const key = a.getAttribute("href").replace("#/", "");
      a.textContent = u(key);
      if (key === r) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.querySelectorAll("#langswitch button").forEach(b => { b.classList.toggle("on", b.dataset.lang === lang); b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    const f = document.getElementById("foot-text"); if (f) f.textContent = u("footer");
    const fa = document.getElementById("foot-atts");
    if (fa) fa.innerHTML = `<h2>${u("attitudes")}</h2><div class="fa-row">${K.attitudes.map(x => `<div class="fa jh ${x.id}"><b>${ji(AT_ICON[x.id], 22)}${x.name}</b>${lang === "en" && x.gloss ? `<span class="fa-g">${esc(x.gloss)}</span>` : ""}<span>${t(x.line)}</span></div>`).join("")}</div>`;
    document.querySelectorAll("[data-ui]").forEach(el => { el.textContent = u(el.dataset.ui); });
    applySound();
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
    const op = e.target.closest("[data-open]");
    if (op) { e.preventDefault(); openModal(op.dataset.open); return; }
    const mc = e.target.closest("[data-close]");
    if (mc || e.target.id === "modal") { closeModal(); return; }
    const sk = e.target.closest(".skip");
    if (sk) { e.preventDefault(); $app.focus(); return; }
    const b = e.target.closest("button,[data-toggle]");
    if (!b) return;
    if (b.id === "soundbtn") { sound = !sound; store.set("sound", sound); applySound(); const i = b.querySelector("jigg-icon"); if (i && i.play) i.play(); return; }
    if (b.dataset.ag !== undefined) {
      const i = +b.dataset.ag, d = document.getElementById("ag" + i), on = d.hidden;
      d.hidden = !on; b.setAttribute("aria-expanded", String(on)); on ? agOpen.add(i) : agOpen.delete(i); return;
    }
    if (b.dataset.lang) { lang = b.dataset.lang; store.set("lang", lang); render(true); return; }
    if (!$app.contains(b)) return;
    if (b.dataset.aud) { pref.audience = b.dataset.aud; store.set("pref", pref); render(true); }
    if (b.dataset.sstep) { store.set("studyStep", +b.dataset.sstep); render(false); return; }
    if (b.dataset.step) { store.set("kitStep", +b.dataset.step); render(false); return; }
    if (b.dataset.mode) { pref.mode = b.dataset.mode; store.set("pref", pref); render(true); }
    if (b.dataset.toggle) { const p = document.getElementById("p" + b.dataset.toggle); p.hidden = !p.hidden; b.setAttribute("aria-expanded", !p.hidden); }
    if (b.dataset.video) {
      const slot = document.getElementById(b.dataset.slot);
      slot.innerHTML = `<div class="video"><iframe src="${preview(b.dataset.video)}" title="${u("watch")}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`;
    }
    if (b.dataset.copy) { navigator.clipboard?.writeText(b.dataset.copy); b.textContent = u("copied"); }
    switch (b.dataset.act) {
      case "side": { const ui = store.get("ui", {}); ui.side = ui.side === false; store.set("ui", ui); render(true); break; }
      case "glance": { const ui = store.get("ui", {}); ui.glance = !ui.glance; store.set("ui", ui); render(true); break; }
      case "finish": store.set("kitStep", 1); location.hash = "#/home"; break;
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
    if (e.target.dataset.pick) { pref[e.target.dataset.pick] = e.target.value || null; store.set("pref", pref); render(true); return; }
    if (e.target.dataset.study) {
      const d = store.get("study", {}); d[e.target.dataset.study] = e.target.checked; store.set("study", d); render(true); return;
    }
    const id = e.target.dataset.check; if (!id) return;
    const done = store.get("check", {}); done[id] = e.target.checked; store.set("check", done);
  });

  render();
})();
