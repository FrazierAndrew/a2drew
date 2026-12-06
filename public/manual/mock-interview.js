window.GUIDES.push({
  id: 'fde-interview', title: 'Forward deployed engineer interview', category: 'Learn',
  description: 'Practice a full interview at a fictional distributor. Lead discovery, write the reconciliation logic, handle a failed rollout, and brief the COO.'
});

const mockRounds = [
  {
    name: 'Opening screen', role: 'Hiring manager', mins: 5,
    ask: 'Tell me about something you shipped for someone else. What did they originally ask for, and what did you actually deliver?',
    task: 'Give a two-minute answer using a real project. Say what you personally owned, describe one uncomfortable trade-off, and explain why that experience makes you want a customer-facing engineering role.',
    follow: 'I could hire you as a product engineer. Tell me about a decision you could only have made by sitting with the user.',
    check: 'Identify the person, the observed behavior, and the decision it changed. Give a measured result or name the evidence you still lack. Separate your contribution from the team’s.'
  },
  {
    name: 'Customer discovery', role: 'Purchasing lead', mins: 8,
    ask: 'My buyers are drowning in supplier emails. The COO promised us AI by Friday. What do you need from me?',
    task: 'Lead the first call out loud. Open a customer reply after asking the corresponding question. End by reflecting the problem back to the buyer in one sentence.',
    replies: [
      ['Walk me through yesterday’s miss.', 'A supplier moved half an order to next Tuesday. The buyer saw “confirmed” in the subject and missed the split. Dispatch promised the full quantity on Friday.'],
      ['Where do buyers spend time?', 'Two buyers review 80 acknowledgments per day at about six minutes each. Most are exact matches. Our ERP holds the order and the supplier sends a PDF or spreadsheet.'],
      ['Who can approve changes?', 'Only the assigned buyer can change an order. Purchasing can share redacted files. The ERP team can provide a nightly CSV this week and a sandbox write API next week.'],
      ['What would earn a second week?', 'Show us the late or short shipments in our existing morning review. We can label 40 old acknowledgments and give you one buyer for 30 minutes on Friday.']
    ],
    follow: 'The COO still expects automatic updates on Friday. What commitment can I take back to her today?',
    check: 'Promise an exception list against the nightly snapshot. Name the buyer who approves it and the cutoff time printed on it. Ask whether catching splits matters more than reducing review time before choosing a launch metric.'
  },
  {
    name: 'Decomposition', role: 'Deployment lead', mins: 7,
    ask: 'You have four working days and one buyer for half an hour. Draw the smallest pilot that can change the Friday review.',
    task: 'Specify one input, one decision, one output, and one manual fallback. Plan the four days. Tell me exactly how you would spend the buyer’s 30 minutes.',
    follow: 'The supplier with the most volume has clean spreadsheets. The supplier behind last week’s miss sends messy PDFs. Which gets the first deployment?',
    check: 'Choose against an explicit objective. For missed splits, replay the PDF supplier first. Reserve examples for evaluation before tuning. Spend buyer time resolving ambiguous labels and watching a timed review. Set a gate for expanding beyond this supplier.'
  },
  {
    name: 'Practical coding', role: 'Customer engineer', mins: 18,
    ask: 'Implement classify(order, shipments, pack_size). Return REVIEW, SHORT, LATE, or MATCH. Talk me through your tests.',
    task: 'Use Python or TypeScript in the answer box or your editor. Each input contains one order line. Shipments are the complete acknowledgment for that line. The order is in units. Shipment quantities are positive integers in EA or CS. CS needs a positive integer pack size. Dates are validated ISO date strings. Return REVIEW for empty shipments, invalid quantities, unknown units, missing required conversions, or excess total. Otherwise SHORT takes priority over LATE. A shipment after the due date is late.',
    sample: 'order = {units: 120, due: "2026-12-11"}\nshipments = [\n  {qty: 8, unit: "CS", date: "2026-12-11"},\n  {qty: 2, unit: "CS", date: "2026-12-15"}\n]\npack_size = 12',
    follow: 'A supplier resends the same PDF. At what layer should duplicates be detected? What if two legitimate shipments have identical quantities and dates?',
    check: 'The sample is LATE. With only its first row it is SHORT. Removing the pack size yields REVIEW. Two five-case rows on the due date at 12 units per case yield MATCH. Check excess and empty inputs too. Validate every row before returning SHORT. Deduplicate inbound messages or document revisions by stable identity while preserving distinct shipment lines.'
  },
  {
    name: 'System design', role: 'ERP engineer', mins: 10,
    ask: 'The buyer likes the queue. Design the path from a supplier PDF to an approved date change in our ERP. I need to know who can write and what happens if the network drops.',
    task: 'Sketch storage, extraction, reconciliation, review, and write-back. Trace one order with its evidence. Choose a consistency boundary and explain what changes when the nightly export is stale.',
    follow: 'Our API committed the change and timed out before returning the receipt. Your worker wakes up again. Show me its next three actions.',
    check: 'Store the approved proposal and outgoing job atomically. Recheck order version and buyer authority before writing. Reuse a stable operation ID and retrieve the original receipt if the ERP supports it. With no deduplication or authoritative read-back, park the uncertain write for reconciliation. Keep a visible audit trail.'
  },
  {
    name: 'Evaluation and incident', role: 'On-call lead', mins: 8,
    ask: 'On 40 held-out acknowledgments, buyers labeled 10 material exceptions. Your queue flags 12. Eight flags are correct. Would you expand to a second supplier?',
    task: 'Calculate precision and recall, say what those numbers leave out, and commit to an operating mode for Monday. Halfway through your answer, open the follow-up.',
    follow: 'Both misses are split shipments in one supplier’s new template. A buyer just found the same template in today’s queue. What do you do in the next hour?',
    check: 'Precision is 8/12, about 67%. Recall is 8/10, or 80%. Four unnecessary reviews and two missed exceptions have different costs. Route the affected template through manual review, identify affected orders since its first appearance, and notify their buyers. Replay a fresh labeled sample before restoring coverage.'
  },
  {
    name: 'Executive handoff', role: 'COO', mins: 4,
    ask: 'You have 90 seconds. Did the pilot work, what is still risky, and what decision do you need from me?',
    task: 'Use the observed results. Name who owns Monday’s queue, what the buyer does during an outage, and one reusable product change you would take back to engineering.',
    follow: 'You quoted six minutes per acknowledgment. Can I tell finance we saved eight staff-hours a day?',
    check: 'Eight hours is the estimated daily baseline across both buyers. Savings require timed assisted reviews including false alarms and corrections. Ask for a bounded second pilot with an owner, a review date, and an agreed missed-exception limit. A versioned supplier-template check is a concrete product handoff.'
  }
];

