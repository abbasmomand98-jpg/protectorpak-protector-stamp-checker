// ProtectorPak pure logic — no DOM, unit-testable in Node.
const ProtectorPakLogic = (() => {
  function rs(n) { return "Rs " + Number(n).toLocaleString("en-US"); }
  function routeTotal(route) {
    return route.items.reduce((sum, item) => sum + item.amount, 0);
  }
  // Compare an agent quote (sample or user-entered) with the official total.
  function feeCheck(route, quote) {
    const total = routeTotal(route);
    const q = Math.max(0, Number(quote) || 0);
    const overcharge = Math.max(0, q - total);
    const verdict = q === 0 ? "ENTER A QUOTE"
      : q <= total ? "AT OR UNDER OFFICIAL"
      : overcharge >= total ? "OVERCHARGE — WALK AWAY"
      : "ABOVE OFFICIAL — ASK WHY";
    return {
      label: route.label, total, quote: q, overcharge,
      saves: overcharge, // what you keep by paying the official fee
      multiple: total ? Math.round((q / total) * 100) / 100 : 0,
      verdict
    };
  }
  function trackerSummary(steps) {
    const done = steps.filter(s => s.status === "DONE").length;
    const next = steps.find(s => s.status === "NEXT") || null;
    return {
      total: steps.length, done,
      pct: steps.length ? Math.round(done / steps.length * 100) : 0,
      nextStep: next ? next.step : "Complete"
    };
  }
  // answers: {id: true/false}. Red flags (visit visa/cash/passport) override.
  function verifyVerdict(questions, answers) {
    let score = 0, redFlags = 0;
    const detail = questions.map(q => {
      const a = answers[q.id];
      const goodAnswer = q.good ? a === true : a === false;
      const red = !q.good && a === true;
      if (red) redFlags++;
      if (goodAnswer) score++;
      return { id: q.id, ok: goodAnswer, red, why: q.why };
    });
    const verdict = redFlags > 0 ? "WALK AWAY"
      : score === questions.length ? "VERIFIED"
      : score >= 4 ? "CAUTION"
      : "WALK AWAY";
    return { score, total: questions.length, redFlags, verdict, detail };
  }
  function scoreQuiz(quiz, answers) {
    let score = 0; const detail = quiz.map((item, i) => {
      const ok = answers[i] === item.a; if (ok) score++;
      return { ok, why: item.why };
    });
    return { score, total: quiz.length, detail };
  }
  function progress(done, totalItems) {
    return { done, total: totalItems, pct: totalItems ? Math.round(done / totalItems * 100) : 0 };
  }
  return { rs, routeTotal, feeCheck, trackerSummary, verifyVerdict, scoreQuiz, progress };
})();
if (typeof module !== "undefined") module.exports = ProtectorPakLogic;
