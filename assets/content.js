// Scam Ready ASEAN: Master Trainer content.
// Sources: SmartCT Express Training kit (facilitator script, 8 Dec 2026) and the
// Master Trainer offline module folder (videos + guides, Modules 1 to 6).
// Any text field can be a plain string (same in both languages) or { en, tl }.
window.KIT = {
  folder: "https://drive.google.com/drive/folders/1wbpZ1aquRigihS3MLcQEIH5PqWVLFDxl",
  modulesFolder: "https://drive.google.com/drive/folders/1OulFPqsXI1NOthsgXtaWNPRpW68Ns4zw",
  script: "https://drive.google.com/file/d/1KMyXNbaWTXRqkPSY7jIHTSbYZhUUNRT7/view",

  attitudes: [
    { id: "magdamot", gloss: "Be stingy with your details", name: "Magdamot", color: "#e0563b",
      line: { en: "Think, don't get carried away.", tl: "Mag-isip, hindi padala." },
      points: [
        { en: "Never give out your OTP, PIN, password or other codes.", tl: "Huwag ibigay ang OTP, PIN, password at iba pang codes." },
        { en: "Think twice before clicking a link or scanning a QR.", tl: "Think twice bago mag-click ng link o mag-scan ng QR." },
        { en: "Verify before you trust.", tl: "Verify muna bago magtiwala." }] },
    { id: "magduda", gloss: "Be doubtful", name: "Magduda", color: "#f2a541",
      line: { en: "When in doubt, don't go ahead.", tl: "Kapag may duda, wag ituloy." },
      points: [
        { en: "Check the source.", tl: "Check the source." },
        { en: "Too good to be true? It's probably a scam.", tl: "Too good to be true? Malamang scam 'yan." },
        { en: "Confirm through official channels, not a post.", tl: "Confirm sa official channels, hindi sa post lang." }] },
    { id: "mangisnab", gloss: "Snub strangers", name: "Mang-isnab", color: "#3a86c8",
      line: { en: "Not every call or message is meant for you.", tl: "Hindi lahat ng tawag o mensahe ay para sa'yo." },
      points: [
        { en: "Don't answer calls from unknown numbers.", tl: "Wag sagutin ang tawag mula sa unknown numbers." },
        { en: "Don't reply to messages from unknown senders.", tl: "Wag mag-reply sa messages mula sa hindi kilala." },
        { en: "Ignore, delete and block.", tl: "Ignore, delete at block." }] },
    { id: "magsumbong", gloss: "Report it", name: "Magsumbong", color: "#2f9e6b",
      line: { en: "Report the scam so no one else falls for it.", tl: "Isumbong ang scam, para walang mabiktima." },
      points: [
        { en: "Report scams to 1326 (24/7 hotline).", tl: "Report scams sa 1326 (24/7 hotline)." },
        { en: "Report it on the platform where it happened.", tl: "I-report sa platform kung saan ito nangyari." },
        { en: "Be a voice for change.", tl: "Maging boses ng pagbabago." }] }
  ],

  audiences: [
    { id: "mixed", name: "Mixed",
      tip: { en: "Mixed group. Use the Mixed deck; its 'What if' slide uses the Adults scenarios.",
             tl: "Halo-halong grupo. Gamitin ang Mixed deck; ang 'What if' slide ay galing sa Adults set." },
      decks: { online: "1hDMNdrohLiEyzqeOdHBTbOYrfeXx5nxe", f2f: "1VvUX_Om7oFMwANWwOGm4o6gjk6h0k35d" } },
    { id: "adults", name: "Adults",
      tip: { en: "What if: a child seems to be in danger, a parent asks for confidential info, a relative messages from a new number, an invoice attachment.",
             tl: "What if: parang nasa panganib ang anak, humihingi ng confidential info ang magulang, nag-message ang kamag-anak mula sa bagong number, may invoice attachment." },
      decks: { online: "1aFyx494996yNQVUkg633r8ylGfd-UDqS", f2f: "1EGC4OdREpyNM9_1qROQR9HxnFgmHh6nC" } },
    { id: "seniors", name: "Seniors",
      tip: { en: "Calm, warm and reassuring. Speak slowly, avoid jargon, encourage them to ask family for help. Online: let them unmute or have a family member type.",
             tl: "Mahinahon, mainit at nakakapanatag ang tono. Bagalan ang pagsasalita, iwasan ang jargon, at hikayatin silang humingi ng tulong sa pamilya. Online: hayaang mag-unmute o kapamilya ang mag-type." },
      decks: { online: "1Sk-lYPfCWfmhA4t2feiUIAP-Oqo1g6mC", f2f: "1eYBFhZo5ipJjAMwJ-SmRqRy0RZvuupa9" } },
    { id: "youth1520", name: "Youth 15-20",
      tip: { en: "Lively, like friends, relatable. Don't lecture. Turn activities into games or challenges and let them talk.",
             tl: "Masigla, parang barkada, at relatable. Wag silang i-lecture. Gawing laro o challenge ang mga activity." },
      decks: { online: "103feW_IdN1HMYpaMy9XiTIAI2T7b3g7Z", f2f: "17MyhJkkVkriJKaQSKLoK8C35tojqcTjh" } },
    { id: "youth2135", name: "Youth 21-35",
      tip: { en: "Young professionals: job and task scams, online selling, e-wallets.",
             tl: "Young professionals: job at task scams, online selling, e-wallets." },
      decks: { online: "1qhewVTiQNq2A9kWrN8pcRTkUsbAjgL3S", f2f: "18CuXYgR7O6gFUH0QaG8AQ9s3Ci2wgoeN" } }
  ],

  // Training of Trainers: the six Scam Ready ASEAN modules (offline videos + guides).
  modules: [
    { n: 1, name: "Understand", video: "1Gud1mrAkRPsW0KsmUp_LgBrmw_QOKIEh",
      about: { en: "What scams are, how they work and who they target.", tl: "Ano ang scam, paano ito gumagana at sino ang target." },
      files: [
        ["guide", "1OGWeupp4jArQUbcuE_Foa_xq6_im5tZZ"], ["focus", "14ozhwiqi18kqXylx20hxv-Lvq8qok-f2"],
        ["ind", "1L_K2iQbDdGv6qkhLnZaVF7NYKR-JF3-q", "My Scam Risk Reflection"], ["grp", "1OQlxF3DDTrqwGA-XNEWHqBc9Vj6bd1vS", "Scam Story Deconstruction"]] },
    { n: 2, name: "Identify", video: "1qstirWEFtrEdV-cn-rFkUr_tJ2lRlUnk", express: true,
      about: { en: "Pause before you act, changing red flags, phishing channels, common PH scams.", tl: "Huminto bago kumilos, nagbabagong red flags, phishing channels, karaniwang scams sa PH." },
      files: [
        ["guide", "1sMFwyA9MP1TmTzQAiR3WKlyFgMFBLVii"], ["focus", "1cv6CIgrCuHqHVEKuygkz290yniE6ymcC"],
        ["ind", "17y-vdNXS_FTuyoS6sQZDrbnuWkJFM6ri", "Spot the Red Flags"]] },
    { n: 3, name: "Prevent", video: "1Zy1bvXtZrUNH9KnluhvRy3_XZkzRyGrr",
      about: { en: "Strong passphrases, MFA, updates and habits that keep scammers out.", tl: "Matibay na passphrase, MFA, updates at habits para hindi makapasok ang scammer." },
      files: [
        ["guide", "1jL3gK8Ht4n3UI-Ht8ZGJjPrA6GpCjoAh"], ["focus", "1GhugpHojP-6H_-Y45k1kwLKr1zSjSEaI"],
        ["ind", "15JH3Zr36YtZgCwrDV5OtONExQjpAN5AM", "My Scam Strong Checklist"], ["grp", "1yLAtBZ_askxiM7lGMz9qZDd8uMQ3ujBL", "Scam Strong Prevention Summary"]] },
    { n: 4, name: "Respond & Report", video: "1lk4RmX0CmjlTth_Wu4PBVnDkoyfM_3-6", express: true,
      about: { en: "The first five minutes, the report pathway, CARE and recovery scams.", tl: "Unang limang minuto, report pathway, CARE at recovery scams." },
      files: [
        ["guide", "1gE6hAAvvVmXkKOIrWV2BSESUbIOZVjRj"], ["focus", "1aafiV7ssowthl-VenGIHGT9VgFaswgX3"],
        ["ind", "1058qwh6IGd6DwYvpNcZPRb1Zkvg9BjzX", "My Personal Response Plan"], ["grp", "1ybtWUUAf6o-1z2RG4yZFfNO0bbLXPjZV", "What Should I Do Next? (Action Cards)"]] },
    { n: 5, name: "Support", video: "1glXLsH30vpTBP5Kn9NkJ1-tj1FzuAA5W",
      about: { en: "Helping others: becoming a Scam Strong champion in your community.", tl: "Pagtulong sa iba: maging Scam Strong champion sa komunidad." },
      files: [
        ["guide", "1PdozyHGdAuZ7CXOnDH1HUMPP5DQvYRr-"],
        ["ind", "1b6tpsmOioz4UfZdlBFzLMQyZmFAhkghi", "Who Can I Help?"], ["grp", "1VLbERvNQ1OFnUUZDppzdUj4Js42egFQR", "How to be a Scam Strong Champion"]] },
    { n: 6, name: "Soft Skills", video: "1ntnXixXBgKcVE1RlZqh4e31UoxigHv_W",
      about: { en: "Facilitation skills for Master Trainers. For shortened training, focus on Modules 2 and 4.", tl: "Facilitation skills para sa Master Trainers. Sa shortened training, Modules 2 at 4 ang pagtuunan." },
      files: [["guide", "19nBAqPZqgrgHZs2XMrcZsD7Xl2ZZmUiH"]] }
  ],

  // Express Training prep after the modules.
  prep: [
    { id: "p1", url: "https://drive.google.com/file/d/1KMyXNbaWTXRqkPSY7jIHTSbYZhUUNRT7/view", mins: 30,
      title: { en: "Read the Express Training facilitator script", tl: "Basahin ang Express Training facilitator script" },
      what: { en: "Taglish, slide by slide, with SAY / ASK / DO cues and timings.", tl: "Taglish, slide by slide, may SAY / ASK / DO cues at timings." } },
    { id: "p2", url: "https://drive.google.com/file/d/1hDMNdrohLiEyzqeOdHBTbOYrfeXx5nxe/view", mins: 30,
      title: { en: "Click through the Mixed Online deck", tl: "I-browse ang Mixed Online deck" },
      what: { en: "Read hidden slides 1, 2 and 22 first. Notes hold the full script.", tl: "Basahin muna ang hidden slides 1, 2 at 22. Nasa notes ang buong script." } },
    { id: "p3", url: "https://bit.ly/BSR_PlayWithSmartCTs", mins: 20,
      title: { en: "Play the Be Scam Ready game", tl: "Laruin ang Be Scam Ready game" },
      what: { en: "Participants must play it to count as completers.", tl: "Kailangang laruin ito ng participants para mabilang na completer." } },
    { id: "p4", url: "", mins: 60,
      title: { en: "Practice run", tl: "Practice run" },
      what: { en: "Run the 60 minutes with family or friends using the Run of show page and timer.", tl: "Subukan ang 60 minuto kasama ang pamilya o kaibigan gamit ang Run of show at timer." } }
  ],

  printables: [
    { name: "Spot the Red Flags (Module 2)", use: { en: "Identify activity, 5 minutes solo", tl: "Identify activity, 5 minuto mag-isa" }, id: "18zogZvnYVJUpmmEceRQkD7uwUdI8uOCi" },
    { name: "What Should I Do Next? Action Cards (Module 4)", use: { en: "Card sort: 4 personas, 19 actions", tl: "Card sort: 4 persona, 19 actions" }, id: "1KslmG3vJLMBAAm9j3eUfMkNFNUJO1XsG" },
    { name: "My Personal Response Plan (Module 4)", use: { en: "Take-home worksheet", tl: "Pang-take-home na worksheet" }, id: "1TuAYULCsuqYzo-2LdjRqP5n5Y2aBUBvK" }
  ],

  links: [
    { name: "Be Scam Ready game", url: "https://bit.ly/BSR_PlayWithSmartCTs", when: { en: "QR slide and closing", tl: "QR slide at closing" } },
    { name: "Registration and pre-assessment", url: "", when: { en: "Slide 4, before you start", tl: "Slide 4, bago magsimula" } },
    { name: "Post-assessment", url: "", when: "Slide 45 (online) / 47 (F2F)" },
    { name: "Human interest story form", url: "", when: { en: "After the post-assessment", tl: "Pagkatapos ng post-assessment" } },
    { name: "Scam Ready ASEAN learning platform", url: "", when: { en: "Not live yet. SmartCT will send it.", tl: "Hindi pa live. Ipapadala ng SmartCT." } }
  ],

  hotlines: [
    { num: "1326", name: "I-ARC / CICC scam hotline", note: { en: "24/7, toll-free. Also eReport in the eGovPH app.", tl: "24/7, toll-free. Pwede ring eReport sa eGovPH app." } },
    { num: "(02) 8723-0401", name: "PNP Anti-Cybercrime Group", note: { en: "File a criminal complaint.", tl: "Mag-file ng criminal complaint." } },
    { num: "(02) 8523-8231", name: "NBI", note: "Cybercrime Division." },
    { num: { en: "Your bank", tl: "Bangko mo" }, name: { en: "Bank or e-wallet fraud line", tl: "Fraud line ng bangko o e-wallet" },
      note: { en: "Back of your card or in the official app. Call first if money moved.", tl: "Nasa likod ng card o sa official app. Unahing tawagan kung may napadalang pera." } }
  ],

  // Run of show, online numbering. Taglish lines are from the SmartCT script.
  parts: [
    { name: "Opening", slides: "3 to 8", min: 8, items: [
      { s: 3, t: "Title + icebreaker",
        say: { en: "In the chat: what's the most annoying or weirdest spam or scam message you got this week?", tl: "Sa chat: ano ang pinaka-nakakainis o pinaka-weird na spam o scam message na natanggap ninyo ngayong linggo?" },
        note: { en: "Remind them not to post account numbers or OTPs in chat. If recording, say so now.", tl: "Paalala: huwag mag-post ng account number o OTP sa chat. Kung nagre-record, sabihin ngayon." } },
      { s: 4, t: "Pre-assessment and registration",
        say: { en: "Please click the link or scan the QR code. It only takes about five minutes.", tl: "Paki-click po ang link o i-scan ang QR code. Mga limang minuto lang po ito." },
        note: "Session code: SC07 + DDMM + session letter (e.g. SC071512A)." },
      { s: 5, t: "Your facilitator today",
        say: { en: "I'm [name], a Scam Ready ASEAN Master Trainer. [Why scam safety matters to you.]", tl: "Ako po si [pangalan], Master Trainer ng Scam Ready ASEAN. [Bakit mahalaga sa iyo ang scam safety.]" } },
      { s: 6, t: "About Scam Ready ASEAN",
        say: { en: "A regional programme of the ASEAN Foundation with support from Google.org. In the Philippines, SmartCT is the Local Implementing Partner.", tl: "Regional program ng ASEAN Foundation, with support from Google.org. Sa Pilipinas, SmartCT ang Local Implementing Partner." },
        note: "US$23.6B lost in SEA (2024). 40,000 Filipinos via 120 MTs." },
      { s: 7, t: "Two skills in 60 minutes",
        say: { en: "First, learn to pause and check before acting. Second, know what to do in the first five minutes.", tl: "Una, huminto at mag-check bago kumilos. Pangalawa, malaman ang gagawin sa unang limang minuto." } },
      { s: 8, t: "Four attitudes", say: "Magdamot! Magduda! Mang-isnab! Magsumbong!",
        ask: { en: "Which of these do you already do? Which is hardest for you?", tl: "Alin dito ang ginagawa na ninyo? Alin ang pinakamahirap?" } }
    ]},
    { name: "Identify", slides: "9 to 20", min: 15, items: [
      { s: 9, t: "Identify",
        ask: { en: "'Your account will be locked in 1 hour.' Do you click right away, or wait?", tl: "'Ma-lo-lock ang account mo in 1 hour.' Click agad, o naghihintay muna?" },
        say: { en: "Scammers win when we rush.", tl: "Ang scammer, panalo kapag nagmamadali tayo." } },
      { s: 10, t: "Poll: what do you do first?",
        note: { en: "A click, B reply, C ignore and check via official app, D forward to family. Safest: C.", tl: "A click, B reply, C i-ignore at i-check sa official app, D i-forward sa pamilya. Pinakaligtas: C." },
        f2f: { en: "Hands-up poll.", tl: "Itaas ang kamay sa bawat option." } },
      { s: 11, t: "Make Better Decisions", badge: "magduda",
        say: { en: "Pause before replying. Notice how you feel. Verify the claim a trusted way.", tl: "Huminto bago sumagot. Pansinin ang nararamdaman. I-verify sa trusted na paraan." } },
      { s: 12, t: "What if... (audience scenarios)", badge: "magduda",
        say: { en: "Pause. Notice the emotion. Separate the claim from the person. Verify through an official channel.", tl: "Pause. Pansinin ang emosyon. Ihiwalay ang claim sa tao. I-verify gamit ang official na paraan." },
        note: { en: "Scenarios change per audience deck.", tl: "Iba-iba ang scenarios bawat audience deck." } },
      { s: 13, t: "Trust the No instinct", badge: "magdamot",
        say: { en: "You're allowed to say no and hang up. Your OTP, PIN and password are never lent out.", tl: "May permiso kayong humindi at ibaba ang tawag. Ang OTP, PIN at password mo, hindi pinapahiram." } },
      { s: 14, t: "AI makes scams look real", badge: "magduda",
        say: { en: "Don't rely on looks. Ask: is there urgency, a request for money or info, a demand for secrecy?", tl: "Wag umasa sa itsura. Tingnan: may urgency ba, may hinihinging pera o info, may pinapa-sekreto ba?" } },
      { s: 15, t: "Watch the request", badge: "magdamot",
        say: { en: "Safe account? Release fee? Gift card, crypto or unknown QR? All red flags.", tl: "Safe account? Release fee? Gift card, crypto o QR? Red flag lahat 'yan." } },
      { s: 16, t: "Authority impersonation", badge: "magduda",
        say: { en: "The person making the claim must not be the one telling you how to check it.", tl: "Ang taong nagke-claim ay hindi dapat siya ring magsasabi kung paano mo siya iche-check." },
        warn: { en: "Slide shows 'NSRC 997' (Malaysia). Say 1326 instead.", tl: "May 'NSRC 997' (Malaysia) sa slide. 1326 ang sabihin." } },
      { s: 17, t: "Verify with a number you found", badge: "magduda",
        say: { en: "Use a saved number, the back of your card, the official app. It's fine to ask a grandchild first!", tl: "Number na naka-save, likod ng card, official app. Okay lang pong itanong muna sa apo!" },
        warn: { en: "Slide lists ScamShield 1799 and 977 (not PH). Point to 1326 only.", tl: "May ScamShield 1799 at 977 sa slide (hindi PH). 1326 lang ang ituro." } },
      { s: 18, t: "Random vs targeted", badge: "mangisnab",
        say: { en: "Reply even once, even 'Who's this?', and it becomes a targeted attack. Mang-isnab!", tl: "Kapag nag-reply ka, kahit 'Sino 'to?' lang, nagiging targeted attack na. Mang-isnab!" } },
      { s: 19, t: "How phishing reaches you", badge: "mangisnab",
        say: { en: "Smishing, vishing, email, social media. One goal: your data, OTP, login.", tl: "Smishing, vishing, email, social media. Iisa ang goal: data, OTP, login." } },
      { s: 20, t: "12 common PH scams", badge: "magduda",
        ask: { en: "Which two do you see or hear about most?", tl: "Alin ang dalawang pinakamadalas ninyong nakikita?" } }
    ]},
    { name: "Identify activities", slides: "21 to 29", min: 12, items: [
      { s: 21, t: "Spot the Red Flags",
        say: { en: "5 minutes, on your own, find as many red flags as you can.", tl: "5 minuto, mag-isa, hanapin ang pinakamaraming red flags." },
        note: { en: "Group answers: 'what the message looks like' vs 'what it asks me to do'. Key on the Answer keys page.", tl: "Ipangkat ang sagot: 'itsura ng message' vs 'ano ang pinapagawa sa akin'. Nasa Answer keys ang sagot." },
        f2f: { en: "Hands up: five? eight? ten? Last hand up shares first.", tl: "Itaas ang kamay: lima? walo? sampu? Ang huling nakataas ang unang magshe-share." } },
      { s: "23-28", t: "Scam or Legit? x3",
        say: { en: "Think on your own for 20 seconds, then answer SCAM or LEGIT.", tl: "Mag-isip muna ng 20 segundo, tapos SCAM o LEGIT." },
        note: { en: "1 Bank SMS: SCAM (Mang-isnab). 2 OTP SMS: LEGIT only if you started it (Magdamot). 3 Free pre-loaded prize: SCAM (Magdamot).", tl: "1 Bank SMS: SCAM (Mang-isnab). 2 OTP SMS: LEGIT kung ikaw ang nag-transact (Magdamot). 3 Libreng pre-loaded prize: SCAM (Magdamot)." },
        f2f: { en: "Stand for SCAM, stay seated for LEGIT.", tl: "Tumayo kung SCAM, nakaupo kung LEGIT." } },
      { s: 29, t: "Be Scam Ready QR (optional)",
        say: { en: "Play Be Scam Ready at home with your family!", tl: "Laruin ninyo ang Be Scam Ready sa bahay, kasama ang pamilya!" } }
    ]},
    { name: "Checkpoint 1", slides: "30", min: 1, items: [
      { s: 30, t: "GCash lock text",
        ask: { en: "'Your GCash will be locked today. Verify here: gcash-verify.ph.' Which attitude stops this?", tl: "'Your GCash will be locked today. Verify here: gcash-verify.ph.' Aling attitude ang makakapigil?" },
        say: { en: "You're all right! Do even one of these and the scammer loses.", tl: "Tama kayong lahat! Kahit isa lang dito ang gawin mo, talo na ang scammer." } }
    ]},
    { name: "Respond & Report", slides: "31 to 36", min: 10, items: [
      { s: 31, t: "Poll: first contact",
        note: { en: "A police, B bank or e-wallet, C scammer, D friend. Answer: B.", tl: "A pulis, B bangko o e-wallet, C scammer, D kaibigan. Sagot: B." },
        say: { en: "Every minute counts.", tl: "Bawat minuto, mahalaga." } },
      { s: 32, t: "Respond", badge: "mangisnab",
        say: { en: "Cut off contact. Secure your money and accounts. Protect your identity.", tl: "Putulin ang komunikasyon. I-secure ang pera at accounts. Protektahan ang identity." } },
      { s: 33, t: "Report pathway", badge: "magsumbong",
        say: { en: "Screenshot everything. Don't delete the conversation yet! Keep the case number.", tl: "I-screenshot ang lahat. Wag munang i-delete ang conversation! Itago ang case number." } },
      { s: 34, t: "Report in three steps", badge: "magsumbong",
        say: { en: "Bank or e-wallet. 1326 or eReport. PNP-ACG or NBI.", tl: "Bangko o e-wallet. 1326 o eReport. PNP-ACG o NBI." },
        note: { en: "A call to 1326 is not a criminal complaint. Do both.", tl: "Ang 1326 ay hindi pa criminal complaint. Gawin pareho." } },
      { s: 35, t: "Right channel", badge: "magsumbong",
        ask: { en: "Fake seller? (the app) Investment? (SEC) Gambling site? (PAGCOR)", tl: "Fake seller? (sa app) Investment? (SEC) Gambling site? (PAGCOR)" } },
      { s: 36, t: "Tools", badge: "magsumbong",
        say: { en: "1326, eReport in eGovPH, Whoscall, Scam Vault. Cover personal details before posting.", tl: "1326, eReport sa eGovPH, Whoscall, Scam Vault. Takpan ang personal details bago mag-post." } }
    ]},
    { name: "Checkpoint 2", slides: "37", min: 1, items: [
      { s: 37, t: "Tita lost P5,000",
        ask: { en: "Which attitude does tita need now?", tl: "Anong attitude ang kailangan ni tita?" },
        say: { en: "MAGSUMBONG! Nothing to be ashamed of. Smart people get scammed too.", tl: "MAGSUMBONG! Walang dapat ikahiya. Matatalino rin ang naloloko." } }
    ]},
    { name: "CARE and card sort", slides: "38 to 42", min: 18, items: [
      { s: 38, t: "CARE", say: "Compassion first. Reach the right support. Assemble the evidence. Expect another approach." },
      { s: 39, t: "Sort it together",
        ask: { en: "Card numbers: do NOW? Within 24 hours? NEVER?", tl: "Card numbers: gawin NGAYON? Within 24 oras? HINDING-HINDI?" },
        note: { en: "Don't correct yet. That's where the learning is.", tl: "Huwag munang itama. Diyan ang learning." },
        f2f: { en: "Optional 4-group printed sort (slides 40-41).", tl: "Optional: 4 grupo, printed cards (slides 40-41)." } },
      { s: 40, t: "Suggested sort",
        say: { en: "Call the bank first. Never pay to get money back.", tl: "Tawagan muna ang bangko. Huwag magbayad para mabawi ang pera." } },
      { s: 41, t: "Speed round",
        note: { en: "Dewi: tell her mother. Joshua: Wi-Fi, bank, embassy. Somchai: hang up, call bank. Aminah: call bank now, tell someone.", tl: "Dewi: sabihan ang nanay. Joshua: Wi-Fi, bangko, embassy. Somchai: ibaba ang tawag, tawagan ang bangko. Aminah: tawagan ang bangko ngayon, sabihan ang trusted person." } },
      { s: 42, t: "Personal Response Plan",
        say: { en: "Save your bank's fraud hotline and 1326 right now. Type 'done'.", tl: "I-save ngayon ang fraud hotline ng bangko ninyo at ang 1326. I-type ang 'done'." } }
    ]},
    { name: "Closing", slides: "43 to 47", min: 7, items: [
      { s: 43, t: "Attitudes recap",
        ask: { en: "Pick one attitude you'll practise this week.", tl: "Pumili ng isang attitude na gagawin ninyo ngayong linggo." } },
      { s: 44, t: "Save these numbers",
        say: { en: "1326, PNP-ACG, NBI, and your bank's number.", tl: "1326, PNP-ACG, NBI, at ang number ng bangko ninyo." } },
      { s: 45, t: "Post-assessment",
        say: { en: "Please use the same session code.", tl: "Parehong session code po ang gagamitin." } },
      { s: 46, t: "Share your story",
        note: { en: "Get signed consent before featuring anyone's story.", tl: "Kumuha ng signed consent bago i-feature ang kwento." } },
      { s: 47, t: "Thank you",
        say: { en: "When in doubt, don't go ahead. Stay safe, everyone!", tl: "Kapag may duda, wag ituloy. Ingat po tayong lahat!" } }
    ]}
  ],

  shortOnTime: [
    { en: "Use only one Scam or Legit example.", tl: "Isang example lang ang Scam or Legit." },
    { en: "Cut Spot the Red Flags to 3 minutes.", tl: "Gawing 3 minuto ang Spot the Red Flags." },
    { en: "Skip the speed round.", tl: "Laktawan ang speed round." },
    { en: "F2F: skip the group activity, do the whole-class sort.", tl: "F2F: laktawan ang group activity, gawin ang whole-class sort." }
  ],

  redFlags: [
    { id: "A1", title: "Bank security SMS", flags: ["Personal mobile number, not the bank", "'BLOCKED in 2 hours'", "Fake link secure-mybank-verify.co/my", "Asks for card number and TAC", "'Do not share this process'", "Grammar slips"] },
    { id: "A2", title: "Parcel delivery text", flags: ["Unknown foreign number", "12-hour deadline", "Fake link id-parcel-update.net", "Fee via e-wallet transfer", "No name, order or tracking number"] },
    { id: "A3", title: "E-wallet prize with QR", flags: ["Prize you never entered, 'promo team' on Telegram", "'Claim within today only'", "Scan QR and log in with e-wallet and OTP", "'Congratulation!' typo"] },
    { id: "B1", title: "Well-written email", flags: ["Lookalike domain mybank-alerts.com", "24-hour deadline", "Link in the email", "Asks for account number and OTP", "Generic 'Customer Security Team'"] },
    { id: "B2", title: "Professional recruiter", flags: ["You never applied", "USD 4,500, fully remote", "Interviews close Friday", "Chat only, no real interview", "'Refundable registration fee' via link"] },
    { id: "B3", title: "Buyer who paid too much", flags: ["Screenshot as 'proof'", "'Accidental' overpayment", "Send the difference to another account", "Rush before the courier arrives"] }
  ],
  keyPoints: [
    { en: "Good grammar does not mean legit (Set B).", tl: "Hindi porke maayos ang grammar ay legit na (Set B)." },
    { en: "Banks and e-wallets never ask for your OTP, TAC or PIN.", tl: "Hindi kailanman hihingin ng bangko o e-wallet ang OTP, TAC o PIN." },
    { en: "Check your real balance in your bank app, never a screenshot.", tl: "I-check ang totoong balance sa bank app, hindi sa screenshot." },
    { en: "Open the official app or call the official number yourself.", tl: "Ikaw mismo ang magbukas ng official app o tumawag sa official number." }
  ],
  scamOrLegit: [
    { ans: "SCAM", badge: "mangisnab", why: { en: "Banks never ask for info by SMS link. 'Avoid service interruption' is urgency.", tl: "Hindi hihingi ng info ang bangko sa SMS link. Urgency ang 'avoid service interruption'." } },
    { ans: { en: "LEGIT, if you asked for it", tl: "LEGIT, kung ikaw ang nag-request" }, badge: "magdamot", why: { en: "The OTP confirms your own transaction. Didn't request it? Call your bank. Never share it.", tl: "Kinukumpirma ng OTP na ikaw ang nag-transact. Hindi ka nag-request? Tawagan ang bangko. Wag ibigay kahit kanino." } },
    { ans: "SCAM", badge: "magdamot", why: { en: "Free pre-loaded prize, lookalike brand link, 'claim now before it's gone'.", tl: "Libreng pre-loaded prize, link na ginagaya ang brand, 'claim now before it's gone'." } }
  ],

  cards: {
    1: "Call your bank or e-wallet", 2: "Freeze or block your card", 3: "Stop all contact with the scammer",
    4: "Screenshot messages and payments", 5: "Change passwords, turn on MFA", 6: "Report the account on the platform",
    7: "Monitor your accounts", 8: "Tell someone you trust", 9: "Warn others, without sharing links",
    10: "Report to authorities, e.g. 1326", 11: "Wait for the scammer to pay back", 12: "Send more money to recover it",
    13: "Delete the messages and records", 14: "Close all accounts without talking to the bank", 15: "Share the scam links with others",
    16: "Call the national scam number", 17: "Answer the transaction alert right away", 18: "Check if your phone lost signal (SIM swap)",
    19: "Pay a recovery agent"
  },
  sorts: [
    { persona: "Aminah, 63",
      story: { en: "Sent money nine hours ago and told nobody. Sure it was her grandson's voice.", tl: "Nagpadala ng pera siyam na oras na ang nakalipas at walang sinabihan. Sigurado siyang boses ng apo niya." },
      now: [3, 1, 2, 4, 5], day: [6, 8, 10], never: [11, 12, 13, 19],
      point: { en: "It's not too late after nine hours. Call the bank now and tell someone she trusts.", tl: "Hindi pa huli kahit siyam na oras na. Tawagan ang bangko ngayon, sabihan ang trusted person." } },
    { persona: "Dewi, 17",
      story: { en: "Paid from a family e-wallet in her mother's name. Her mother does not know yet.", tl: "Nagbayad gamit ang family e-wallet na nakapangalan sa nanay niya. Hindi pa alam ng nanay." },
      now: [8, 3, 1, 2, 4, 5], day: [6, 10], never: [11, 12, 13, 19],
      point: { en: "Card 8 goes first: tell her mother. A trusted adult leads, and the e-wallet is in the mother's name.", tl: "Card 8 ang una: sabihan ang nanay. Trusted adult ang dapat manguna, at nasa pangalan ng nanay ang e-wallet." } },
    { persona: "Joshua, 24",
      story: { en: "At an airport abroad, no local SIM. The recruiter still holds his documents.", tl: "Nasa airport sa ibang bansa, walang local SIM. Hawak pa ng recruiter ang documents niya." },
      point: { en: "Get on Wi-Fi to reach the bank and a trusted person. The embassy can help with the documents.", tl: "Mag-Wi-Fi para makontak ang bangko at trusted person. Makakatulong ang embassy sa documents." } },
    { persona: "Somchai, 47",
      story: { en: "Still on the call. The caller says anyone who calls this a scam is a criminal.", tl: "Nasa tawag pa. Sabi ng caller, kriminal daw ang magsasabing scam ito." },
      point: { en: "Hang up, whatever the caller says. Then call the bank on a number he found himself.", tl: "Ibaba ang tawag, kahit ano pa ang sabihin. Tapos tawagan ang bangko gamit ang number na siya mismo ang naghanap." } }
  ],

  checklist: {
    before: [
      { en: "Make your own copy of the deck (File > Make a copy)", tl: "Gumawa ng sariling kopya ng deck (File > Make a copy)" },
      { en: "Read hidden slides 1 and 2", tl: "Basahin ang hidden slides 1 at 2" },
      { en: "Open every link on slide 1 and copy them to a notepad", tl: "Buksan ang lahat ng link sa slide 1 at kopyahin sa notepad" },
      { en: "Verify hotlines: 1326, PNP-ACG, NBI", tl: "I-verify ang hotlines: 1326, PNP-ACG, NBI" },
      { en: "Add your session code on slides 4 and 45 (F2F: 4 and 47)", tl: "Ilagay ang session code sa slides 4 at 45 (F2F: 4 at 47)" },
      { en: "Fix slides 16 and 17: remove non-PH hotlines", tl: "Ayusin ang slides 16 at 17: tanggalin ang hindi PH na hotlines" },
      { en: "Print worksheets and action cards only if you will use them", tl: "I-print lang ang worksheets at action cards kung gagamitin" }
    ],
    after: [
      { en: "Share the story form", tl: "I-share ang story form" },
      { en: "Collect registration and pre/post-assessment (offline: SmartCT forms)", tl: "Kolektahin ang registration at pre/post-assessment (offline: SmartCT forms)" },
      { en: "Report the session to SmartCT with photos and feedback", tl: "I-report ang session sa SmartCT kasama ang photos at feedback" },
      { en: "Log completers toward your target", tl: "Itala ang completers para sa target mo" },
      { en: "Ask questions in the MT Viber group", tl: "Magtanong sa MT Viber group" }
    ]
  },

  reportSteps: [
    { en: "<b>Your bank or e-wallet.</b> Official fraud channel first, to try to stop the transfer.", tl: "<b>Bangko o e-wallet mo.</b> Unahin ang official fraud channel para subukang pigilan ang transfer." },
    { en: "<b>Call 1326 or use eReport in eGovPH.</b> Routes your case to the right agency.", tl: "<b>Tumawag sa 1326 o gamitin ang eReport sa eGovPH.</b> Ipapasa sa tamang ahensya." },
    { en: "<b>File a complaint</b> with PNP Anti-Cybercrime Group or NBI Cybercrime Division.", tl: "<b>Mag-file ng complaint</b> sa PNP Anti-Cybercrime Group o NBI Cybercrime Division." }
  ],
  channels: [
    ["Online shopping", { en: "Seller in the app", tl: "I-report ang seller sa app" }],
    ["Fake delivery", { en: "The courier", tl: "Sa courier" }],
    ["Call scam", "1326"],
    [{ en: "Task or job", tl: "Task o job" }, { en: "The recruiter or listing", tl: "I-report ang recruiter o listing" }],
    ["Investment", "SEC"],
    ["Love scam", { en: "Profile in the app", tl: "I-report ang profile sa app" }],
    ["Loan", "SEC"],
    ["Impersonation", { en: "Fake account in the app", tl: "I-report ang fake account sa app" }],
    ["Travel", { en: "The platform", tl: "Sa platform" }],
    ["Charity", { en: "The platform", tl: "Sa platform" }],
    ["Middleman", { en: "Transaction in the app", tl: "I-report ang transaction sa app" }],
    ["Online gambling", "PAGCOR"]
  ]
};