function mockInterviewPage() {
  const key = 'fde-mock.v1';
  const state = read(key, {step: 0, notes: {}, scores: {}});
  const total = mockRounds.length;
  function draw(focus) {
    const i = state.step, r = mockRounds[i];
    const nav = mockRounds.map((x,j) => '<button data-step="'+j+'" '+(j===i?'aria-current="step"':'')+'>'+esc(x.name)+'</button>').join('');
    const answered = Object.values(state.scores).filter(Boolean).length;
    const body = r ? '<p class="mock-speaker">'+esc(r.role)+' · '+r.mins+' minutes</p><h2 tabindex="-1">'+esc(r.name)+'</h2><blockquote>'+esc(r.ask)+'</blockquote><p>'+esc(r.task)+'</p>'+
      (r.sample ? '<pre><code>'+esc(r.sample)+'</code></pre>' : '')+
      (r.replies || []).map(([q,a])=>'<details><summary>'+esc(q)+'</summary><p>'+esc(a)+'</p></details>').join('')+
      '<label for="mock-answer">Your answer</label><textarea id="mock-answer" rows="'+(r.sample?12:5)+'">'+esc(state.notes[i] || '')+'</textarea><small>Notes and ratings save in this browser.</small>'+
      '<details><summary>Interviewer follow-up</summary><blockquote>'+esc(r.follow)+'</blockquote></details>'+
      '<details><summary>Review your answer</summary><p>'+esc(r.check)+'</p><label for="mock-score">How did you do?</label><select id="mock-score">'+['','Revisit','Partial','Ready'].map(v=>'<option value="'+v+'" '+(state.scores[i]===v?'selected':'')+'>'+(v||'Choose a rating')+'</option>').join('')+'</select></details>'+
      '<button class="mock-next" data-step="'+(i+1)+'">'+(i===total-1?'See debrief':'Next round')+' →</button>' :
      '<h2 tabindex="-1">Your debrief</h2><p>You rated '+answered+' of '+total+' rounds. Reopen a round to compare your answer with its review notes. Pick one decision you would change and practice explaining it in a minute.</p>'+
      mockRounds.map((x,j)=>'<details><summary>'+esc(x.name)+' · '+esc(state.scores[j] || 'Unrated')+'</summary><p class="mock-transcript">'+esc(state.notes[j] || 'No answer recorded.')+'</p><p>'+esc(x.check)+'</p><button data-step="'+j+'">Practice this round</button></details>').join('');
    main.innerHTML='<article class="report mock"><a class="back" href="#guide/interview">← Interview topics</a><div class="report-heading"><div><h1>Forward deployed engineer interview</h1><p>A fictional distributor has four days to rescue its purchasing pilot. Play the candidate through seven rounds in 60 minutes. Answer aloud, then open the follow-up and review your work.</p></div></div><div class="report-layout"><aside aria-label="Interview rounds"><h2>Interview rounds</h2>'+nav+'<button data-step="'+total+'" '+(i===total?'aria-current="step"':'')+'>Debrief</button></aside><section class="chapter mock-round">'+body+'</section></div></article>';
    const pane = main.querySelector('.mock');
    pane.onclick = e => {
      const button=e.target.closest('[data-step]');
      if (!button) return;
      state.step=Number(button.dataset.step);
      persist(key,state);
      draw(true);
    };
    pane.oninput = e => {
      if(e.target.id==='mock-answer') state.notes[i]=e.target.value;
      else if(e.target.id==='mock-score') state.scores[i]=e.target.value;
      else return;
      persist(key,state);
    };
    if(focus) pane.querySelector('.mock-round h2').focus();
  }
  draw(false);
}
