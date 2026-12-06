// Interview topics: one Manual card, one tab per role or company.
// To cover a new role or company, add another object to window.INTERVIEW_TRACKS with the same shape.
// Each skill's `count` is how many of `basis.total` (companies or postings) asked for it.
window.INTERVIEW_TRACKS = [
  {
    id: 'fde',
    name: 'Forward deployed engineer',
    reviewed: 'December 5, 2026',
    basis: { total: 30, unit: 'companies', postings: 105, listings: 277 },
    summary: 'A forward deployed engineer (FDE) is a software engineer who works inside a customer’s company, figures out what they actually need, and builds it into production on their systems. There is no sales quota. The job is part engineer, part consultant, part product manager: you scope a messy problem, prototype fast, ship the real thing, then tell your own product team what the next customer will need. Today most openings are at AI companies, where the thing being deployed is LLMs and agents.',
    method: 'I pulled every open job whose title says forward deployed (or FDE) from the public job boards of 30 companies on December 5, 2026: 277 listings. Many were the same job posted in several cities, so I merged those, which left 105 distinct postings. I dropped manager, product manager, program manager, recruiter and strategist roles, so these are individual engineering jobs only. Each bar counts companies rather than postings, so Palantir’s 22 postings don’t outvote Vercel’s one.',
    groups: [
      {
        title: 'How you work',
        intro: 'These show up more often than any technology. Almost every company describes the same person: someone who can take a vague business problem from a customer, turn it into a plan, build a first version fast, and explain it to an executive.',
        skills: [
          ['Scoping vague problems into requirements', 28, 'Running discovery, writing the scope of work, turning “we want AI” into a spec.'],
          ['Prototypes, demos and pilots', 27, 'Proof of concept first, production second. Speed is the point.'],
          ['Working directly with customers', 26, 'Embedded on site or in their Slack, coding side by side with their engineers.'],
          ['Explaining to executives and non-engineers', 26, 'Many postings say you should hold your own with senior engineers and executives alike.'],
          ['Feeding lessons back to the product team', 25, 'Turning one-off customer work into reusable features, playbooks and roadmap input.'],
          ['Owning delivery end to end', 24, 'From first call to production, monitoring and adoption.'],
          ['Founder or early-startup experience', 23, 'Almost always listed as a plus, not a requirement. Building a product from zero counts.'],
          ['Comfort with ambiguity', 22, 'Moving forward without a manager telling you what to do next.'],
          ['Debugging unfamiliar systems', 19, 'Digging into a customer’s code, data and infrastructure you have never seen.'],
          ['Writing playbooks and documentation', 18, 'Reference architectures, internal knowledge bases, write-ups of what worked.'],
          ['Consulting or professional services background', 16, 'Listed as an alternative path into the role.'],
          ['Willingness to travel', 16, 'Usually 25 to 50 percent. Palantir lists up to 75; one Anduril role up to 80.']
        ]
      },
      {
        title: 'Languages and building',
        intro: 'Python is the default, TypeScript is the clear second, and most companies want someone who can build a whole working app, not one layer of it. Java, Go and C++ mostly come from Palantir, Anduril and infrastructure companies.',
        skills: [
          ['APIs, REST and SDKs', 24, 'Calling and building APIs is the glue of every integration.'],
          ['Python', 19, 'Named outright by 19 companies. Many others just say “strong coder”.'],
          ['TypeScript', 16, 'Usually alongside Python, for front ends and Node services.'],
          ['Full-stack or front-end work', 15, 'OpenAI asks for 7+ years of full-stack experience for its FDSE role.'],
          ['JavaScript and Node', 12, ''],
          ['Go', 12, 'Mostly infrastructure-heavy companies like Cloudflare, Modal and Cohere.'],
          ['SQL and relational databases', 9, 'Postgres and MySQL by name.'],
          ['React', 9, ''],
          ['Java', 8, 'Heavily from Palantir.'],
          ['Rust', 5, ''],
          ['C++', 3, 'Defense and edge systems.']
        ]
      },
      {
        title: 'AI skills',
        intro: 'At the AI labs and AI startups, “production experience with LLMs” is the line that matters most. Anthropic’s posting is the most specific: prompt engineering, agent development, evaluation frameworks, and deliverables like MCP servers, sub-agents and agent skills.',
        skills: [
          ['LLMs and generative AI in production', 23, 'Not demos: shipped apps that real users rely on.'],
          ['Agents and agentic workflows', 23, 'Multi-step systems that call tools and act, not just chat.'],
          ['Evals', 18, 'Measuring whether the model’s output is right before and after you change it. 18 companies, including Anthropic, OpenAI, Palantir, Databricks and Ramp.'],
          ['Retrieval (RAG), embeddings, vector search', 12, 'Getting the right company documents in front of the model.'],
          ['Classic ML and data science', 9, 'PyTorch, pandas, scikit-learn. Mostly Databricks, Palantir and Snorkel.'],
          ['Inference, latency and cost', 9, 'Serving models fast and cheaply. Baseten, Modal, Cohere, Deepgram.'],
          ['MCP (Model Context Protocol)', 8, 'Anthropic, Databricks, Figma, Gusto, Notion, Scale AI, Vercel, Zip.'],
          ['Prompt engineering', 7, ''],
          ['Fine-tuning and post-training', 5, ''],
          ['GPUs and CUDA', 4, 'Infrastructure roles only.']
        ]
      },
      {
        title: 'Infrastructure, data and security',
        intro: 'You deploy into someone else’s environment, so you need enough infrastructure to get software running safely on their cloud and connected to their systems. Security and permissions come up constantly because the customers are large enterprises and governments.',
        skills: [
          ['Building for scale and reliability', 24, 'Distributed systems, high-scale services, production readiness.'],
          ['Enterprise integrations', 22, 'Connecting to the customer’s existing systems, data and identity.'],
          ['Security, privacy and permissions', 19, 'Access control, audit trails, compliance like SOC 2, HIPAA and FedRAMP.'],
          ['A major cloud (AWS, Azure or GCP)', 14, 'AWS is named by 14 companies, Azure by 11, GCP by 10. Usually “any of”.'],
          ['Data pipelines and data modeling', 12, 'ETL, data integration, schemas.'],
          ['Kubernetes', 12, ''],
          ['Observability and monitoring', 11, 'Logs, metrics, tracing once the thing is live.'],
          ['Docker and containers', 10, ''],
          ['Networking basics', 8, 'DNS, VPCs, TCP/IP.'],
          ['Terraform or infrastructure as code', 6, ''],
          ['Security clearance', 6, 'Government roles only: Palantir, Anduril, Scale AI, OpenAI, Databricks, Cohere.'],
          ['Spark and Databricks', 3, 'Almost entirely Databricks’ own postings.']
        ]
      }
    ],
    facts: [
      ['Years of experience', 'Of the 59 postings that give a number, the most common minimum is 5 years and the median is 5. The range runs from 1 to 12. Staff roles and AI-lab roles ask for 7 to 8+.'],
      ['Entry points', 'Palantir hires new grads as FDEs, Databricks has an Associate FDE role, and Coinbase has an FDE internship. Everywhere else expects real production experience.'],
      ['Travel', 'Mentioned by 16 of 30 companies. 25 percent and 50 percent are the common numbers. Defense and Palantir roles go up to 75 to 80 percent.'],
      ['Degree', '14 of 30 companies mention a degree, almost always with “or equivalent practical experience”.'],
      ['Second languages', '14 of 30 companies have regional postings that need a second language, such as German, Japanese, Korean or Arabic.'],
      ['Titles to search', 'Forward Deployed Engineer, Forward Deployed Software Engineer (FDSE), Deployed Engineer, Forward Deployed Architect, AI Engineer (FDE), Forward Deployed AI Engineer.']
    ],
    interview: {
      note: 'Job postings rarely describe the interview, so this comes from prep guides and candidate write-ups rather than from the companies themselves. Treat the details as typical, not guaranteed. Loops usually run five to seven steps over three to six weeks.',
      rounds: [
        ['Recruiter and hiring manager screens', 'Why FDE, why this company, and a walk through something you built end to end.', 'Have a two-minute story for one project: the problem, what you built, who used it, what changed.'],
        ['Coding', 'Usually practical rather than puzzle-style: build or fix something that works, often in Python.', 'Build small working tools against real APIs under a time limit. Talk while you code.'],
        ['Decomposition', 'A vague business goal (“help this hospital cut wait times”) that you turn into data, logic and a system, out loud, in about an hour. Famous from Palantir; Databricks runs one too.', 'Clarify the goal and users first, break it into parts, pick the highest-impact part, state trade-offs, then design.'],
        ['Customer simulation', 'You run a mock call with a fictional customer. Cognition gives you time to prepare, then you lead the call.', 'Practice discovery questions, handling pushback and explaining technical choices to a non-engineer.'],
        ['System design', 'Design an AI system for a customer’s constraints: their data, security rules, latency and cost.', 'Design an agent with retrieval, evals, permissions and monitoring, and explain why each piece is there.'],
        ['Behavioral and past projects', 'Ownership, ambiguity, conflict with a customer, times you shipped under pressure.', 'Prepare five stories that map to the “How you work” list above.']
      ],
      refs: [
        ['Exponent · Forward deployed engineer interview guide', 'https://www.tryexponent.com/blog/forward-deployed-engineer-interview-the-definitive-2026-guide-fde'],
        ['Exponent · How to answer decomposition questions', 'https://www.tryexponent.com/blog/how-to-answer-decomposition-interview-questions-the-definitive-guide-2026'],
        ['Exponent · Cognition FDE interview', 'https://www.tryexponent.com/guides/cognition-forward-deployed-engineer-interview'],
        ['Exponent · Databricks FDE interview', 'https://www.tryexponent.com/guides/databricks-forward-deployed-engineer-interview']
      ]
    },
    plan: [
      ['Ship one agent end to end in Python', 'Pick a real workflow (yours or a friend’s business), and build an agent that calls tools to do it. This one project covers LLMs, agents and Python, which most companies ask for.'],
      ['Write evals for it before you improve it', 'A small test set of real inputs with expected outputs, scored automatically. 18 of 30 companies ask for evals, and it is the clearest sign you have shipped LLMs for real.'],
      ['Add retrieval and an MCP server', 'Give the agent the customer’s documents through retrieval, and expose one of its tools as an MCP server. Anthropic asks for MCP servers by name.'],
      ['Put a TypeScript front end on it and deploy it', 'A simple web app, deployed in Docker on AWS, with logins, permissions and basic monitoring. That covers full-stack, cloud, security and observability in one pass.'],
      ['Practice decomposition and customer calls out loud', 'Take a vague prompt, give yourself 45 minutes, and talk it through on a recording. Then do a mock discovery call with a friend playing a skeptical customer.'],
      ['Write it up as a customer case study', 'Problem, discovery, what you built, how you measured it, what you would turn into a product. That is the FDE job in one page, and it gives you your interview stories.']
    ],
    sources: [
      ['Palantir', 22, [['Forward Deployed Software Engineer', 'https://jobs.lever.co/palantir/5168e8fd-fec1-4fea-b7a1-81bdaea65850'], ['Forward Deployed AI Engineer', 'https://jobs.lever.co/palantir/636fc05c-d348-4a06-be51-597cb9e07488']]],
      ['OpenAI', 13, [['Forward Deployed Software Engineer, SF', 'https://jobs.ashbyhq.com/openai/00207abc-49b7-465c-a219-f7c1140f8047'], ['Forward Deployed Engineer, Dublin', 'https://jobs.ashbyhq.com/openai/b40efa93-da3c-4593-bc98-03d203cd0488']]],
      ['Databricks', 11, [['AI Engineer, FDE', 'https://databricks.com/company/careers/open-positions/job?gh_jid=8574655002'], ['Associate Forward Deployed Engineer', 'https://databricks.com/company/careers/open-positions/job?gh_jid=8907988002']]],
      ['Anduril', 4, [['Forward Deployed Engineer, Air Defense', 'https://boards.greenhouse.io/andurilindustries/jobs/5057206007?gh_jid=5057206007']]],
      ['Cloudflare', 4, [['Senior Forward Deployed Engineer', 'https://boards.greenhouse.io/cloudflare/jobs/8173707?gh_jid=8173707']]],
      ['Cohere', 4, [['Forward Deployed Engineer, Agentic Platform', 'https://jobs.ashbyhq.com/cohere/2d256112-b336-4539-8133-a0bf7f6698f0']]],
      ['Notion', 4, [['Forward Deployed Engineer, GTM', 'https://jobs.ashbyhq.com/notion/10437426-14c8-4c45-8075-67959ce80393']]],
      ['Scale AI', 4, [['Forward Deployed Software Engineer, Public Sector', 'https://job-boards.greenhouse.io/scaleai/jobs/4481921005']]],
      ['Snorkel AI', 4, [['Senior/Staff FDE, Computer Use Agents', 'https://job-boards.greenhouse.io/snorkelai/jobs/6167049004']]],
      ['Anthropic', 3, [['Forward Deployed Engineer', 'https://job-boards.greenhouse.io/anthropic/jobs/5391016008'], ['Staff Forward Deployed Engineer', 'https://job-boards.greenhouse.io/anthropic/jobs/5449229008']]],
      ['Cognition', 3, [['Forward Deployed Engineer, US', 'https://jobs.ashbyhq.com/cognition/d72d584c-bb11-4b6a-b043-d81425ea884a']]],
      ['Lovable', 3, [['Staff Forward Deployed Engineer', 'https://jobs.ashbyhq.com/lovable/f16a20b6-d3a2-4507-944c-86becd975766']]],
      ['MongoDB', 3, [['Forward Deployed AI Engineer', 'https://www.mongodb.com/careers/job/?gh_jid=7590735']]],
      ['Baseten', 2, [['Forward Deployed Engineer', 'https://jobs.ashbyhq.com/baseten/84c1801c-1a65-49fb-aaaa-beeafd530e7e']]],
      ['Coinbase', 2, [['Forward Deployed Engineer Intern', 'https://www.coinbase.com/careers/positions/8175510?gh_jid=8175510']]],
      ['Deepgram', 2, [['Forward Deployed Engineer, Strategic Accounts', 'https://jobs.ashbyhq.com/Deepgram/4bfadd29-fa58-4e06-bbf0-7b5dbc41a621']]],
      ['Modal', 2, [['Forward Deployed Engineer, ML', 'https://jobs.ashbyhq.com/modal/9fadb51f-ce11-41b1-84d5-470e66cc8ee9']]],
      ['Ramp', 2, [['Software Engineer, Forward Deployed, AI Solutions', 'https://jobs.ashbyhq.com/ramp/b614563f-3ce6-4dca-b5ba-0e5a6c8bda27']]],
      ['Zip', 2, [['AI Forward Deployed Engineer', 'https://jobs.ashbyhq.com/zip/d212845e-9668-4a01-a30d-0d24c5a4f2b2']]],
      ['CoreWeave', 1, [['Senior Forward Deployed Engineer, AI Agents', 'https://coreweave.com/careers/job?4703200006&board=coreweave&gh_jid=4703200006']]],
      ['ElevenLabs', 1, [['Forward Deployed Engineer', 'https://jobs.ashbyhq.com/ElevenLabs/6c4c57c1-ec72-42ba-af3a-eb7aebbde2e6']]],
      ['Figma', 1, [['Forward Deployed Engineer', 'https://boards.greenhouse.io/figma/jobs/6158162004?gh_jid=6158162004']]],
      ['Fivetran', 1, [['Senior Staff Forward Deployed Engineer', 'https://www.fivetran.com/careers/job?gh_jid=8222366003']]],
      ['Glean', 1, [['Founding Forward Deployed Engineer', 'https://job-boards.greenhouse.io/gleanwork/jobs/4651990005']]],
      ['Gusto', 1, [['Forward Deployed Solutions Engineer', 'https://job-boards.greenhouse.io/gusto/jobs/8248374']]],
      ['Replit', 1, [['Forward Deployed Engineer', 'https://jobs.ashbyhq.com/replit/9a56d0ac-db44-4dc1-b960-2364557bf4c8']]],
      ['Stripe', 1, [['Forward Deployed Engineer, Privy', 'https://stripe.com/jobs/search?gh_jid=7230452']]],
      ['Tavus', 1, [['Forward Deployed Engineer', 'https://jobs.ashbyhq.com/tavus/8964aca2-7693-4566-8d31-823ab8950980']]],
      ['Tennr', 1, [['Forward Deployed Engineer (Post-Sales)', 'https://jobs.ashbyhq.com/tennr/5547643e-8d63-408d-a32d-d78491b27557']]],
      ['Vercel', 1, [['Forward-Deployed Engineer', 'https://job-boards.greenhouse.io/vercel/jobs/5778418004']]]
    ]
  }
];

