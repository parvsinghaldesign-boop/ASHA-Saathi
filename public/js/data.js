/* ASHA Saathi — demo data: visits, scripts, checklists, advice and records. */
"use strict";
var VISITS = [
  { id: "nb", short: "Newborn", person: "Rekha Devi", typeLabel: "Newborn visit · Day 7", detail: "Baby boy, 7 days · visit 3 of 6",
    accent: "#8C2F39", soft: "#FFE3E0",
    lastWhen: "Day 3 · 23 Nov", lastNotes: ["Baby 2.5 kg, feeding well, cord clean.", "Rekha had a mild fever in the evening."],
    decided: "Recheck Rekha's temperature today",
    lines: [
      { who: "Sunita", me: true, text: "Rekha, pichhli baar aapko bukhaar tha. Ab kaisa hai?", caps: [] },
      { who: "Rekha", text: "Ab theek hai didi. Taapman 99 ke aas paas.", caps: ["mtemp"] },
      { who: "Sunita", me: true, text: "Bachche ka wajan 2.6 kilo, taapman 98.4.", caps: ["weight", "temp"] },
      { who: "Rekha", text: "Din mein 8-10 baar doodh peeta hai.", caps: ["feed"] },
      { who: "Mother-in-law", text: "Naal par thoda tel lagate hain.", caps: ["cord"] },
      { who: "Rekha", text: "Aankh mein thoda kichad aata hai. Khoon ab kam hai.", caps: ["eyes", "bleed"] }
    ],
    items: {
      weight: { b: "Baby's weight", c: "Baby's weight", k: "Baby's weight", v: "2.6 kg (up 100 g)", q: "wajan 2.6 kilo", s: "heard", ask: "Weigh the baby", chip: "Weight 2.6 kg" },
      temp: { b: "Temperature", c: "Baby's temp", k: "Baby's temperature", v: "98.4°F, normal", q: "taapman 98.4", s: "heard", ask: "Check the baby's temperature", chip: "Temp normal" },
      feed: { b: "Feeding", c: "Feeding", k: "Feeding", v: "8–10 times a day", q: "8-10 baar doodh", s: "heard", ask: "Ask how often the baby feeds", chip: "Feeds 8–10×" },
      latch: { b: "Attachment", c: "Attachment", k: "Attachment at breast", v: "Not observed", s: "missing", ask: "Watch one feed: is the baby latching well?", done: "Good attachment", fq: "Rekha, ek baar doodh pilaiye, latch dekh loon.", fa: "Haan didi, achhe se pakad raha hai.", fw: "Rekha" },
      cord: { b: "Cord", c: "Cord", k: "Cord", v: "Oil being applied", q: "naal par thoda tel", s: "check", ask: "Ask if anything is put on the cord", chip: "Oil on cord", tone: "warn" },
      eyes: { b: "Eyes", c: "Eyes", k: "Eyes", v: "Mild discharge", q: "aankh mein thoda kichad", s: "check", ask: "Check the eyes for discharge", chip: "Eye discharge", tone: "warn" },
      skin: { b: "Yellow palms/soles", c: "Palms/soles", k: "Yellow palms or soles", v: "Not checked", dc: "Palms/soles: not yellow", s: "missing", ask: "Check palms and soles for yellow colour", done: "Not yellow", fq: "Hatheli aur talwe dikhaiye, peele to nahi?", fa: "Nahi, saaf hain.", fw: "Rekha" },
      mtemp: { b: "Rekha's temperature", c: "Rekha's temp", k: "Rekha's temperature", v: "About 99°F, settling", q: "taapman 99 ke aas paas", s: "heard", ask: "Recheck Rekha's fever (decided last time)", chip: "Mother's fever settling" },
      bleed: { b: "Bleeding", c: "Bleeding", k: "Rekha's bleeding", v: "Reducing", q: "khoon ab kam hai", s: "heard", ask: "Ask if bleeding is reducing", chip: "Bleeding reducing" }
    },
    sections: [["Baby", ["weight", "temp", "feed", "latch", "cord", "eyes", "skin"]], ["Mother", ["mtemp", "bleed"]]],
    alert: "", alertAt: 99, banner: "",
    suggestions: [
      ["Explain", "Keep the cord dry and clean. Nothing on it, not even oil. Tell the mother-in-law too.", "blue"],
      ["Watch", "Wipe the eyes with a clean wet cloth. If they swell, turn red or don't improve in 2 days, call the ANM.", "amber"],
      ["Remind", "If Rekha's fever goes above 100°F with a bad-smelling discharge, call straight away.", "red"]
    ],
    questions: [
      ["When is eye discharge dangerous?", "Swelling, redness, pus, or no improvement in 2 days means a referral to the ANM. Mild discharge: show the mother how to wipe from the inside corner out with a clean wet cloth.", "MoHFW newborn home visit job aid"],
      ["Is 2.6 kg good on day 7?", "Yes. The baby has gained from the 2.5 kg birth weight. Babies under 2.5 kg need extra warmth and more frequent feeds.", "HBNC guidelines"]
    ],
    dests: [["Sh", "Shaishav app", "Day 7 newborn visit"], ["MCP", "MCP card", "Read out: mark Day 7, 2.6 kg"], ["AN", "ANMOL · ANM Kavita", "Postnatal visit to approve"], ["XL", "Block newborn sheet", "Row added"], ["WA", "WhatsApp · PHC group", "Summary posted"]],
    remind: "Saathi will remind you about the Day 14 visit on 4 December.", homeDetail: "Baby boy · Day 7", tag: "Newborn", docs: "MCP card, newborn home visit form",
    doneLine: "\"Rekha ka Day 7 visit save ho gaya.\" Saathi will remind you on 4 December.", next: "Day 14 · 4 Dec", claim: "Newborn visit 3 of 6" },

  { id: "pg", short: "Pregnancy", person: "Meena", typeLabel: "Pregnancy visit · 7 months", detail: "Second pregnancy · 2 check-ups done",
    accent: "#6B4A00", soft: "#FFEBC7",
    lastWhen: "Monthly visit · 26 Oct", lastNotes: ["Gave 30 IFA tablets. Calcium started.", "Place of delivery not decided."],
    decided: "Talk to the family about hospital delivery",
    lines: [
      { who: "Sunita", me: true, text: "Meena, IFA ki goli roz le rahi ho?", caps: [] },
      { who: "Meena", text: "10 din se chhoot gayi, ulti jaisa lagta hai.", caps: ["ifa"] },
      { who: "Meena", text: "Calcium le rahi hoon. Pair mein sujan aur sar dard hai.", caps: ["calcium", "swelling", "headache"] },
      { who: "Meena", text: "Aankh se dhundhla nahi dikhta.", caps: ["vision"] },
      { who: "Mother-in-law", text: "Delivery ghar par kar lenge, pehle bhi kiya tha.", caps: ["place"] },
      { who: "Husband", text: "Gaadi ka intezaam nahi hai.", caps: ["transport"] }
    ],
    items: {
      ifa: { k: "IFA tablets", v: "Missed for 10 days (nausea)", q: "10 din se chhoot gayi", s: "heard", ask: "Ask about daily IFA tablets", chip: "IFA missed 10 days", tone: "warn" },
      calcium: { k: "Calcium", v: "Taking daily", q: "Calcium le rahi hoon", s: "heard", ask: "Ask about calcium tablets", chip: "Calcium OK" },
      td: { k: "Td vaccine", v: "Not asked", s: "missing", ask: "Ask about Td vaccine doses", done: "Both doses done", fq: "Td ke dono teeke lag gaye?", fa: "Haan, dono lag gaye.", fw: "Meena" },
      swelling: { k: "Swelling of feet", v: "Yes, since last week", q: "pair mein sujan", s: "heard", ask: "Ask about swelling of hands or feet", chip: "Swelling", tone: "alert" },
      headache: { k: "Headache", v: "Yes", q: "sar dard hai", s: "heard", ask: "Ask about headaches", chip: "Headache", tone: "alert" },
      vision: { k: "Blurred vision", v: "No", q: "dhundhla nahi", s: "heard", ask: "Ask about blurred vision", chip: "No blurred vision" },
      bleed: { k: "Bleeding or fever", v: "Not asked", s: "missing", ask: "Ask about any bleeding or fever", done: "None", fq: "Koi khoon ya bukhaar to nahi?", fa: "Nahi didi, kuch nahi.", fw: "Meena" },
      place: { k: "Place of delivery", v: "Family prefers home", q: "ghar par kar lenge", s: "check", ask: "Ask where she plans to deliver", chip: "Home delivery planned", tone: "warn" },
      transport: { k: "Transport", v: "None arranged", q: "gaadi ka intezaam nahi", s: "heard", ask: "Ask how she will reach the hospital", chip: "No transport", tone: "warn" },
      companion: { k: "Birth companion", v: "Not discussed", s: "missing", ask: "Who will go with her to the hospital?", done: "Mother-in-law", fq: "Hospital kaun saath jayega?", fa: "Main jaungi saath.", fw: "Mother-in-law" }
    },
    sections: [["Pregnancy", ["ifa", "calcium", "td"]], ["Danger signs", ["swelling", "headache", "vision", "bleed"]], ["Birth plan", ["place", "transport", "companion"]]],
    alert: "Swelling with headache is a danger sign. ANM Kavita has been alerted for a BP check within 24 hours.", alertAt: 2,
    banner: "High-risk flag sent to ANM Kavita",
    suggestions: [
      ["Urgent", "BP and urine check tomorrow morning at the sub-centre. ANM Kavita is expecting Meena.", "red"],
      ["Explain", "Take IFA after a meal or at bedtime, not with tea. It helps with nausea.", "blue"],
      ["Explain", "Hospital delivery is free. Write 108 on her MCP card and settle transport now.", "amber"]
    ],
    questions: [
      ["When is swelling dangerous?", "Swelling with headache, blurred vision or fits is a danger sign. Refer for a BP check the same day.", "MCP card danger signs"],
      ["What if IFA causes vomiting?", "Take it after food or at bedtime, not with tea or milk. If it continues, tell the ANM.", "ANC counselling guide"]
    ],
    dests: [["AN", "ANMOL · ANM Kavita", "ANC visit + high-risk flag"], ["BP", "Birth plan", "Gaps highlighted for next visit"], ["MCP", "MCP card", "Read out: mark danger signs"], ["WA", "WhatsApp · ANM Kavita", "Alert sent, reply received"], ["XL", "High-risk pregnancy sheet", "Row added"]],
    remind: "Saathi will remind you about Meena's BP check on 27 November.", homeDetail: "Second pregnancy · 7 months", tag: "Pregnancy", docs: "MCP card, birth plan",
    doneLine: "\"Meena ka visit save ho gaya. ANM Kavita kal BP dekhengi.\"", next: "BP check · 27 Nov", claim: "ANC follow-up logged" },

  { id: "ncd", short: "NCD check", person: "Harish ji", typeLabel: "NCD screening · CBAC", detail: "52 years · first screening this year",
    accent: "#1F3A8A", soft: "#DCE6FF",
    lastWhen: "Household survey · June", lastNotes: ["Listed as 30+ in family folder HH-0142.", "No CBAC form filled yet."],
    decided: "Complete his CBAC this month",
    lines: [
      { who: "Sunita", me: true, text: "Harish ji, aapki umar?", caps: [] },
      { who: "Harish ji", text: "52 saal.", caps: ["age"] },
      { who: "Harish ji", text: "Roz beedi peeta hoon. Sharab roz nahi.", caps: ["tobacco", "alcohol"] },
      { who: "Sunita", me: true, text: "Kamar 98 cm.", caps: ["waist"] },
      { who: "Harish ji", text: "Khet mein roz kaam karta hoon. Pitaji ko sugar thi.", caps: ["activity", "family"] },
      { who: "Harish ji", text: "Do hafte se khansi hai, raat ko pasina aata hai.", caps: ["cough", "sweats"] }
    ],
    items: {
      age: { k: "Age", v: "52 → score 2", q: "52 saal", s: "heard", ask: "Ask his age", chip: "Age 52 · +2" },
      tobacco: { k: "Tobacco", v: "Daily → score 2", q: "roz beedi", s: "heard", ask: "Ask about tobacco use", chip: "Beedi daily · +2", tone: "warn" },
      alcohol: { k: "Alcohol daily", v: "No → score 0", q: "sharab roz nahi", s: "heard", ask: "Ask about daily alcohol", chip: "Alcohol · 0" },
      waist: { k: "Waist", v: "98 cm → score 1", q: "kamar 98", s: "heard", ask: "Measure his waist", chip: "Waist 98 · +1" },
      activity: { k: "150 min activity a week", v: "Farm work daily → score 0", q: "khet mein roz kaam", s: "check", ask: "Ask about weekly physical activity", chip: "Active · 0" },
      family: { k: "Family history", v: "Father had diabetes → score 2", q: "pitaji ko sugar", s: "heard", ask: "Ask about BP, diabetes or heart disease in parents", chip: "Family history · +2", tone: "warn" },
      cough: { k: "Cough over 2 weeks", v: "Yes", q: "do hafte se khansi", s: "heard", ask: "Ask about cough longer than 2 weeks", chip: "Cough 2+ weeks", tone: "alert" },
      sweats: { k: "Night sweats", v: "Yes", q: "raat ko pasina", s: "heard", ask: "Ask about night sweats", chip: "Night sweats", tone: "alert" },
      blood: { k: "Blood in sputum", v: "Not asked", s: "missing", ask: "Ask about blood in sputum", done: "No", fq: "Balgam mein khoon aata hai?", fa: "Nahi, khoon nahi.", fw: "Harish ji" },
      wtloss: { k: "Weight loss", v: "Not asked", s: "missing", ask: "Ask about weight loss", done: "Yes, a little", fq: "Wajan kam hua hai?", fa: "Haan, thoda kam hua hai.", fw: "Harish ji" }
    },
    sections: [["Risk score (Part A)", ["age", "tobacco", "alcohol", "waist", "activity", "family"]], ["TB symptoms", ["cough", "sweats", "blood", "wtloss"]]],
    alert: "Cough for 2+ weeks with night sweats: presumptive TB. Sputum test referral created.", alertAt: 5,
    banner: "CBAC score 7 · above 4, refer for BP and sugar screening",
    suggestions: [
      ["Refer", "Score 7: send him to the Arogya Mandir for BP and sugar screening.", "amber"],
      ["Urgent", "Cough for 2 weeks with night sweats: sputum test. The TB team has the referral.", "red"],
      ["Explain", "Advise quitting beedi. Ask if anyone else at home has a cough.", "blue"]
    ],
    questions: [
      ["What does a score above 4 mean?", "The person should go to the sub-centre or Arogya Mandir for BP, sugar and cancer screening.", "CBAC form, Part A (MoHFW)"],
      ["When do I refer for TB?", "Any of: cough over 2 weeks, blood in sputum, fever, weight loss or night sweats. Refer for a sputum test.", "CBAC form, TB section"]
    ],
    dests: [["NCD", "NCD app (CPHC)", "CBAC entry, score 7"], ["NK", "Ni-kshay", "Presumptive TB referral"], ["XL", "NCD screening sheet", "Row added"], ["WA", "WhatsApp · CHO", "Screening list updated"]],
    remind: "Saathi will remind you about the screening day on 3 December.", homeDetail: "NCD screening · 52 years", tag: "NCD", docs: "CBAC form",
    doneLine: "\"Harish ji ka CBAC ho gaya. Score 7, screening aur balgam jaanch dono.\"", next: "Screening day · 3 Dec", claim: "CBAC entry ₹100" },

  { id: "tb", short: "TB follow-up", person: "Ramesh", typeLabel: "TB follow-up · Month 3", detail: "On treatment since August",
    accent: "#4A3A8C", soft: "#E9E1FF",
    lastWhen: "Weekly visit · 19 Nov", lastNotes: ["7 of 7 doses taken. No side effects.", "Nutrition payment due this month."],
    decided: "Check if the nutrition payment arrived",
    lines: [
      { who: "Sunita", me: true, text: "Ramesh ji, aaj ki dawai?", caps: [] },
      { who: "Ramesh", text: "Le li, subah khaali pet.", caps: ["today"] },
      { who: "Sunita", me: true, text: "Is hafte 7 mein se 6 dose.", caps: ["week"] },
      { who: "Ramesh", text: "Mangal ko kaam par tha. Pair mein jhunjhunahat hoti hai.", caps: ["missed", "side"] },
      { who: "Wife", text: "Khana kam kha rahe hain.", caps: ["appetite"] },
      { who: "Ramesh", text: "Poshan ka paisa is mahine nahi aaya.", caps: ["payment"] }
    ],
    items: {
      today: { k: "Today's dose", v: "Taken, morning", q: "le li, subah", s: "heard", ask: "Ask about today's dose", chip: "Dose taken" },
      week: { k: "Doses this week", v: "6 of 7", q: "7 mein se 6", s: "heard", ask: "Count doses in the box", chip: "6 of 7 doses", tone: "warn" },
      missed: { k: "Why a dose was missed", v: "Tuesday, at work", q: "kaam par tha", s: "check", ask: "Ask why a dose was missed", chip: "Missed: at work", tone: "warn" },
      side: { k: "Side effects", v: "Tingling in feet", q: "pair mein jhunjhunahat", s: "heard", ask: "Ask about side effects", chip: "Tingling feet", tone: "alert" },
      appetite: { k: "Appetite", v: "Eating less", q: "khana kam", s: "heard", ask: "Ask about appetite and food", chip: "Eating less", tone: "warn" },
      payment: { k: "Nutrition payment", v: "Not received this month", q: "paisa nahi aaya", s: "heard", ask: "Ask if the nutrition payment arrived (decided last time)", chip: "Payment pending", tone: "warn" },
      contacts: { k: "Family with cough", v: "Not asked", s: "missing", ask: "Does anyone else at home have a cough?", done: "No one", fq: "Ghar mein kisi aur ko khansi hai?", fa: "Nahi, kisi ko nahi.", fw: "Wife" }
    },
    sections: [["Treatment", ["today", "week", "missed"]], ["Health and support", ["side", "appetite", "payment", "contacts"]]],
    alert: "Tingling in the feet has been reported to the TB team (STS) and doctor.", alertAt: 3,
    banner: "Side effect and payment issue sent to the TB team",
    suggestions: [
      ["Report", "Tingling in the feet goes to the TB team and doctor. Saathi has sent it.", "red"],
      ["Explain", "Take the dose before leaving for work. Never take two doses together.", "blue"],
      ["Help", "Ask the TB team to check the bank link for the nutrition payment.", "amber"]
    ],
    questions: [
      ["What if a dose is missed?", "Don't give two doses together. Record the missed dose and tell the TB supervisor, who will advise.", "TB programme (NTEP) guidance"],
      ["How does the nutrition payment work?", "Under Ni-kshay Poshan Yojana, money goes to the patient's bank account by DBT during treatment. The account must be linked and verified in Ni-kshay.", "Ni-kshay Poshan Yojana"]
    ],
    dests: [["NK", "Ni-kshay", "Doses, side effect, payment flag"], ["WA", "WhatsApp · TB team", "Alert sent, reply received"], ["XL", "TB adherence sheet", "Row added"]],
    remind: "Saathi will remind you about Ramesh's next weekly visit on 3 December.", homeDetail: "TB follow-up · Month 3", tag: "TB", docs: "TB treatment card",
    doneLine: "\"Ramesh ka follow-up save ho gaya. TB team ko bata diya.\"", next: "Weekly visit · 3 Dec", claim: "TB support, month 3" }
];

