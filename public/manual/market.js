// "What the job market wants": a market study of open knowledge-work roles, tailored to my background.
// Numbers come from 13,456 postings pulled from 154 company job boards on December 5, 2026.
window.GUIDES.push({
  id: 'market', title: 'What the job market wants', category: 'Learn',
  description: '13,456 open roles at 154 companies, read for skills, tools and experience, plus my six-month plan to get competitive again.',
  research: {
    title: 'What companies hire for now, and how I get competitive in six months',
    reviewed: 'December 5, 2026',
    practiceLabel: 'This month',
    lead: 'Agents now do much of the work that used to train junior people, and companies have responded by hiring fewer beginners and asking everyone else to use AI. I read 13,456 open jobs across engineering, product, design, data, sales, marketing, operations, finance, people and legal to see what employers want right now, then lined it up against my resume to plan the next six months.',
    sections: [
      {
        title: 'The short version',
        paragraphs: [
          'Entry-level hiring is shrinking, but experienced hiring isn’t. Only 12 percent of the postings I read are entry-level or internships, and the typical posting asks for at least five years. Stanford’s payroll research finds the same thing nationally: young workers in AI-exposed jobs are about 19 percent below trend, while experienced workers in the same jobs show no gap. With almost three years at Microsoft and a YC startup contract, I’m not competing for new-grad jobs. I’m competing for mid-level jobs, where the question is whether I can show recent, shipped AI work.',
          'Using AI is now a baseline expectation in every function. About half of postings in every department, from legal to sales to engineering, say you should use AI tools in the job. About one in four ask you to build with AI: agents, retrieval, evals. That second group is where the premium is. PwC puts the wage premium for AI skills at 62 percent this year.',
          'The growth is where engineering meets customers or the business. Job titles with AI or ML in them are 9 percent of all postings, at 118 of the 154 companies. Solutions engineers, applied AI engineers, forward deployed engineers and agent engineers are the fastest-moving titles. Indeed reports that senior roles drove 71 percent of the rebound in US software postings, and roles with AI in the title drove 37 percent.',
          'The human skills haven’t changed, and they show up more than any tool. Working with stakeholders and executives, clear communication, owning outcomes and handling ambiguity appear in half to nearly 90 percent of postings, depending on the function.',
          'My best path: aim for AI engineer, applied AI or forward deployed engineer roles, and build one flagship project that turns my Microsoft incident-diagnosis work into an AI agent. That single project covers most of what the market is asking for.'
        ]
      },
      {
        title: 'Where the openings are',
        intro: 'Here is how the 13,456 knowledge-work postings split by function. I left out hardware, manufacturing and other physical jobs (about 5,900 postings, mostly SpaceX and Anduril). Engineering and sales together are over 40 percent of everything.',
        bars: {
          caption: 'Share of 13,456 postings, by function',
          max: 25,
          rows: [
            ['Software engineering', 21.8, '2,938 postings'],
            ['Sales', 21.6, '2,906 postings. Account executives, sales development, partnerships.'],
            ['Product and program management', 7.1, '959 postings'],
            ['Forward deployed and solutions engineering', 6.6, '894 postings. Engineers who work with customers.'],
            ['Security', 5.8, '778 postings'],
            ['Marketing and communications', 5.4, '732 postings'],
            ['Data (analysts, scientists, data engineers)', 5.3, '709 postings'],
            ['AI and ML engineering and research', 5.1, '690 postings'],
            ['Operations and strategy', 5.0, '676 postings'],
            ['Finance and accounting', 3.8, '515 postings'],
            ['Design and user research', 3.4, '458 postings'],
            ['People and recruiting', 3.3, '449 postings'],
            ['Customer success and support', 3.1, '422 postings'],
            ['Legal and policy', 2.2, '294 postings']
          ]
        }
      },
      {
        title: 'The entry-level squeeze',
        intro: 'This is the share of each function’s postings that are entry-level or internships. Product management, forward deployed work and marketing barely hire beginners. People, operations and support hire the most, which are also the roles where agents are taking over routine work fastest.',
        bars: {
          caption: 'Entry-level and intern share of postings, by function',
          max: 25,
          rows: [
            ['People and recruiting', 23.6],
            ['Operations and strategy', 19.1],
            ['Customer success and support', 14.7],
            ['Legal and policy', 14.6],
            ['Software engineering', 13.6, 'Median minimum ask is 5 years. 14 percent of postings ask for 2 years or less.'],
            ['Sales', 13.2],
            ['Data', 12.6],
            ['Finance and accounting', 10.9],
            ['AI and ML engineering and research', 10.7],
            ['Security', 10.0],
            ['Design and user research', 9.6],
            ['Marketing and communications', 6.3],
            ['Forward deployed and solutions engineering', 4.0],
            ['Product and program management', 2.5, 'Only 6 percent of PM postings accept 2 years or less.']
          ]
        },
        paragraphs: [
          'The national data agrees. Stanford’s Digital Economy Lab, using ADP payroll records, finds employment for 22 to 25 year olds in the most AI-exposed jobs is about 19 percent below where it would have been, and it happened through fewer hires rather than layoffs. Their November 2026 update shows that group down 4.2 percent year over year, against 1.3 percent in the least exposed jobs. The New York Fed has recent-graduate unemployment at about 5.6 percent, and 7 percent for computer science majors.',
          'What this means for me: companies have stopped paying to train people and started paying for proof. The median posting wants five years, and I have about three. The way around that is the same everywhere: recent work you can point to, in production, with numbers. AI-native companies are also openly more flexible on years. Ramp’s posting says it looks for slope over intercept, and Cognition asks for a track record of exceptional performance in whatever you’ve pursued rather than a set number of years.'
        ],
        refs: [
          ['Stanford Digital Economy Lab · Canaries in the Coal Mine, August 2026 update', 'https://digitaleconomy.stanford.edu/news/canariesaug26/'],
          ['New York Fed · The labor market for recent college graduates', 'https://www.newyorkfed.org/research/college-labor-market']
        ]
      },
      {
        title: 'AI is part of every job description now',
        intro: 'For each function, the first number is how often postings ask you to use AI tools in the work (phrases like “comfortable using AI”, “AI-native”, “leverage AI”, “experience with Claude or Copilot”). The second is how often they ask you to build with AI: agents, LLM apps, retrieval, evals, fine-tuning.',
        bars: {
          caption: 'Postings that ask you to use AI tools',
          max: 70,
          rows: [
            ['AI and ML engineering and research', 66],
            ['Forward deployed and solutions engineering', 65],
            ['Design and user research', 58],
            ['Marketing and communications', 57],
            ['Customer success and support', 55],
            ['Product and program management', 54],
            ['Software engineering', 53],
            ['Security', 53],
            ['Data', 52],
            ['Legal and policy', 51],
            ['Sales', 50],
            ['Finance and accounting', 50],
            ['People and recruiting', 47],
            ['Operations and strategy', 42]
          ]
        },
        columns: ['Function', 'Asks you to build with AI', 'At companies that aren’t AI companies'],
        rows: [
          ['AI and ML engineering and research', '52%', '49%'],
          ['Forward deployed and solutions', '39%', '28%'],
          ['Software engineering', '32%', '26%'],
          ['Security', '28%', '28%'],
          ['Product management', '27%', '20%'],
          ['Marketing and communications', '22%', '20%'],
          ['Sales', '18%', '12%'],
          ['Data', '17%', '14%'],
          ['Design and user research', '17%', '14%'],
          ['Customer success and support', '15%', '8%'],
          ['People and recruiting', '15%', '12%'],
          ['Operations and strategy', '12%', '10%'],
          ['Finance and accounting', '10%', '10%'],
          ['Legal and policy', '9%', '5%']
        ],
        paragraphs: [
          'Two things stand out. First, the ask to use AI is almost flat across functions, and nearly as high at ordinary software companies as at AI labs. It’s become like “proficient in Excel” was 15 years ago: assumed, and noticed when it’s missing. Second, building with AI is still concentrated in engineering and product. That’s the scarce skill, and it’s where someone with my background can stand out.',
          'Nationally the trend is steep. Indeed’s AI tracker hit a record 7.8 percent of all US postings in mid-November 2026, about double the share a year earlier. LinkedIn’s 2026 Skills on the Rise report lists AI literacy among the fastest-growing skills in non-technical functions like finance.'
        ],
        refs: [
          ['Indeed Hiring Lab · There is no AI jobpocalypse', 'https://hiringlab.indeed.com/2026/11/18/there-is-no-ai-jobpocalypse/'],
          ['LinkedIn · Skills on the Rise 2026', 'https://news.linkedin.com/2026/Skills-on-the-rise-2026'],
          ['PwC · 2026 Global AI Jobs Barometer', 'https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html']
        ]
      },
      {
        title: 'What each function asks for',
        intro: 'The tools and human skills that show up most in each function’s postings, with the share of postings that mention each. “AI agents” in sales and product postings is mostly about selling or managing agent products, not building them.',
        columns: ['Function', 'Tools and hard skills', 'Human skills'],
        rows: [
          ['Software engineering', 'Python 36%, AI agents 40%, distributed systems 39%, AWS 28%, Kubernetes 27%, Java 25%, TypeScript 24%, React 22%, LLMs 17%', 'Ownership 66%, communication 56%, mentoring 41%'],
          ['AI and ML engineering', 'LLMs 54%, Python 53%, AI agents 48%, statistics and experiments 47%, PyTorch 26%, fine-tuning 26%, evals 23%', 'Ownership 66%, communication 53%, ambiguity 32%'],
          ['Forward deployed and solutions', 'Python 44%, AI agents 39%, AWS 27%, LLMs 26%, Azure 25%, GCP 24%, JavaScript 22%, SQL 19%', 'Executives and stakeholders 83%, communication 70%, customer-facing 66%'],
          ['Data', 'SQL 52%, Python 48%, statistics and experiments 35%, Excel 22%, Snowflake 16%, Spark 15%, dbt 15%, Airflow 13%, Tableau 12%', 'Communication 68%, stakeholders 68%, data-driven decisions 47%'],
          ['Security', 'Python 43%, compliance such as SOC 2 and FedRAMP 38%, AWS 32%, Kubernetes 25%, LLMs 20%, Terraform 14%', 'Communication 68%, stakeholders 58%, writing 40%'],
          ['Product management', 'AI agents 38%, experimentation 21%, LLMs 13%, SQL 11%, evals 7%', 'Ownership 76%, stakeholders 76%, cross-functional 62%, ambiguity 49%'],
          ['Design and research', 'Figma 36%, prototyping 52%, experimentation 16%, AI coding tools 9%', 'Communication 66%, ambiguity 38%'],
          ['Sales', 'Salesforce 32%, AI agents 30%, Excel 11%, Outreach or Salesloft 10%, Gong 6%', 'Executives and stakeholders 88%, communication 64%, speed 55%'],
          ['Marketing and communications', 'Experimentation 25%, Salesforce 16%, SQL 12%, Marketo 8%, HubSpot 5%', 'Writing 50%, storytelling 36%, data-driven 39%'],
          ['Operations and strategy', 'Excel 17%, SQL 16%, Salesforce 10%', 'Communication 76%, stakeholders 75%, cross-functional 58%'],
          ['Finance and accounting', 'Excel 34%, NetSuite 22%, SQL 21%, financial modeling 18%, Workday 9%', 'Stakeholders 77%, communication 74%, speed 46%'],
          ['People and recruiting', 'Workday 13%, Excel 11%', 'Speed 62%, data-driven decisions 45%, startup experience 37%'],
          ['Customer success and support', 'Salesforce 18%, SQL 12%, Notion 9%', 'Communication 78%, writing 47%, customer-facing 45%'],
          ['Legal and policy', 'Compliance and regulation 65%', 'Communication 74%, writing 48%, cross-functional 57%']
        ],
        paragraphs: [
          'SQL is the one hard skill that crosses almost every function: engineering, data, finance, operations, marketing and support all ask for it. For non-engineers, SQL plus fluent use of AI tools is the most common technical combination in these postings.'
        ]
      },
      {
        title: 'The job titles that are growing',
        intro: 'Counts of postings whose title contains each phrase, out of 13,456. These are new or newly popular roles built around AI, and most of them blend engineering with customers or the business.',
        bars: {
          caption: 'Postings with each phrase in the title',
          max: 400,
          suffix: '',
          rows: [
            ['Solutions or sales engineer', 383, '36 companies'],
            ['Applied AI', 202, '31 companies'],
            ['Agent or agentic', 188, '52 companies, the widest spread of any new title'],
            ['Forward deployed', 144, '25 companies'],
            ['AI engineer', 114, '39 companies'],
            ['AI strategist, AI adoption or AI solutions', 58, '20 companies'],
            ['Developer relations', 56, '34 companies'],
            ['AI product manager', 51, '32 companies'],
            ['Evals, model behavior or AI quality', 47, '21 companies']
          ]
        },
        paragraphs: [
          'Altogether, 1,258 postings (9 percent) have AI, ML, LLM or agent in the title, spread across 118 of the 154 companies. Indeed sees the same shape nationally: US software development postings are up almost 15 percent since early 2025, even as overall postings fell, and AI-titled roles are a big share of that growth.'
        ],
        refs: [
          ['Indeed Hiring Lab · AI and job postings: from destruction to creation?', 'https://hiringlab.indeed.com/2026/07/08/ai-and-job-postings-from-destruction-to-creation/']
        ]
      },
      {
        title: 'The engineering stack employers want',
        intro: 'Across 4,685 engineering postings (software, AI and ML, forward deployed, data and security), this is how often each technology or skill shows up. ✓ marks the ones already on my resume.',
        bars: {
          caption: 'Share of engineering postings that mention each',
          max: 45,
          rows: [
            ['Python ✓', 42],
            ['AI agents', 39, 'I built an LLM pipeline at TrainLoop, but not an agent in production yet.'],
            ['Monitoring and observability ✓', 38, 'My Azure PostgreSQL health-signal and telemetry work is exactly this.'],
            ['AWS ✓', 24],
            ['Distributed systems ✓', 23, '100,000+ server fleet at Microsoft. Say it in these words on the resume.'],
            ['LLMs ✓', 23, 'TrainLoop two-pass extraction pipeline.'],
            ['Go', 23, 'The most-asked language I don’t have.'],
            ['Incident response and on-call ✓', 22, 'The incident diagnosis and remediation platform.'],
            ['Kubernetes', 20],
            ['SQL ✓', 18],
            ['Java ✓', 16],
            ['GCP', 16],
            ['TypeScript ✓', 14],
            ['Azure ✓', 13],
            ['React ✓', 11],
            ['AI coding tools ✓', 10, 'Cursor, Copilot, Claude Code. Worth listing by name now.'],
            ['Evals', 9],
            ['Terraform', 8],
            ['Postgres ✓', 7, 'A niche, but a deep one for me.'],
            ['RAG and vector search', 6],
            ['Docker ✓', 6],
            ['MCP', 4]
          ]
        },
        paragraphs: [
          'The gaps that matter most: AI agents in production, evals, Go, Kubernetes and Terraform. Everything else on the list I already have. What to skip: agent frameworks like LangChain appear in under 1 percent of postings, and PyTorch and fine-tuning matter only for ML research roles. Learning the underlying patterns (tool use, retrieval, evals) beats learning any one framework.'
        ]
      },
      {
        title: 'Where I fit',
        intro: 'My resume, read the way these postings read it: almost three years on Azure Database for PostgreSQL at Microsoft (incident diagnosis automation, fleet-scale telemetry, launch-critical scale testing, an ML feature rollout, customer-facing portal features), a contract as the fourth engineer at a YC startup building an LLM memory pipeline, and two years teaching data structures, one as head TA.',
        columns: ['Role', 'Fit', 'What I have', 'What’s missing'],
        rows: [
          ['AI engineer or applied AI engineer', 'Strong', 'Python, TypeScript, FastAPI, Postgres, an LLM pipeline in production at TrainLoop', 'An agent with evals in production, and a recent shipped project'],
          ['Forward deployed engineer', 'Strong', 'Production reliability, customer-facing Azure Portal features, explaining hard things (head TA), startup speed', 'Direct customer work. Most postings want 5+ years, but startups and Palantir are flexible.'],
          ['Solutions engineer at a database or AI infrastructure company', 'Strong', 'Deep Postgres, observability, debugging other people’s systems', 'Sales-cycle experience, demos'],
          ['AI reliability or ops-agent startups', 'Very strong', 'I already built an automated incident root-cause system before LLMs. Several startups are now building exactly that with agents.', 'The LLM version of it'],
          ['Developer relations for AI tools', 'Good', 'Teaching record, writing, a creative side with music, a public site', 'An audience: posts, talks, open source'],
          ['AI product manager', 'Stretch', 'Engineering credibility, product sense from shipping features', 'Formal PM experience. PM postings rarely hire without it.']
        ],
        paragraphs: [
          'The gap since October 2025 is the main thing a recruiter will ask about. The answer should be a list of things I built and shipped in that time, with links. This site is already a start: the News page, Visuals, Stems and the Archive of agent-written documents all show I work with agents daily. The plan below turns that into something hiring managers can evaluate in five minutes.'
        ]
      },
      {
        title: 'Month 1: Rebuild fluency (December)',
        paragraphs: [
          'Use an AI coding agent every day on real code, not tutorials. Learn the primitives that every agent is made of: tool calling, structured outputs, streaming, context management, and the cost and latency tradeoffs between models. Ship one small agent end to end in a weekend, something that takes an action rather than just answering.',
          'Pick the flagship project and write a one-page spec for it. Start a public build log on the site, one short post a week. That log becomes the answer to “what have you been doing?”'
        ],
        practice: [
          'Build and deploy one agent this month that uses at least two tools and finishes a real task for you, such as triaging your email or organizing your music files.',
          'Can someone else use it from a link? Did you write down what broke and how you fixed it?'
        ]
      },
      {
        title: 'Month 2: Build the flagship (January)',
        paragraphs: [
          'Build an AI on-call agent for Postgres: the LLM version of the incident diagnosis platform I built at Microsoft. Expose diagnostic queries (connections, locks, replication lag, disk, slow queries) as an MCP server, and have an agent use them to find the root cause of an incident and propose a fix.',
          'Build an eval set before polishing it: 50 or more broken databases you can reproduce in Docker, each with a known root cause, scored automatically. Report accuracy and time to diagnosis, the same numbers I reported at Microsoft. This one project covers agents, MCP, evals, Postgres, observability and incident response, which together appear in a large share of engineering postings.'
        ],
        practice: [
          'Get the agent to diagnose 10 reproducible incidents and record its accuracy.',
          'Does every claim in the README have a number behind it? Could a stranger reproduce your eval?'
        ]
      },
      {
        title: 'Month 3: Make it production-grade (February)',
        paragraphs: [
          'Deploy it the way a company would. Containerize it, run it on Kubernetes (a small cluster is fine), and define the infrastructure in Terraform. Add tracing for every model call and tool call, plus cost and latency dashboards. Add permissions so the agent can read freely but needs approval before changing anything. That’s the security and audit story enterprise buyers ask about.',
          'Open-source it, write it up properly, and post it where engineers will see it (Hacker News, X, the Postgres community). Spend a few evenings on Go by rewriting one small piece, such as the MCP server, so it’s honest on the resume.'
        ],
        practice: [
          'Get one person outside your circle to run it against a real database.',
          'Can you show a trace of one full diagnosis, including every tool call, the cost and the time?'
        ]
      },
      {
        title: 'Month 4: Get customer reps (March)',
        paragraphs: [
          'Do two or three short forward-deployed-style engagements. Build an agent for a real team: a seed-stage startup, a small business, a label or studio from the music world. Run discovery, scope it, ship it, measure it. Free or cheap is fine. The point is real users and a reference.',
          'Write each one up as a one-page case study: the problem, what you learned in discovery, what you built, the before and after numbers, and what you would turn into a product. This is what forward deployed and solutions interviews are testing for, and it fills the “customer-facing” gap.'
        ],
        practice: [
          'Book three discovery calls this month with people who have a workflow an agent could take over.',
          'For each, can you state the problem in one sentence the customer agrees with?'
        ]
      },
      {
        title: 'Month 5: Position and prepare (April)',
        paragraphs: [
          'Rewrite the resume for 2027 (next section), and build a list of 40 target companies in three buckets: AI-native companies hiring AI and forward deployed engineers, AI infrastructure and database companies, and AI reliability and ops startups. Find a warm path into each, through former Microsoft and TrainLoop colleagues, YC networks, and people who used the flagship.',
          'Practice the interview formats these roles use: designing LLM systems (retrieval, evals, permissions, cost), decomposition (turning a vague business problem into a system, out loud), practical Python coding, and five behavioral stories. The Interview topics card has the round-by-round detail for forward deployed roles.'
        ],
        practice: [
          'Do one recorded mock design interview a week: design an agent for a customer’s constraints in 45 minutes.',
          'Did you clarify the goal before designing? Did you name your evals and failure modes?'
        ]
      },
      {
        title: 'Month 6: Apply in waves (May and June)',
        paragraphs: [
          'Apply in waves of 10 so you can learn from each one: start with companies you care less about to warm up, then move to the ones you want most. Lead every application with the flagship and a case study, not just the resume. Keep shipping one thing a week during the search. Activity on the build log is the best answer to the gap question.',
          'When offers come, AI skills carry a real premium. PwC estimates 62 percent on average, so negotiate with the market data in hand.'
        ],
        practice: [
          'Send the first wave of 10 applications, each with a two-line note on why this company and a link to relevant work.',
          'Track replies per wave. If under 10 percent, change the resume or the targeting before sending the next wave.'
        ]
      },
      {
        title: 'My resume for 2027',
        paragraphs: [
          'Lead with the AI work. Put TrainLoop’s LLM pipeline and the flagship project at the top, then reframe the Microsoft incident platform as what it was: codifying expert debugging into an automated system that found the root cause of production incidents in under two minutes. That’s the same pattern as an AI agent, and hiring managers will see the link if I name it.',
          'Add an “Independent work, October 2025 to present” section with the flagship, the case studies and this site, each with a number. Update the skills line to match posting language once each item is real: LLM APIs, AI agents, evals, MCP, Kubernetes, Terraform, Go, and AI coding tools like Claude Code and Cursor by name.',
          'Keep it one page, and lead every bullet with what changed, not what I did: users, minutes saved, incidents caught, accuracy. Most postings I read asked for impact more than for any single technology.'
        ]
      },
      {
        title: 'How I measured this',
        paragraphs: [
          'On December 5, 2026, I downloaded every open posting from the public job boards (Greenhouse, Ashby and Lever) of about 300 companies: AI labs, AI startups, developer tools, fintech, security, consumer apps, data infrastructure and defense. 157 companies had boards that returned postings, 24,685 in total. I merged the same job posted in several cities (21,545 left), removed hardware, manufacturing and other physical roles (about 5,900), and sorted the remaining 13,456 by function and seniority from their titles. 154 companies remained.',
          'For skill shares, I capped each company at 40 postings per function, so one huge employer can’t skew the results. Skills were counted by matching phrases in the posting text after cutting benefits and legal boilerplate. Treat the numbers as close estimates: phrase matching misses some synonyms and occasionally catches the company describing itself rather than the role.',
          'The big caveat: this is the tech and AI company market. Banks, consulting firms, hospitals and the largest tech companies (Google, Microsoft, Amazon, Meta, Apple) use other hiring systems and aren’t in the sample. That’s fine for my purposes, since it’s the market I’m aiming at, but it overstates how AI-heavy knowledge work is overall. Nationally, Indeed puts AI mentions at 7.8 percent of all postings.'
        ],
        refs: [
          ['Stanford Digital Economy Lab', 'https://digitaleconomy.stanford.edu/news/canariesaug26/'],
          ['Indeed Hiring Lab', 'https://hiringlab.indeed.com/2026/11/18/there-is-no-ai-jobpocalypse/'],
          ['PwC AI Jobs Barometer', 'https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html'],
          ['LinkedIn Skills on the Rise', 'https://news.linkedin.com/2026/Skills-on-the-rise-2026'],
          ['New York Fed', 'https://www.newyorkfed.org/research/college-labor-market']
        ]
      }
    ]
  }
});