window.GUIDES.push({
  id: 'interview', title: 'Interview topics', category: 'Learn',
  description: 'What the jobs I want are asking for, tallied from real postings: languages, tools, and experience, with a checklist of what I still need to learn.'
});

let interviewTrack = null, interviewHideKnown = false;

function interviewPage(guide) {
  const tracks = window.INTERVIEW_TRACKS;
  const stored = read('interview.track', tracks[0].id);
  const track = tracks.find(t => t.id === (interviewTrack || stored)) || tracks[0];
  interviewTrack = track.id;
  const known = new Set(read('interview.known', []));
  const key = name => track.id + ':' + name;
  const allSkills = track.groups.flatMap(group => group.skills);
  const knownCount = allSkills.filter(([name]) => known.has(key(name))).length;
  const total = track.basis.total, unit = track.basis.unit;

  const skillRow = ([name, count, note]) => {
    const id = key(name), isKnown = known.has(id);
    return '<li class="skill' + (isKnown ? ' known' : '') + '"' + (isKnown && interviewHideKnown ? ' hidden' : '') + '>' +
      '<label><input type="checkbox" data-skill="' + esc(id) + '"' + (isKnown ? ' checked' : '') + '> <span>' + esc(name) + '</span></label>' +
      '<span class="skill-bar" aria-hidden="true"><span style="width:' + Math.round(100 * count / total) + '%"></span></span>' +
      '<span class="skill-count">' + count + ' of ' + total + '</span>' +
      (note ? '<small>' + esc(note) + '</small>' : '') + '</li>';
  };
  const chapters = [
    ['What the job is', '<p>' + esc(track.summary) + '</p><p class="method">' + esc(track.method) + '</p>'],
    ...track.groups.map(group => [group.title, '<p>' + esc(group.intro) + '</p><ul class="skill-list">' + group.skills.map(skillRow).join('') + '</ul>']),
    ['Experience they expect', '<div class="comparison"><table><tbody>' + track.facts.map(([label, text]) =>
      '<tr><th scope="row">' + esc(label) + '</th><td>' + esc(text) + '</td></tr>').join('') + '</tbody></table></div>'],
    ['How they interview', '<p>' + esc(track.interview.note) + '</p><div class="comparison"><table><thead><tr><th scope="col">Round</th><th scope="col">What happens</th><th scope="col">How to practice</th></tr></thead><tbody>' +
      track.interview.rounds.map(([round, what, practice]) => '<tr><th scope="row">' + esc(round) + '</th><td>' + esc(what) + '</td><td>' + esc(practice) + '</td></tr>').join('') +
      '</tbody></table></div><div class="chapter-sources"><strong>Sources</strong>' + track.interview.refs.map(([title, url]) =>
      '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(title) + '</a>').join('') + '</div>'],
    ['What to learn first', '<ol class="study-plan">' + track.plan.map(([title, text]) => '<li><strong>' + esc(title) + '</strong> ' + esc(text) + '</li>').join('') + '</ol>'],
    ['Postings I read', '<p>' + track.basis.postings + ' distinct postings from ' + total + ' ' + unit + ', with one or two examples linked for each. Postings close, so older links may stop working.</p><ul class="posting-list">' +
      track.sources.map(([company, count, links]) => '<li><strong>' + esc(company) + '</strong> <span>' + count + (count === 1 ? ' posting' : ' postings') + '</span> ' +
        links.map(([title, url]) => '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(title) + '</a>').join('') + '</li>').join('') + '</ul>']
  ];

  main.innerHTML = '<article class="report interview"><a class="back" href="#">Collection / ' + esc(guide.title) + '</a>' +
    '<div class="report-heading"><div>' + chip(guide) + '<h1>' + esc(guide.title) + '</h1>' +
    '<p>What employers are asking for right now, counted from their own job postings. Pick a role, check off what you already know, and what’s left is your study list.</p>' +
    '<div class="track-picker" aria-label="Role">' + tracks.map(t => '<button type="button" data-track="' + esc(t.id) + '" aria-pressed="' + (t.id === track.id) + '">' + esc(t.name) + '</button>').join('') + '<a class="mock-link" href="#guide/fde-interview">Forward deployed engineer interview →</a></div>' +
    '<small>Postings read ' + esc(track.reviewed) + ' · ' + track.basis.postings + ' postings · ' + total + ' ' + unit + '</small> ' +
    '<button class="saveguide" data-save="' + esc(guide.id) + '">' + icon('save') + ' ' + (saved.has(guide.id) ? 'Saved' : 'Save guide') + '</button></div></div>' +
    '<div class="report-layout"><aside aria-label="Contents"><h2>In this guide</h2>' +
    chapters.map(([title], index) => '<button type="button" data-chapter="' + index + '">' + esc(title) + '</button>').join('') +
    '<div class="known-meter"><strong>' + knownCount + ' of ' + allSkills.length + '</strong> skills checked off' +
    '<span class="skill-bar"><span style="width:' + Math.round(100 * knownCount / allSkills.length) + '%"></span></span>' +
    '<button type="button" class="hide-known" aria-pressed="' + interviewHideKnown + '">' + (interviewHideKnown ? 'Show everything' : 'Hide what I know') + '</button></div>' +
    '</aside><div>' + chapters.map(([title, body], index) => '<section class="chapter"><h2 id="section-' + index + '" tabindex="-1">' + esc(title) + '</h2>' + body + '</section>').join('') +
    '</div></div></article>';

  const page = main.querySelector('.interview');
  page.addEventListener('change', event => {
    const id = event.target.dataset.skill;
    if (!id) return;
    event.target.checked ? known.add(id) : known.delete(id);
    persist('interview.known', [...known]);
    const scroll = window.scrollY;
    interviewPage(guide);
    window.scrollTo(0, scroll);
    main.querySelector('[data-skill="' + CSS.escape(id) + '"]')?.focus();
  });
  page.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.track) {
      interviewTrack = button.dataset.track;
      persist('interview.track', interviewTrack);
      interviewPage(guide);
    } else if (button.classList.contains('hide-known')) {
      interviewHideKnown = !interviewHideKnown;
      interviewPage(guide);
      main.querySelector('.hide-known')?.focus();
    }
  });
}