var SCREENS = [
  { id: "home", label: "Home", sub: "Today at a glance" },
  { id: "visits", label: "Visits", sub: "Schedule + new house" },
  { id: "newhouse", label: "New household", sub: "Profile by voice" },
  { id: "profile", label: "Profile created", sub: "Tasks set up" },
  { id: "brief", label: "Before the visit", sub: "Last visit recap" },
  { id: "live", label: "During the visit", sub: "Listens and prompts" },
  { id: "review", label: "Check the form", sub: "Pre-filled" },
  { id: "guide", label: "Advice + ask", sub: "For this family" },
  { id: "sent", label: "Saved and shared", sub: "Done, back home" },
  { id: "ask", label: "Ask Saathi", sub: "Chat assistant" },
  { id: "records", label: "Records", sub: "Logs and where saved" }
];



var STATIC_DONE = [
  { person: "Savita", what: "Newborn Day 5 · danger sign referred", time: "8:05" },
  { person: "Kamla ji", what: "BP follow-up · NCD", time: "8:40" }
];
var DONE_TIMES = ["9:24", "10:42", "11:58", "12:40"];

var WEEK = [
  { person: "Meena", detail: "BP check at sub-centre", when: "Fri 27 Nov", bar: "#E0A32E" },
  { person: "Golu", detail: "Child visit · 9 months", when: "Sun 29 Nov", bar: "#3B6BE0" },
  { person: "Harish ji", detail: "Screening day · BP and sugar", when: "Thu 3 Dec", bar: "#3B6BE0" },
  { person: "Ramesh", detail: "TB weekly follow-up", when: "Thu 3 Dec", bar: "#7B6BC9" },
  { person: "Rekha Devi", detail: "Newborn Day 14", when: "Fri 4 Dec", bar: "#D93F55" }
];
var OVERDUE = [
  { person: "Lakshmi", detail: "Pregnancy · second Td dose", when: "3 days overdue", bar: "#D93F55" },
  { person: "Bablu", detail: "Child · measles-rubella dose", when: "1 week overdue", bar: "#D93F55" }
];

