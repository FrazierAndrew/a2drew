window.GUIDES.push({
  id: 'project-ideas',
  title: 'Project Ideas',
  category: 'Create',
  description: 'Three forward deployed engineering projects, from the first operator interview to a deployment you can defend on a résumé.',
  research: {
    title: 'Project Ideas',
    reviewed: 'December 5, 2026',
    lead: 'Start with a venue that books live music. Your music background gives you a reason to be in the room, and one show gives you a deadline, a decision maker, and a way to find out whether your software helped.',
    sections: [
      {
        title: 'Choose by who will open their workflow',
        intro: 'In the Interview topics guide, 28 of 30 companies asked for scoping vague problems, 25 for feeding lessons back into the product, and 18 for evals. Choose the operator who will show you a past mistake and let you observe the next decision. That access is worth moving any of these projects to first place.',
        columns: ['Project', 'First person to approach', 'What you can prove'],
        rows: [
          ['Live-show advance desk', 'A venue production manager or house engineer. Ask for two versions of a rider and the final show sheet.', 'You can reconcile conflicting sources, earn an operator’s trust, and get a decision into use before doors open.'],
          ['Purchase-order exception desk', 'A buyer at a small distributor. Ask to watch them reconcile one supplier acknowledgment against an open order.', 'You can integrate with a system of record and recover correctly when a write succeeds but its confirmation gets lost.'],
          ['Issue router in shadow mode', 'An open-source maintainer with an incoming issue queue. Public history lets you build the first replay today.', 'You can measure whether an AI workflow beats cheap rules, then make a release decision under a real cost budget.']
        ],
        refs: [['OpenAI FDE role · discovery, adoption, and measurable workflow impact', 'https://openai.com/careers/forward-deployed-engineer-munich-munich-germany/']]
      },
      {
        title: 'Live-show advance desk',
        intro: 'The guitarist’s rider calls for four monitor mixes. The venue has two. Yesterday’s email says the band can bring an in-ear rack. Which setup should the house engineer prepare? Build the screen where the production manager resolves that question and publishes the agreed show sheet.',
        columns: ['Build in this order', 'Implementation'],
        rows: [
          ['Observe one advance', 'Ask the manager to reconstruct the last surprise at soundcheck. Identify who could approve a substitution, which message settled it, and where the engineer looked for the answer. Time the reconstruction. Start with monitors and inputs for one stage.'],
          ['Ingest a show packet', 'Accept an email export, a rider PDF, and a venue inventory CSV. A Python worker stores each original by hash and extracts requirements with show ID, quantity, unit, source page or message ID, and a verbatim excerpt. Keep revisions so a later email can amend just one requirement.'],
          ['Resolve the conflict', 'Use SQL or ordinary code for inventory and channel counts. Give the model the job of locating requests and proposed substitutions. In a TypeScript review screen, show both excerpts beside the mismatch. Only a named approver can mark the in-ear substitution confirmed. A new rider reopens affected decisions.'],
          ['Publish and hand off', 'Generate a dated PDF show sheet from approved rows. Give the house engineer a read-only link and a printable copy. Record the version they opened. For a second venue, swap inventory and approver configuration and record which assumptions still required code changes.']
        ],
        paragraphs: [
          'Evaluate at the requirement level. Have the engineer mark conflicts and their supporting evidence before seeing predictions. Hold out entire shows. Compare against a spreadsheet checklist on missed conflicts, false alarms per show, and minutes to an approved sheet. Count an undocumented substitution marked confirmed as a critical error.',
          'Interview demo: open the two conflicting sources, approve the substitution, then import a revision that changes only the bass input. The monitor decision should survive. Bring the printed sheet and the operator’s correction that made you change the revision logic. That sequence shows exactly where domain knowledge changed your design.'
        ]
      },
      {
        title: 'Purchase-order exception desk',
        intro: 'A supplier acknowledges “10 cs” against a purchase order for 120 units and moves half the shipment to Friday. Build the buyer’s morning queue of lines that need a decision. The buyer should be able to explain every flagged line to the supplier.',
        columns: ['Build in this order', 'Implementation'],
        rows: [
          ['Make a replayable order book', 'Start with a local Postgres order book, one supplier catalog with effective-dated pack sizes, and a folder of acknowledgment PDFs. Create examples of partial shipments, unknown SKUs, repeated attachments, and two pack sizes for the same item. Replace fixtures with approved redacted examples when a buyer joins.'],
          ['Separate reading from reconciliation', 'Extract supplier SKU, quantity, unit, promised date, and source text into typed rows. Join to the buyer’s item crosswalk. Code converts cases to units and compares quantities and dates. An unknown pack size becomes a question for the buyer. Display the competing interpretations and original line.'],
          ['Commit one narrow change', 'Let the buyer approve a revised promised date in a sandbox purchasing API. Check the current order version before writing. Persist the approval and an outgoing job together. Give the job a stable operation ID that the receiving API deduplicates. Record the receipt next to the source excerpt.'],
          ['Run the failure drill', 'Drop the response after the purchasing API commits, restart the worker, and replay the acknowledgment. Inspect the receiving audit log for exactly one date change. Then edit the PO between review and approval and show the stale proposal returning for review.']
        ],
        paragraphs: [
          'Pilot one supplier in read-only mode. Compare the buyer’s normal review against your queue on held-out orders. Track missed material changes, unnecessary reviews per 100 lines, and buyer minutes per order including corrections. Ask the buyer which discrepancy would stop rollout and make that case a release test.',
          'What earns résumé space here is the write-back boundary. A reviewer can follow one messy PDF line through unit conversion, human approval, a network failure, and a verified destination record. Onboard a second supplier and count the mappings you changed versus the reconciliation code you reused.'
        ]
      },
      {
        title: 'Issue router in shadow mode',
        intro: 'Pick a public repository with recurring ownership labels, such as documentation, packaging, and runtime. Give its maintainer a daily queue of incoming issues with a suggested owner, supporting evidence, and a way to decline. You can build and score the historical version before anyone grants you access.',
        columns: ['Build in this order', 'Implementation'],
        rows: [
          ['Reconstruct the decision', 'Collect issue-opened events and subsequent label history. Ask the maintainer which labels actually determine ownership. Reconstruct only the title and body available at opening. Drop cases where edits make that snapshot unknowable. Reserve the latest month for evaluation.'],
          ['Price the baseline', 'Route using the issue template and a keyword-to-owner map. For ambiguous cases retrieve similar previously resolved issues available on that date, then ask a model to choose an allowed owner or abstain. Include the closest precedent in each suggestion.'],
          ['Deploy in shadow mode', 'Store incoming events by delivery ID and compute suggestions privately. A maintainer can accept, reroute, or defer in a daily digest. Keep label writes behind an explicit approval and repository-scoped credentials. Record the rule or model version with each decision.'],
          ['Decide when the model is worth calling', 'On the same held-out issues, compare rules alone, model on every issue, and model only on ambiguous issues. At a common coverage level, report correct routes, minutes spent correcting mistakes, and cost per accepted route. Break results out by owner so a busy docs queue cannot hide a broken packaging route.']
        ],
        paragraphs: [
          'Bring one issue where the nearest precedent belonged to a team that has since handed off ownership. Add the maintainer’s dated ownership map, replay the example, and show the impact across the held-out set. This gives you a concrete answer when an interviewer asks what you learned from the customer.',
          'If access ends at public history, publish a reproducible replay and label the numbers offline. With a willing maintainer, report how many eligible issues they actually handled with the tool in a week and whether they elected to keep the digest.'
        ]
      },
      {
        title: 'The first weekend and the résumé line',
        intro: 'For the venue project, spend the first hour asking one question: “Can you show me the last time the show sheet was wrong, from the first message to what happened at soundcheck?” Write down the exact decision and who owned it.',
        paragraphs: [
          'Saturday, build one vertical slice. Use a fictional rider, a two-row venue inventory, and one dated email amendment. Finish when the engineer can trace a mismatch to its source, approve a substitution, and print a sheet. If you can get fifteen minutes with a venue operator, have them try the slice while you watch where they reach for their inbox.',
          'Sunday, turn the first correction into a regression case. Keep a second show packet untouched until you score it. For a pilot, agree on one upcoming show, an owner, and a fallback to the existing show sheet. After soundcheck, compare the approved sheet with what the crew actually used. Capture any discrepancy while the reason is fresh.',
          'For the portfolio, keep a redacted before-and-after packet, a runnable replay, and a one-page decision memo. Include a case the tool mishandled, what the operator changed, and the measured cost of leaving that decision with a human. A second deployment is worth describing when you can name something the next operator could configure unaided.',
          'Résumé template after a live pilot: “Piloted a rider-reconciliation tool with [venue or team] across [N] shows. Median advance time moved from [A] to [B] minutes, with [M] missed conflicts out of [K] independently labeled conflicts.” Fill in observed numbers and how you timed the baseline. For a solo build, lead with “Replayed [N] held-out show packets” and report the offline result.'
        ]
      }
    ]
  }
});
