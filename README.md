# ProtectorPak — Protector Stamp Checker (UX Concept)

Rs 9,200 official. Agents quote Rs 85,000.

ProtectorPak is a protector stamp and agent checker for Pakistan. December 2026 — January Gulf hiring is starting: Saudi, UAE and Qatar jobs, one flight away. Before flying, every Pakistani worker needs Protector of Emigrants (BEOE) clearance. Agents inflate this one step — and fake agents sell jobs that do not exist. ProtectorPak checks the official fee line by line, verifies the agent's licence and permission, tracks your file, and spots the 8 traps.

**Live demo:** https://abbasmomand98-jpg.github.io/protectorpak-protector-stamp-checker/
**Code:** https://github.com/abbasmomand98-jpg/protectorpak-protector-stamp-checker
**Case study:** https://www.behance.net/gallery/000000000/ProtectorPak-Protector-Stamp-Checker-(UX-Concept)

## The sample story

Naveed Akhtar, 29, Gujranwala — electrician job in Riyadh found through his brother (direct route). A local agent quoted him Rs 85,000 for "protector + file" (sample quote).

| Route | Official total | vs Rs 85,000 sample quote |
|---|---|---|
| Direct (found job yourself) | Rs 9,200 | saves Rs 75,800 |
| Through licensed OEP | Rs 22,200 | still Rs 62,800 less |
| Processing case (via OEP) | Rs 13,200 | saves Rs 71,800 |

Direct route line by line: OPF Welfare Fund Rs 4,000 + State Life insurance Rs 2,500 (Rs 1,000,000 life cover, 5 years) + registration Rs 2,500 + OEC fee Rs 200 = Rs 9,200. Through a licensed OEP: registration Rs 500 and the OEP service charge capped at Rs 15,000 (processing cases cap Rs 6,000) give Rs 22,200 / Rs 13,200.

## Honesty note

All people, dates and the Rs 85,000 agent quote are sample data. ProtectorPak is an unofficial UX concept, not affiliated with BEOE, OPF, OEC or any agent. Confirm current fees and verify licences on beoe.gov.pk before paying anyone.

Grounded facts used (web search 14 Dec 2026, guides citing the BEOE fee structure at beoe.gov.pk): direct route Rs 9,200 and licensed-OEP Rs 22,200 as above; e-Protector online for direct emigrants since Jan 2024, no office visit; NBP Raast QR cashless payment since July 2026. Verify a recruiter free on beoe.gov.pk: OEP licence number (e.g. 3555/RWP format) plus BEOE permission number for the specific job; name, status (Valid) and address must match, and permission must name the same agency, country and trade. Red flags: no licence, no permission, visit-visa job (illegal in the Gulf), cash with no receipt, medical/file charges before verification, travel agency selling a work visa (no authority), salary too good to be true, passport kept. Report fake agents: FIA helpline 1991, complaint.fia.gov.pk; BEOE for licensed promoters.

## How it works

Pure HTML/CSS/JS, no frameworks, no build step. Open `index.html` and it runs.

- `data.js` — all canonical data in one place: the three official fee routes with line items, the persona, sample file steps, verify questions, the 8 traps, quiz, checklist, facts. Every number on the page comes from here.
- `logic.js` — pure functions with no DOM access: `routeTotal(route)` (line items sum to the official total), `feeCheck(route, quote)` (official total, overcharge, savings, multiple, verdict), `trackerSummary(steps)`, `verifyVerdict(...)` (VERIFIED / CAUTION / WALK AWAY, red flags override), `scoreQuiz(...)`, `progress(...)`, and `rs(n)` rupee formatting. Because it is pure, Node can test it directly.
- `app.js` — page wiring only: tab switching, rendering fee/verify/tracker/spotter sections from the data, and handling clicks. "Today" is pinned to 2026-12-14 so the sample figures stay stable.
- `index.html` / `style.css` — semantic sections per tab, passport navy `#1E3A8A` on paper `#F8FAFC`, stamp green `#15803D`, red traps, soft green safe marks.
- `test.js` — unit tests for the logic and canonical fee math. Run `node test.js`.
- `dom-smoke.js` — a fake-DOM smoke test that loads the real `app.js`, simulates clicks, and checks the rendered figures. Run `node dom-smoke.js`.

## What you can learn from this project

- **Separate data, logic, and wiring.** Fee tables live in `data.js`, maths in `logic.js`, DOM in `app.js`. Change a fee once and the checker, tracker and tests all agree.
- **Pure functions are testable functions.** `feeCheck()` and `verifyVerdict()` take inputs and return outputs, so the unit assertions run in Node with no browser.
- **Design for the season.** The checker exists because it is December: January Gulf hiring means protector files are being sold right now. Local timing is a feature.
- **Honesty as UI.** "SAMPLE DATA" pills, "sample quote", "unofficial concept" and "confirm fees on beoe.gov.pk" are part of the interface, not fine print. Never fake an official stamp.
- **One canonical story.** Naveed's Rs 85,000 sample quote against Rs 9,200 official anchors every screen, so the numbers never drift between pages.
- **A fake DOM can smoke-test real wiring.** `dom-smoke.js` builds just enough DOM to run `app.js` and click through it — no dependencies.

## Fork it

Fork this repo and adapt the pattern to your own local problem: swap `data.js` for your country's emigration, visa or licensing fees; keep the fee → verify → tracker → spotter structure; write your own canonical story with real, dated, labelled figures; and keep the honesty notes. If your town's pain is driving-licence agents, passport offices, or university admissions — the pattern travels.

Available for new projects: abbasmomand98@gmail.com