var NH_LINES = [
  { text: "Naya ghar. Ward 4, mandir ke peeche, Ramdas Pandey ka parivaar.", fields: ["head", "addr"], mem: [] },
  { text: "Ramdas ji 58 saal, patni Kamala 54. Beta Raju 28, bahu Sita 24, teen mahine ka garbh.", fields: [], mem: [0, 1, 2, 3] },
  { text: "Pota Aarav 2 saal ka. Khasra ka doosra teeka baaki hai.", fields: ["abha"], mem: [4] }
];
var NH_FIELDS = { head: ["Head of family", "Ramdas Pandey"], addr: ["Address", "Ward 4, behind the temple"], phone: ["Contact", "Raju's phone"], abha: ["ABHA", "None yet · consent needed"] };
var NH_MEMBERS = [
  { ini: "RP", name: "Ramdas", meta: "Male · 58", tag: "CBAC due", tone: "amber" },
  { ini: "KP", name: "Kamala", meta: "Female · 54", tag: "CBAC due", tone: "amber" },
  { ini: "RJ", name: "Raju", meta: "Male · 28 · eligible couple", tag: "", tone: "blue" },
  { ini: "SP", name: "Sita", meta: "Female · 24 · eligible couple", tag: "Pregnant · 3 mo", tone: "red" },
  { ini: "AP", name: "Aarav", meta: "Male · 2 years", tag: "MR dose 2 due", tone: "blue" }
];
var PROFILE_ACTIONS = [
  { ini: "SP", who: "Sita · pregnant, 3 months", action: "Pregnancy sent to ANM for RCH. First check-up at VHND, 3 Dec.", tone: "red" },
  { ini: "AP", who: "Aarav · 2 years", action: "Child profile created. MR dose 2 added to the vaccine due list.", tone: "blue" },
  { ini: "RP", who: "Ramdas and Kamala · 30+", action: "Family folder created. CBAC screening this week.", tone: "amber" }
];
var CREATED_IN = ["Household line list", "NCD family folder", "Eligible couple register", "RCH, via ANM", "Shaishav child profile"];

