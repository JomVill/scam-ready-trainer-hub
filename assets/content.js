// Scam Ready ASEAN Express Training: Master Trainer Kit content.
// Source: SmartCT Master Trainer Kit (Drive), facilitator script dated 8 Dec 2026.
window.KIT = {
  folder: "https://drive.google.com/drive/folders/1wbpZ1aquRigihS3MLcQEIH5PqWVLFDxl",
  script: "https://drive.google.com/file/d/1KMyXNbaWTXRqkPSY7jIHTSbYZhUUNRT7/view",

  attitudes: [
    { id: "magdamot", name: "Magdamot", color: "#e0563b", line: "Mag-isip, hindi padala.",
      points: ["Huwag ibigay ang OTP, PIN, password at iba pang codes.", "Think twice bago mag-click ng link o mag-scan ng QR.", "Verify muna bago magtiwala."] },
    { id: "magduda", name: "Magduda", color: "#f2a541", line: "Kapag may duda, wag ituloy.",
      points: ["Check the source.", "Too good to be true? Malamang scam 'yan.", "Confirm sa official channels, hindi sa post lang."] },
    { id: "mangisnab", name: "Mang-isnab", color: "#3a86c8", line: "Hindi lahat ng tawag o mensahe ay para sa'yo.",
      points: ["Don't answer calls from unknown numbers.", "Don't reply to messages from unknown senders.", "Ignore, delete and block."] },
    { id: "magsumbong", name: "Magsumbong", color: "#2f9e6b", line: "Isumbong ang scam, para walang mabiktima.",
      points: ["Report scams sa 1326 (24/7 hotline).", "I-report sa platform kung saan ito nangyari.", "Maging boses ng pagbabago."] }
  ],

  audiences: [
    { id: "mixed", name: "Mixed", persona: "Aminah, 63",
      tip: "Halo-halong grupo. Gamitin ang Mixed deck; ang 'What if' slide ay galing sa Adults set.",
      decks: { online: "1hDMNdrohLiEyzqeOdHBTbOYrfeXx5nxe", f2f: "1VvUX_Om7oFMwANWwOGm4o6gjk6h0k35d" } },
    { id: "adults", name: "Adults", persona: "Check slide 39/40 of your deck",
      tip: "What if: a child appears to be in danger, a parent requests confidential info, a relative messages from a new number, an invoice attachment.",
      decks: { online: "1aFyx494996yNQVUkg633r8ylGfd-UDqS", f2f: "1EGC4OdREpyNM9_1qROQR9HxnFgmHh6nC" } },
    { id: "seniors", name: "Seniors", persona: "Aminah, 63",
      tip: "Mahinahon, mainit at nakakapanatag ang tono. Bagalan ang pagsasalita, iwasan ang jargon, at hikayatin silang humingi ng tulong sa pamilya. Online: hayaang mag-unmute o kapamilya ang mag-type.",
      decks: { online: "1Sk-lYPfCWfmhA4t2feiUIAP-Oqo1g6mC", f2f: "1eYBFhZo5ipJjAMwJ-SmRqRy0RZvuupa9" } },
    { id: "youth1520", name: "Youth 15-20", persona: "Dewi, 17",
      tip: "Masigla, parang barkada, at relatable. Wag silang i-lecture. Gawing laro o challenge ang mga activity.",
      decks: { online: "103feW_IdN1HMYpaMy9XiTIAI2T7b3g7Z", f2f: "17MyhJkkVkriJKaQSKLoK8C35tojqcTjh" } },
    { id: "youth2135", name: "Youth 21-35", persona: "Check slide 39/40 of your deck",
      tip: "Young professionals: job and task scams, online selling, e-wallets.",
      decks: { online: "1qhewVTiQNq2A9kWrN8pcRTkUsbAjgL3S", f2f: "18CuXYgR7O6gFUH0QaG8AQ9s3Ci2wgoeN" } }
  ],

  printables: [
    { name: "Spot the Red Flags (Module 2)", use: "Identify activity, 5 minutes solo", id: "18zogZvnYVJUpmmEceRQkD7uwUdI8uOCi" },
    { name: "What Should I Do Next? Action Cards (Module 4)", use: "Card sort: 4 personas, 19 actions", id: "1KslmG3vJLMBAAm9j3eUfMkNFNUJO1XsG" },
    { name: "My Personal Response Plan (Module 4)", use: "Take-home worksheet", id: "1TuAYULCsuqYzo-2LdjRqP5n5Y2aBUBvK" }
  ],

  links: [
    { name: "Be Scam Ready game", url: "https://bit.ly/BSR_PlayWithSmartCTs", when: "QR slide and closing" },
    { name: "Registration and pre-assessment", url: "", when: "Slide 4, before you start" },
    { name: "Post-assessment", url: "", when: "Slide 45 (online) / 47 (F2F)" },
    { name: "Human interest story form", url: "", when: "After the post-assessment" },
    { name: "Scam Ready ASEAN learning platform", url: "", when: "Not live yet. SmartCT will send it." }
  ],

  hotlines: [
    { num: "1326", name: "I-ARC / CICC scam hotline", note: "24/7, toll-free. Also eReport in the eGovPH app." },
    { num: "(02) 8723-0401", name: "PNP Anti-Cybercrime Group", note: "File a criminal complaint." },
    { num: "(02) 8523-8231", name: "NBI", note: "Cybercrime Division." },
    { num: "Your bank", name: "Bank or e-wallet fraud line", note: "Back of your card or in the official app. Call first if money moved." }
  ],

  // Run of show, online numbering. F2F notes in `f2f`.
  parts: [
    { name: "Opening", slides: "3 to 8", min: 8, items: [
      { s: 3, t: "Title + icebreaker", say: "Sa chat: ano ang pinaka-nakakainis o pinaka-weird na spam o scam message na natanggap ninyo ngayong linggo?", note: "Paalala: huwag mag-post ng account number o OTP sa chat. Kung nagre-record, sabihin ngayon." },
      { s: 4, t: "Pre-assessment and registration", say: "Paki-click po ang link o i-scan ang QR code. Mga limang minuto lang po ito.", note: "Session code: SC07 + DDMM + session letter (e.g. SC071512A)." },
      { s: 5, t: "Your facilitator today", say: "Ako po si [pangalan], Master Trainer ng Scam Ready ASEAN. [Bakit mahalaga sa iyo ang scam safety.]" },
      { s: 6, t: "About Scam Ready ASEAN", say: "Regional program ng ASEAN Foundation, with support from Google.org. Sa Pilipinas, SmartCT ang Local Implementing Partner.", note: "US$23.6B lost in SEA (2024). 40,000 Filipinos via 120 MTs." },
      { s: 7, t: "Two skills in 60 minutes", say: "Una, huminto at mag-check bago kumilos. Pangalawa, malaman ang gagawin sa unang limang minuto." },
      { s: 8, t: "Four attitudes", say: "Magdamot! Magduda! Mang-isnab! Magsumbong!", ask: "Alin dito ang ginagawa na ninyo? Alin ang pinakamahirap?" }
    ]},
    { name: "Identify", slides: "9 to 20", min: 15, items: [
      { s: 9, t: "Identify", ask: "'Ma-lo-lock ang account mo in 1 hour.' Click agad, o naghihintay muna?", say: "Ang scammer, panalo kapag nagmamadali tayo." },
      { s: 10, t: "Poll: what do you do first?", note: "A click, B reply, C ignore and check via official app, D forward to family. Safest: C.", f2f: "Hands-up poll." },
      { s: 11, t: "Make Better Decisions", badge: "magduda", say: "Huminto bago sumagot. Pansinin ang nararamdaman. I-verify sa trusted na paraan." },
      { s: 12, t: "What if... (audience scenarios)", badge: "magduda", say: "Pause. Pansinin ang emosyon. Ihiwalay ang claim sa tao. I-verify gamit ang official na paraan.", note: "Scenarios change per audience deck." },
      { s: 13, t: "Trust the No instinct", badge: "magdamot", say: "May permiso kayong humindi at ibaba ang tawag. Ang OTP, PIN at password mo, hindi pinapahiram." },
      { s: 14, t: "AI makes scams look real", badge: "magduda", say: "Wag umasa sa itsura. Tingnan: may urgency ba, may hinihinging pera o info, may pinapa-sekreto ba?" },
      { s: 15, t: "Watch the request", badge: "magdamot", say: "Safe account? Release fee? Gift card, crypto o QR? Red flag lahat 'yan." },
      { s: 16, t: "Authority impersonation", badge: "magduda", say: "Ang taong nagke-claim ay hindi dapat siya ring magsasabi kung paano mo siya iche-check.", warn: "Slide shows 'NSRC 997' (Malaysia). Say 1326 instead." },
      { s: 17, t: "Verify with a number you found", badge: "magduda", say: "Number na naka-save, likod ng card, official app. Okay lang pong itanong muna sa apo!", warn: "Slide lists ScamShield 1799 and 977 (not PH). Point to 1326 only." },
      { s: 18, t: "Random vs targeted", badge: "mangisnab", say: "Kapag nag-reply ka, kahit 'Sino 'to?' lang, nagiging targeted attack na. Mang-isnab!" },
      { s: 19, t: "How phishing reaches you", badge: "mangisnab", say: "Smishing, vishing, email, social media. Iisa ang goal: data, OTP, login." },
      { s: 20, t: "12 common PH scams", badge: "magduda", ask: "Alin ang dalawang pinakamadalas ninyong nakikita?" }
    ]},
    { name: "Identify activities", slides: "21 to 29", min: 12, items: [
      { s: 21, t: "Spot the Red Flags", say: "5 minuto, mag-isa, hanapin ang pinakamaraming red flags.", note: "Group answers: 'itsura ng message' vs 'ano ang pinapagawa sa akin'. Answer key in Answer keys tab.", f2f: "Hands up: lima? walo? sampu? Last hand shares first." },
      { s: "23-28", t: "Scam or Legit? x3", say: "Mag-isip muna ng 20 segundo, tapos SCAM o LEGIT.", note: "1 Bank SMS: SCAM (Mang-isnab). 2 OTP SMS: LEGIT only if you started it (Magdamot). 3 Free pre-loaded prize: SCAM (Magdamot).", f2f: "Stand for SCAM, sit for LEGIT." },
      { s: 29, t: "Be Scam Ready QR (optional)", say: "Laruin ninyo ang Be Scam Ready sa bahay, kasama ang pamilya!" }
    ]},
    { name: "Checkpoint 1", slides: "30", min: 1, items: [
      { s: 30, t: "GCash lock text", ask: "'Your GCash will be locked today. Verify here: gcash-verify.ph.' Aling attitude ang makakapigil?", say: "Tama kayong lahat! Kahit isa lang dito ang gawin mo, talo na ang scammer." }
    ]},
    { name: "Respond & Report", slides: "31 to 36", min: 10, items: [
      { s: 31, t: "Poll: first contact", note: "A police, B bank or e-wallet, C scammer, D friend. Answer: B.", say: "Bawat minuto, mahalaga." },
      { s: 32, t: "Respond", badge: "mangisnab", say: "Putulin ang komunikasyon. I-secure ang pera at accounts. Protektahan ang identity." },
      { s: 33, t: "Report pathway", badge: "magsumbong", say: "I-screenshot ang lahat. Wag munang i-delete ang conversation! Itago ang case number." },
      { s: 34, t: "Report in three steps", badge: "magsumbong", say: "Bangko o e-wallet. 1326 o eReport. PNP-ACG o NBI.", note: "Ang 1326 ay hindi pa criminal complaint. Gawin pareho." },
      { s: 35, t: "Right channel", badge: "magsumbong", ask: "Fake seller? (app) Investment? (SEC) Gambling site? (PAGCOR)" },
      { s: 36, t: "Tools", badge: "magsumbong", say: "1326, eReport sa eGovPH, Whoscall, Scam Vault. Takpan ang personal details bago mag-post." }
    ]},
    { name: "Checkpoint 2", slides: "37", min: 1, items: [
      { s: 37, t: "Tita lost P5,000", ask: "Anong attitude ang kailangan ni tita?", say: "MAGSUMBONG! Walang dapat ikahiya. Matatalino rin ang naloloko." }
    ]},
    { name: "CARE and card sort", slides: "38 to 42", min: 18, items: [
      { s: 38, t: "CARE", say: "Compassion first. Reach the right support. Assemble the evidence. Expect another approach." },
      { s: 39, t: "Sort it together", ask: "Card numbers: gawin NGAYON? Within 24 oras? HINDING-HINDI?", note: "Huwag munang itama. Diyan ang learning.", f2f: "Optional 4-group printed sort (slides 40-41)." },
      { s: 40, t: "Suggested sort", say: "Tawagan muna ang bangko. Huwag magbayad para mabawi ang pera." },
      { s: 41, t: "Speed round", note: "Dewi: tell her mother. Joshua: Wi-Fi, bank, embassy. Somchai: hang up, call bank. Aminah: call bank now, tell someone." },
      { s: 42, t: "Personal Response Plan", say: "I-save ngayon ang fraud hotline ng bangko ninyo at ang 1326. I-type ang 'done'." }
    ]},
    { name: "Closing", slides: "43 to 47", min: 7, items: [
      { s: 43, t: "Attitudes recap", ask: "Pumili ng isang attitude na gagawin ninyo ngayong linggo." },
      { s: 44, t: "Save these numbers", say: "1326, PNP-ACG, NBI, at ang number ng bangko ninyo." },
      { s: 45, t: "Post-assessment", say: "Parehong session code po ang gagamitin." },
      { s: 46, t: "Share your story", note: "Kumuha ng signed consent bago i-feature ang kwento." },
      { s: 47, t: "Thank you", say: "Kapag may duda, wag ituloy. Ingat po tayong lahat!" }
    ]}
  ],

  shortOnTime: [
    "Isang example lang ang Scam or Legit.",
    "Gawing 3 minuto ang Spot the Red Flags.",
    "Laktawan ang speed round.",
    "F2F: laktawan ang group activity, gawin ang whole-class sort."
  ],

  redFlags: [
    { set: "A", id: "A1", title: "Bank security SMS", flags: ["Personal mobile number, not the bank", "'BLOCKED in 2 hours'", "Fake link secure-mybank-verify.co/my", "Asks for card number and TAC", "'Do not share this process'", "Grammar slips"] },
    { set: "A", id: "A2", title: "Parcel delivery text", flags: ["Unknown foreign number", "12-hour deadline", "Fake link id-parcel-update.net", "Fee via e-wallet transfer", "No name, order or tracking number"] },
    { set: "A", id: "A3", title: "E-wallet prize with QR", flags: ["Prize you never entered, 'promo team' on Telegram", "'Claim within today only'", "Scan QR and log in with e-wallet and OTP", "'Congratulation!' typo"] },
    { set: "B", id: "B1", title: "Well-written email", flags: ["Lookalike domain mybank-alerts.com", "24-hour deadline", "Link in the email", "Asks for account number and OTP", "Generic 'Customer Security Team'"] },
    { set: "B", id: "B2", title: "Professional recruiter", flags: ["You never applied", "USD 4,500, fully remote", "Interviews close Friday", "Chat only, no real interview", "'Refundable registration fee' via link"] },
    { set: "B", id: "B3", title: "Buyer who paid too much", flags: ["Screenshot as 'proof'", "'Accidental' overpayment", "Send the difference to another account", "Rush before the courier arrives"] }
  ],
  keyPoints: [
    "Good grammar does not mean legit (Set B).",
    "Banks and e-wallets never ask for your OTP, TAC or PIN.",
    "Check your real balance in your bank app, never a screenshot.",
    "Open the official app or call the official number yourself."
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
    { persona: "Aminah, 63", story: "Sent money nine hours ago and told nobody. Sure it was her grandson's voice.",
      now: [3, 1, 2, 4, 5], day: [6, 8, 10], never: [11, 12, 13, 19],
      point: "Hindi pa huli kahit siyam na oras na. Tawagan ang bangko ngayon, sabihan ang trusted person." },
    { persona: "Dewi, 17", story: "Paid from a family e-wallet in her mother's name. Her mother does not know yet.",
      now: [8, 3, 1, 2, 4, 5], day: [6, 10], never: [11, 12, 13, 19],
      point: "Card 8 goes first: tell her mother. A trusted adult leads, and the e-wallet is in the mother's name." },
    { persona: "Joshua, 24", story: "At an airport abroad, no local SIM. The recruiter still holds his documents.",
      point: "Get on Wi-Fi to reach the bank and a trusted person. The embassy can help with the documents." },
    { persona: "Somchai, 47", story: "Still on the call. The caller says anyone who calls this a scam is a criminal.",
      point: "Hang up, whatever the caller says. Then call the bank on a number he found himself." }
  ],

  // Self-study path for Master Trainers. Video URLs are empty until SmartCT shares them;
  // trainers can paste a YouTube or Drive link on the page, or an admin fills `video` here.
  study: [
    { id: "s1", title: "Watch: Master Trainer onboarding", kind: "video", video: "",
      what: "SmartCT's walkthrough of the kit, the platform and next steps (calendar invite from SmartCT).", mins: 60 },
    { id: "s2", title: "Watch: Module 2 Identify", kind: "video", video: "",
      what: "Pause before you act, changing red flags, phishing channels, common PH scams.", mins: 30 },
    { id: "s3", title: "Watch: Module 4 Respond & Report", kind: "video", video: "",
      what: "First five minutes, report pathway, CARE, recovery scams.", mins: 30 },
    { id: "s4", title: "Watch: Group activity video (What Should I Do Next?)", kind: "video", video: "",
      what: "The F2F deck says groups sort cards 'after watching the video'. Ask SmartCT for this file.", mins: 5 },
    { id: "s5", title: "Read the facilitator script", kind: "doc", url: "https://drive.google.com/file/d/1KMyXNbaWTXRqkPSY7jIHTSbYZhUUNRT7/view",
      what: "Taglish, slide by slide, with SAY / ASK / DO cues and timings.", mins: 30 },
    { id: "s6", title: "Click through the Mixed Online deck", kind: "doc", url: "https://drive.google.com/file/d/1hDMNdrohLiEyzqeOdHBTbOYrfeXx5nxe/view",
      what: "Read hidden slides 1, 2 and 22 first. Notes hold the full script.", mins: 30 },
    { id: "s7", title: "Do the worksheets yourself", kind: "doc", url: "https://drive.google.com/file/d/18zogZvnYVJUpmmEceRQkD7uwUdI8uOCi/view",
      what: "Spot the Red Flags, then check yourself against the Answer keys page.", mins: 15 },
    { id: "s8", title: "Play the Be Scam Ready game", kind: "doc", url: "https://bit.ly/BSR_PlayWithSmartCTs",
      what: "Participants must play it to count as completers.", mins: 20 },
    { id: "s9", title: "Practice run", kind: "task",
      what: "Run the 60 minutes with family or friends using the Run of show page and timer.", mins: 60 }
  ],

  checklist: {
    before: [
      "Make your own copy of the deck (File > Make a copy)",
      "Read hidden slides 1 and 2",
      "Open every link on slide 1 and copy them to a notepad",
      "Verify hotlines: 1326, PNP-ACG, NBI",
      "Add your session code on slides 4 and 45 (F2F: 4 and 47)",
      "Fix slides 16 and 17: remove non-PH hotlines",
      "Print worksheets and action cards only if you will use them"
    ],
    after: [
      "Share the story form",
      "Collect registration and pre/post-assessment (offline: SmartCT forms)",
      "Report the session to SmartCT with photos and feedback",
      "Log completers toward your target",
      "Ask questions in the MT Viber group"
    ]
  }
};
