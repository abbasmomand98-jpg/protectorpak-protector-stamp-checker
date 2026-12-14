// ProtectorPak demo wiring. "Today" is pinned to 2026-12-14 so the sample
// figures (Rs 9,200 official, Rs 85,000 sample quote, Naveed) stay stable.
(function () {
  var D = ProtectorPakData, L = ProtectorPakLogic;
  var TODAY = D.today; // "2026-12-14"
  function el(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  // Tabs
  var tabs = ["fee", "verify", "tracker", "spotter"];
  tabs.forEach(function (t) {
    el("tab-" + t).addEventListener("click", function () {
      tabs.forEach(function (u) {
        el("section-" + u).style.display = u === t ? "" : "none";
        el("tab-" + u).className = "tab-btn" + (u === t ? " active" : "");
      });
    });
  });

  // Fee checker
  var routeSel = el("fee-route"), quoteInput = el("fee-quote");
  if (!quoteInput.value) quoteInput.value = "85000"; // Naveed sample quote
  Object.keys(D.routes).forEach(function (key) {
    var o = document.createElement("option");
    o.value = key; o.textContent = D.routes[key].label + " — " + L.rs(D.routes[key].total);
    if (key === "direct") o.selected = true;
    routeSel.appendChild(o);
  });
  function renderFee() {
    var route = D.routes[routeSel.value] || D.routes.direct;
    var quote = parseInt(quoteInput.value, 10) || 0;
    var r = L.feeCheck(route, quote);
    var html = '<div class="hero"><p class="eyebrow">OFFICIAL TOTAL · ' + esc(route.label.toUpperCase()) + ' · ' + esc(TODAY) + '</p>' +
      '<div class="big">' + L.rs(r.total) + ' official</div>' +
      '<p>Agent quote ' + L.rs(r.quote) + ' — overcharge ' + L.rs(r.overcharge) +
      '. Paying the official fee saves you ' + L.rs(r.saves) + '.</p></div>';
    html += route.items.map(function (item) {
      return '<div class="row"><div><span class="name">' + esc(item.name) + '</span>' +
        '<div class="sub">' + esc(item.note) + '</div></div><div class="val">' + L.rs(item.amount) + '</div></div>';
    }).join("");
    html += [
      ["Official total", route.label, L.rs(r.total)],
      ["Agent quote", "sample quote — enter your own", L.rs(r.quote)],
      ["Overcharge", r.multiple + "× the official fee", L.rs(r.overcharge)],
      ["You save", "by paying the official fee", L.rs(r.saves)],
      ["Verdict", "confirm fees on beoe.gov.pk", r.verdict]
    ].map(function (row) {
      return '<div class="row"><div><span class="name">' + esc(row[0]) + '</span><div class="sub">' + esc(row[1]) + '</div></div><div class="val">' + esc(row[2]) + '</div></div>';
    }).join("");
    el("fee-result").innerHTML = html;
    el("fee-summary").textContent = "Naveed's sample: direct Rs 9,200 vs Rs 85,000 quote — saves Rs 75,800. Licensed OEP Rs 22,200 (still Rs 62,800 less); processing case Rs 13,200. Sample quote — confirm fees on beoe.gov.pk.";
  }
  el("fee-btn").addEventListener("click", renderFee);
  routeSel.addEventListener("change", renderFee);
  quoteInput.addEventListener("change", renderFee);

  // Verify checker + checklist
  function renderVerify() {
    el("verify-list").innerHTML = D.verifyQuestions.map(function (q, i) {
      return '<div class="quiz-item"><p><strong>' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<label><input type="radio" name="verify-' + q.id + '" id="verify-' + q.id + '-yes" value="yes"> Yes</label> ' +
        '<label><input type="radio" name="verify-' + q.id + '" id="verify-' + q.id + '-no" value="no"> No</label></div>';
    }).join("");
  }
  el("verify-btn").addEventListener("click", function () {
    var answers = {};
    D.verifyQuestions.forEach(function (q) {
      if (el("verify-" + q.id + "-yes").checked) answers[q.id] = true;
      else if (el("verify-" + q.id + "-no").checked) answers[q.id] = false;
    });
    var r = L.verifyVerdict(D.verifyQuestions, answers);
    el("verify-result").innerHTML = '<div class="hero"><p class="eyebrow">YOUR VERDICT</p><div class="big">' + esc(r.verdict) + '</div><p>' +
      r.score + ' of ' + r.total + ' safe answers' +
      (r.redFlags ? ' — ' + r.redFlags + ' red flag(s). Red flags override every green tick. Report: FIA helpline 1991.' :
        r.verdict === "VERIFIED" ? ' — licence and permission check out. Pay cashless, keep the receipt.' :
        ' — fix the gaps below before any payment.') + '</p></div>' +
      r.detail.map(function (d, i) {
        return '<div class="row"><div><span class="name">' + (i + 1) + '. ' + (d.red ? "RED FLAG" : d.ok ? "Safe" : "Gap") + '</span><div class="sub">' + esc(d.why) + '</div></div></div>';
      }).join("");
  });
  function renderChecklist() {
    el("checklist-list").innerHTML = D.checklist.map(function (c, i) {
      return '<div class="check-item"><label><input type="checkbox" id="check-' + i + '"> ' + esc(c) + '</label></div>';
    }).join("");
    D.checklist.forEach(function (_, i) { el("check-" + i).addEventListener("change", updateChecklist); });
    updateChecklist();
  }
  function updateChecklist() {
    var done = 0;
    D.checklist.forEach(function (_, i) { if (el("check-" + i).checked) done++; });
    var p = L.progress(done, D.checklist.length);
    el("checklist-progress").textContent = p.done + " of " + p.total + " checks done (" + p.pct + "%).";
  }

  // Tracker
  function renderTracker() {
    var s = L.trackerSummary(D.fileSteps);
    el("tracker-list").innerHTML =
      '<div class="hero"><p class="eyebrow">SAMPLE FILE · NAVEED AKHTAR · RIYADH ELECTRICIAN</p>' +
      '<div class="big">' + L.rs(9200) + ' paid</div>' +
      '<p>' + s.done + ' of ' + s.total + ' steps done (' + s.pct + '%). Next: ' + esc(s.nextStep) + '.</p></div>' +
      D.fileSteps.map(function (step, i) {
        return '<div class="row"><div><span class="name">' + (i + 1) + ' · ' + esc(step.step) + '</span>' +
          '<div class="sub">' + esc(step.note) + '</div></div>' +
          '<div class="val">' + esc(step.status) + '</div></div>';
      }).join("");
    el("tracker-summary").textContent = "Sample file: Rs 9,200 paid cashless on the direct route; protector stamp next. Through a licensed OEP the same file totals Rs 22,200.";
  }

  // Spotter quiz + traps + facts
  function renderQuiz() {
    el("quiz-list").innerHTML = D.quiz.map(function (q, i) {
      return '<div class="quiz-item"><p><strong>' + (i + 1) + '.</strong> ' + esc(q.q) + '</p>' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-true" value="true"> True</label> ' +
        '<label><input type="radio" name="quiz-' + i + '" id="quiz-' + i + '-false" value="false"> False</label></div>';
    }).join("");
  }
  el("quiz-btn").addEventListener("click", function () {
    var answers = D.quiz.map(function (_, i) {
      if (el("quiz-" + i + "-true").checked) return true;
      if (el("quiz-" + i + "-false").checked) return false;
      return null;
    });
    var r = L.scoreQuiz(D.quiz, answers);
    el("quiz-result").innerHTML = '<div class="hero"><p class="eyebrow">YOUR SCORE</p><div class="big">' + r.score + ' of ' + r.total + '</div><p>' +
      (r.score === r.total ? "You know all 8 traps. Check first, pay later." : "Check the traps below — each one can cost the whole job.") + '</p></div>' +
      r.detail.map(function (d, i) {
        return '<div class="row"><div><span class="name">' + (i + 1) + '. ' + (d.ok ? "Correct" : "Not quite") + '</span><div class="sub">' + esc(d.why) + '</div></div></div>';
      }).join("");
  });
  el("flags-list").innerHTML = D.traps.map(function (t, i) {
    return '<div class="row"><div><span class="name">' + (i + 1) + '. ' + esc(t.title) + '</span><div class="sub">' + esc(t.fix) + '</div></div></div>';
  }).join("");
  el("facts-strip").innerHTML = D.facts.map(function (f) {
    return '<div class="row"><div>' + esc(f) + '</div></div>';
  }).join("");

  el("reset-demo").addEventListener("click", function () {
    routeSel.value = "direct"; quoteInput.value = "85000";
    renderFee(); renderVerify(); renderChecklist(); renderTracker(); renderQuiz();
    el("verify-result").innerHTML = ""; el("quiz-result").innerHTML = "";
  });

  renderFee(); renderVerify(); renderChecklist(); renderTracker(); renderQuiz();
})();