var CHAT_QA = [
  ["Which visits are due this week?", "6 visits: Meena's BP check (27 Nov), Golu's 9-month visit (29 Nov), Harish ji's screening, Ramesh's TB follow-up and Sita's first check-up (3 Dec), and Rekha's Day 14 visit (4 Dec).", "Your visit schedule"],
  ["A newborn has fever. What should I do?", "Fever or a cold body in a newborn is a danger sign. Keep the baby warm against the mother, keep breastfeeding, and refer to the PHC the same day.", "MoHFW newborn home visit job aid"],
  ["How much do I get for newborn visits?", "₹250 per newborn once all scheduled home visits are done: 6 visits for a hospital birth, 7 for a home birth. You have 3 newborns in progress.", "NHM ASHA incentive list"],
  ["What are the danger signs in pregnancy?", "Heavy bleeding, high fever, breathlessness, severe headache, blurred vision, labour pain over 12 hours, or water breaking without labour pain. Refer the same day.", "MCP card"]
];
var CHAT_HELLO = "Namaste Sunita. Ask me anything about visits, danger signs, schedules or incentives.";

var PAST_RECORDS = [
  { person: "Kamla ji", type: "NCD follow-up · Today 8:40", mono: "NCD", soft: "#DCE6FF", accent: "#13286E",
    collected: ["BP 150/95", "Medicine daily", "No dizziness"], dests: [["NCD app (CPHC)", "Synced"], ["NCD screening sheet", "Synced"], ["WhatsApp · CHO", "Posted"]], docs: "NCD register" },
  { person: "Pooja", type: "New pregnancy · Yesterday", mono: "PG", soft: "#FFEBC7", accent: "#6B4A00",
    collected: ["2 months", "First child", "ABHA consent"], dests: [["RCH via ANMOL", "Waiting for ANM"], ["Eligible couple register", "Synced"], ["ABHA consent", "Recorded"]], docs: "ANC register, MCP card" }
];

