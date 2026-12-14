// ProtectorPak canonical sample data. Grounded facts checked 14 Dec 2026
// (guides citing BEOE fee structure, beoe.gov.pk): direct route Rs 9,200,
// licensed OEP Rs 22,200, processing case Rs 13,200. People/dates/quote SAMPLE.
const ProtectorPakData = {
  today: "2026-12-14",
  persona: { name: "Naveed Akhtar", age: 29, city: "Gujranwala", job: "electrician", country: "Saudi Arabia", cityAbroad: "Riyadh", route: "direct", quote: 85000 },
  routes: {
    direct: {
      label: "Direct (found job yourself)", total: 9200,
      items: [
        { name: "OPF Welfare Fund", amount: 4000, note: "welfare fund contribution" },
        { name: "State Life insurance", amount: 2500, note: "Rs 1,000,000 life cover · 5 years" },
        { name: "Registration", amount: 2500, note: "protector registration" },
        { name: "OEC fee", amount: 200, note: "Overseas Employment Corporation" }
      ]
    },
    oep: {
      label: "Through licensed OEP", total: 22200,
      items: [
        { name: "OPF Welfare Fund", amount: 4000, note: "welfare fund contribution" },
        { name: "State Life insurance", amount: 2500, note: "Rs 1,000,000 life cover · 5 years" },
        { name: "Registration", amount: 500, note: "protector registration via OEP" },
        { name: "OEC fee", amount: 200, note: "Overseas Employment Corporation" },
        { name: "OEP service charge (capped)", amount: 15000, note: "official cap Rs 15,000" }
      ]
    },
    processing: {
      label: "Processing case (via OEP)", total: 13200,
      items: [
        { name: "OPF Welfare Fund", amount: 4000, note: "welfare fund contribution" },
        { name: "State Life insurance", amount: 2500, note: "Rs 1,000,000 life cover · 5 years" },
        { name: "Registration", amount: 500, note: "protector registration via OEP" },
        { name: "OEC fee", amount: 200, note: "Overseas Employment Corporation" },
        { name: "OEP service charge (capped)", amount: 6000, note: "processing-case cap Rs 6,000" }
      ]
    }
  },
  // Sample file tracker — Naveed, direct route. Sample dates/statuses.
  fileSteps: [
    { step: "Job offer — Riyadh", status: "DONE", note: "electrician · found through his brother" },
    { step: "e-Protector application", status: "DONE", note: "online for direct emigrants since Jan 2024" },
    { step: "Fee paid — Raast QR", status: "DONE", note: "Rs 9,200 cashless · receipt saved" },
    { step: "Insurance + OPF recorded", status: "DONE", note: "Rs 1,000,000 cover · 5 years" },
    { step: "Protector stamp", status: "NEXT", note: "BEOE clearance before flying" },
    { step: "Fly to Riyadh", status: "TODO", note: "passport stays with Naveed" }
  ],
  verifyQuestions: [
    { id: "licence", q: "Does the agent show an OEP licence number (e.g. 3555/RWP) you can check free on beoe.gov.pk?", good: true, why: "Licence number first — no number, nothing to verify." },
    { id: "permission", q: "Is there a BEOE permission number for this exact job?", good: true, why: "Permission must name the same agency, country and trade." },
    { id: "match", q: "Do name, status (Valid) and address match on beoe.gov.pk?", good: true, why: "A mismatch means you are not dealing with the licensed office." },
    { id: "visitVisa", q: "Is the job offered on a visit visa?", good: false, why: "Red flag — a visit-visa job is illegal in the Gulf." },
    { id: "cash", q: "Is cash demanded with no receipt?", good: false, why: "Red flag — pay cashless (Raast QR) and keep the receipt." },
    { id: "passport", q: "Does the agent keep your passport?", good: false, why: "Red flag — your passport stays with you." }
  ],
  traps: [
    { title: "No OEP licence number", fix: "Nothing to check on beoe.gov.pk — walk away." },
    { title: "No BEOE permission number", fix: "No permission for this job, agency, country or trade." },
    { title: "Job on a visit visa", fix: "Illegal in the Gulf. Always. No exceptions." },
    { title: "Cash only, no receipt", fix: "No record = no proof you ever paid." },
    { title: "Medical / file charges before verification", fix: "Charges before licence + permission check are a trap." },
    { title: "Travel agency selling a work visa", fix: "Travel agencies have no authority to sell work visas." },
    { title: "Salary too good to be true", fix: "Fake jobs wear big salaries." },
    { title: "Agent keeps your passport", fix: "Your passport stays with you, not in an agent's drawer." }
  ],
  quiz: [
    { q: "The official direct-route protector total is Rs 9,200.", a: true, why: "Trap-proof: 4,000 + 2,500 + 2,500 + 200 = Rs 9,200." },
    { q: "A job on a visit visa is legal in Saudi Arabia if the agent says so.", a: false, why: "Trap #3 — visit-visa jobs are illegal in the Gulf." },
    { q: "You can check an OEP licence free on beoe.gov.pk.", a: true, why: "Trap #1 — licence + permission, both free to check." },
    { q: "A travel agency can legally sell you a work visa.", a: false, why: "Trap #6 — travel agencies have no such authority." },
    { q: "Paying cash with no receipt is fine if the office looks big.", a: false, why: "Trap #4 — cashless Raast QR, receipt saved." },
    { q: "Through a licensed OEP the official total is Rs 22,200.", a: true, why: "Service charge capped at Rs 15,000 — total Rs 22,200." },
    { q: "The agent should keep your passport until you fly.", a: false, why: "Trap #8 — your passport stays with you." },
    { q: "Fake agents can be reported on FIA helpline 1991.", a: true, why: "Report: FIA 1991, complaint.fia.gov.pk; BEOE for licensed promoters." }
  ],
  checklist: [
    "Check OEP licence number on beoe.gov.pk",
    "Check BEOE permission number for this job",
    "Match name, Valid status and address",
    "Confirm permission names same agency / country / trade",
    "Pay cashless by Raast QR, keep the receipt",
    "Keep your passport with you"
  ],
  facts: [
    "Direct route official total Rs 9,200; licensed OEP Rs 22,200; processing case Rs 13,200",
    "State Life insurance Rs 2,500 = Rs 1,000,000 life cover for 5 years",
    "e-Protector online for direct emigrants since Jan 2024 — no office visit",
    "NBP Raast QR cashless payment since July 2026",
    "Verify free on beoe.gov.pk: licence (e.g. 3555/RWP) + permission number",
    "Report fake agents: FIA helpline 1991, complaint.fia.gov.pk"
  ]
};
if (typeof module !== "undefined") module.exports = ProtectorPakData;
