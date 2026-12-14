// ProtectorPak DOM smoke test — fake DOM, node dom-smoke.js
const fs = require("fs");
let n = 0;
function ok(cond, msg) { n++; if (!cond) { console.error("FAIL:", msg); process.exit(1); } }
function has(id, s, msg) { ok(els[id].innerHTML.includes(s) || els[id].textContent.includes(s), msg + " (missing: " + s + ")"); }

class El {
  constructor(tag) {
    this.tagName = tag; this.children = []; this.style = {}; this.className = "";
    this._innerHTML = ""; this.textContent = ""; this.value = ""; this.checked = false;
    this.selected = false; this.listeners = {};
  }
  set innerHTML(v) {
    this._innerHTML = v;
    const re = /id="([^"]+)"/g; let m;
    while ((m = re.exec(v))) { if (!els[m[1]]) els[m[1]] = new El("div"); }
  }
  get innerHTML() { return this._innerHTML; }
  appendChild(c) {
    this.children.push(c);
    if (c.selected) this.value = c.value;
    if (!this.value) this.value = c.value;
    return c;
  }
  addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); }
  dispatch(ev) { (this.listeners[ev] || []).forEach(fn => fn()); }
}

const html = fs.readFileSync(__dirname + "/index.html", "utf8");
const els = {};
let m; const idRe = /id="([^"]+)"/g;
while ((m = idRe.exec(html))) els[m[1]] = new El("div");
ok(Object.keys(els).length >= 20, "index.html exposes ids");

global.document = {
  getElementById: id => { if (!els[id]) els[id] = new El("div"); return els[id]; },
  createElement: tag => new El(tag)
};
global.ProtectorPakData = require("./data.js");
global.ProtectorPakLogic = require("./logic.js");
require("./app.js");

// Initial fee render: Naveed canonical figures
has("fee-result", "Rs 9,200 official", "hero official total");
has("fee-result", "Rs 85,000", "sample quote");
has("fee-result", "Rs 75,800", "saves amount");
has("fee-result", "OVERCHARGE", "overcharge verdict");
has("fee-result", "Rs 1,000,000", "insurance cover");
has("fee-summary", "Rs 22,200", "OEP total in summary");
has("fee-summary", "Rs 62,800", "OEP saving in summary");
has("fee-summary", "beoe.gov.pk", "honesty source");

// Switch route to OEP -> Rs 22,200, overcharge Rs 62,800
els["fee-route"].value = "oep"; els["fee-route"].dispatch("change");
has("fee-result", "Rs 22,200 official", "OEP official total");
has("fee-result", "Rs 62,800", "OEP overcharge");
els["fee-route"].value = "processing"; els["fee-btn"].dispatch("click");
has("fee-result", "Rs 13,200 official", "processing total");
els["fee-route"].value = "direct"; els["fee-quote"].value = "9200"; els["fee-btn"].dispatch("click");
has("fee-result", "AT OR UNDER OFFICIAL", "fair quote verdict");
els["fee-quote"].value = "85000"; els["fee-btn"].dispatch("click");
has("fee-result", "Rs 75,800", "Naveed restored");

// Tracker
has("tracker-list", "Rs 9,200 paid", "tracker paid");
has("tracker-list", "Protector stamp", "next step");
has("tracker-list", "Naveed", "persona in tracker");
has("tracker-summary", "Rs 22,200", "tracker OEP note");

// Verify: all-safe answers -> VERIFIED; visit visa yes -> WALK AWAY
["licence", "permission", "match"].forEach(id => { els["verify-" + id + "-yes"].checked = true; });
["visitVisa", "cash", "passport"].forEach(id => { els["verify-" + id + "-no"].checked = true; });
els["verify-btn"].dispatch("click");
has("verify-result", "VERIFIED", "verified verdict");
els["verify-visitVisa-yes"].checked = true; els["verify-visitVisa-no"].checked = false;
els["verify-btn"].dispatch("click");
has("verify-result", "WALK AWAY", "visit visa red flag verdict");
has("verify-result", "RED FLAG", "red flag row");
has("verify-result", "1991", "FIA helpline in verdict");

// Checklist
has("checklist-progress", "0 of 6", "checklist start");
els["check-0"].checked = true; els["check-0"].dispatch("change");
has("checklist-progress", "1 of 6", "checklist progress");

// Spotter: traps, facts, quiz all-correct
has("flags-list", "visit visa", "trap visit visa");
has("facts-strip", "FIA helpline 1991", "report fact");
const D = global.ProtectorPakData;
D.quiz.forEach((q, i) => { els["quiz-" + i + (q.a ? "-true" : "-false")].checked = true; });
els["quiz-btn"].dispatch("click");
has("quiz-result", "8 of 8", "quiz perfect score");
has("quiz-result", "Check first, pay later", "quiz reward line");

// Tabs switch sections
els["tab-tracker"].dispatch("click");
ok(els["section-tracker"].style.display === "", "tracker visible");
ok(els["section-fee"].style.display === "none", "fee hidden");
ok(els["tab-tracker"].className.includes("active"), "tracker tab active");
els["tab-spotter"].dispatch("click");
ok(els["section-spotter"].style.display === "", "spotter visible");
els["tab-fee"].dispatch("click");
ok(els["section-fee"].style.display === "", "fee visible again");

// Reset restores defaults
els["reset-demo"].dispatch("click");
has("fee-result", "Rs 9,200 official", "reset fee");
has("tracker-list", "Rs 9,200 paid", "reset tracker");
ok(els["quiz-result"].innerHTML === "", "reset quiz cleared");
ok(els["verify-result"].innerHTML === "", "reset verify cleared");

// HTML honesty + structure
["SAMPLE DATA", "beoe.gov.pk", "unofficial", "abbasmomand98@gmail.com",
 "Rs 9,200 official", "1991"].forEach(s => ok(html.includes(s), "html contains " + s));
["data.js", "logic.js", "app.js", "style.css"].forEach(f => ok(html.includes(f), "html loads " + f));

console.log(n + " DOM assertions passed");