var TONE = {
  ok: { bg: "#DCE6FF", fg: "#13286E" },
  warn: { bg: "#FFEBC7", fg: "#6B4A00" },
  alert: { bg: "#FFE3E0", fg: "#8C2F39" },
  blue: { bg: "#DCE6FF", fg: "#13286E" },
  amber: { bg: "#FFEBC7", fg: "#6B4A00" },
  red: { bg: "#FFE3E0", fg: "#8C2F39" }
};

var FIELD = {
  heard: { label: "Heard", dot: "#3B6BE0", fg: "#1B3FA8" },
  check: { label: "Please check", dot: "#E0A32E", fg: "#6B4A00" },
  missing: { label: "Not asked", dot: "#D93F55", fg: "#8C2F39" },
  done: { label: "Confirmed", dot: "#3B6BE0", fg: "#1B3FA8" }
};

var MAP = { start: [40, 150], pts: { nb: [110, 55], pg: [205, 150], ncd: [260, 55], tb: [310, 105] }, color: { nb: "#C8354B", pg: "#B26F00", ncd: "#3B6BE0", tb: "#6C5BC4" }, doneStatic: [[40, 105], [160, 150]], donePath: { nb: " M 110 105 L 110 55", pg: " M 160 150 L 205 150", ncd: " M 205 55 L 260 55", tb: " M 310 55 L 310 105" } };
function mapLeg(a, b) { return " L " + b[0] + " " + a[1] + " L " + b[0] + " " + b[1]; }
function mapDist(a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }
function permute(arr) { if (arr.length <= 1) return [arr.slice()]; var out = []; arr.forEach(function (x, i) { var rest = arr.slice(0, i).concat(arr.slice(i + 1)); permute(rest).forEach(function (p) { out.push([x].concat(p)); }); }); return out; }

var WAVE = [8, 14, 22, 12, 18, 26, 10, 16, 24, 14, 8, 20, 28, 16, 10, 22, 14, 18, 26, 12, 8, 16, 20, 10];

var INIT = { li: 0, w: 0, gap: 0, playing: true, sheet: false, sq: 0, vi: 0, screen: "home", checked: {}, ask: -1, consent: true, done: [0], vtab: "today", nh: 1, houseAdded: true, chat: [1], recOpen: 0, homeTab: "today" };
