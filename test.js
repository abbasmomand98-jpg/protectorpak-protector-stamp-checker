// ProtectorPak unit tests — node test.js
const D = require("./data.js");
const L = require("./logic.js");
let n = 0;
function eq(actual, expected, msg) {
  n++;
  if (actual !== expected) { console.error("FAIL:", msg, "got", actual, "want", expected); process.exit(1); }
}
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }

// Canonical fee math (brief-verified)
eq(L.routeTotal(D.routes.direct), 9200, "direct total 4000+2500+2500+200");
eq(L.routeTotal(D.routes.oep), 22200, "OEP total 4000+2500+500+200+15000");
eq(L.routeTotal(D.routes.processing), 13200, "processing total, cap 6000");
eq(D.routes.direct.total, 9200, "direct declared total");
eq(D.routes.oep.total, 22200, "OEP declared total");
eq(D.routes.processing.total, 13200, "processing declared total");
for (const key of Object.keys(D.routes)) {
  eq(L.routeTotal(D.routes[key]), D.routes[key].total, key + " items sum to total");
  eq(D.routes[key].items[0].amount, 4000, key + " OPF 4000");
  eq(D.routes[key].items[1].amount, 2500, key + " insurance 2500");
  ok(D.routes[key].items[1].note.includes("Rs 1,000,000"), key + " cover 1,000,000");
  ok(D.routes[key].items[1].note.includes("5 years"), key + " cover 5 years");
}
eq(D.routes.direct.items[2].amount, 2500, "direct registration 2500");
eq(D.routes.oep.items[2].amount, 500, "OEP registration 500");
eq(D.routes.oep.items[4].amount, 15000, "OEP service cap 15000");
eq(D.routes.processing.items[4].amount, 6000, "processing cap 6000");

// Naveed sample quote checks
const naveed = L.feeCheck(D.routes.direct, 85000);
eq(naveed.total, 9200, "Naveed official 9200");
eq(naveed.quote, 85000, "Naveed sample quote 85000");
eq(naveed.overcharge, 75800, "overcharge 85000-9200");
eq(naveed.saves, 75800, "saves 75800");
eq(naveed.verdict, "OVERCHARGE — WALK AWAY", "Naveed verdict");
const viaOep = L.feeCheck(D.routes.oep, 85000);
eq(viaOep.overcharge, 62800, "OEP route still 62800 less than quote");
eq(L.feeCheck(D.routes.processing, 85000).overcharge, 71800, "processing overcharge");
eq(L.feeCheck(D.routes.direct, 9200).overcharge, 0, "quote = official, no overcharge");
eq(L.feeCheck(D.routes.direct, 9200).verdict, "AT OR UNDER OFFICIAL", "fair quote verdict");
eq(L.feeCheck(D.routes.direct, 0).verdict, "ENTER A QUOTE", "empty quote verdict");
eq(L.feeCheck(D.routes.direct, -500).quote, 0, "negative quote clamped");
eq(L.feeCheck(D.routes.oep, 25000).verdict, "ABOVE OFFICIAL — ASK WHY", "small overcharge verdict");
ok(naveed.multiple > 9 && naveed.multiple < 10, "quote is 9.24x official");

// Tracker summary (sample file)
const s = L.trackerSummary(D.fileSteps);
eq(s.total, 6, "6 file steps");
eq(s.done, 4, "4 steps done");
eq(s.pct, 67, "67% done");
eq(s.nextStep, "Protector stamp", "next step is the stamp");
eq(L.trackerSummary([]).pct, 0, "empty tracker pct");
eq(L.trackerSummary([{ step: "x", status: "DONE" }]).nextStep, "Complete", "no NEXT = complete");

// Verify verdicts
const allSafe = { licence: true, permission: true, match: true, visitVisa: false, cash: false, passport: false };
eq(L.verifyVerdict(D.verifyQuestions, allSafe).verdict, "VERIFIED", "all safe verified");
eq(L.verifyVerdict(D.verifyQuestions, allSafe).score, 6, "all safe score 6");
eq(L.verifyVerdict(D.verifyQuestions, { ...allSafe, visitVisa: true }).verdict, "WALK AWAY", "visit visa red flag");
eq(L.verifyVerdict(D.verifyQuestions, { ...allSafe, cash: true }).verdict, "WALK AWAY", "cash red flag");
eq(L.verifyVerdict(D.verifyQuestions, { ...allSafe, passport: true }).verdict, "WALK AWAY", "passport red flag");
eq(L.verifyVerdict(D.verifyQuestions, { ...allSafe, match: false }).verdict, "CAUTION", "mismatch caution");
eq(L.verifyVerdict(D.verifyQuestions, { ...allSafe, licence: false, permission: false }).verdict, "CAUTION", "two gaps caution");
eq(L.verifyVerdict(D.verifyQuestions, {}).verdict, "WALK AWAY", "unanswered walk away");
eq(L.verifyVerdict(D.verifyQuestions, { ...allSafe, visitVisa: true }).redFlags, 1, "one red flag counted");

// Data integrity
eq(D.today, "2026-12-14", "today pinned");
eq(D.persona.name, "Naveed Akhtar", "persona name");
eq(D.persona.quote, 85000, "persona sample quote");
eq(D.traps.length, 8, "8 traps");
eq(D.quiz.length, 8, "8 quiz");
eq(D.checklist.length, 6, "6 checks");
eq(D.verifyQuestions.length, 6, "6 verify questions");
eq(D.fileSteps.length, 6, "6 tracker steps");

// Quiz scoring
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => q.a)).score, 8, "quiz all right");
eq(L.scoreQuiz(D.quiz, D.quiz.map(q => !q.a)).score, 0, "quiz all wrong");
eq(L.scoreQuiz(D.quiz, D.quiz.map(() => null)).score, 0, "quiz unanswered");
for (let i = 0; i < 8; i++) {
  const ans = D.quiz.map(q => q.a); ans[i] = !ans[i];
  eq(L.scoreQuiz(D.quiz, ans).score, 7, "quiz one wrong " + i);
}

// Rupee formatting
eq(L.rs(9200), "Rs 9,200", "rs 9200");
eq(L.rs(85000), "Rs 85,000", "rs 85000");
eq(L.rs(75800), "Rs 75,800", "rs 75800");
eq(L.rs(1000000), "Rs 1,000,000", "rs 1000000");
eq(L.rs(0), "Rs 0", "rs 0");

// Progress
for (let done = 0; done <= 6; done++) {
  const p = L.progress(done, 6);
  eq(p.done, done, "progress done"); eq(p.pct, Math.round(done / 6 * 100), "progress pct");
}
eq(L.progress(0, 0).pct, 0, "progress empty");

console.log(n + " unit assertions passed");
