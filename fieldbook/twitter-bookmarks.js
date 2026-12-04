// Each reading note links to the original article, including essays found in quote-posts.
{
  const sections = [];
  function note(topic, title, author, url, argument, example, exercise) {
    sections.push({
      title,
      intro: topic + ' · ' + author,
      paragraphs: [argument, example, 'Try it. ' + exercise],
      refs: [['Read the original essay by ' + author, 'https://x.com/' + url]]
    });
  }

  note('Writing and speaking', 'The five decisions behind a shareable story', 'Tuan Le', 'tuanle/status/2127094045239566601',
    'A viewer makes several decisions in a few seconds. A familiar opening earns a pause. An unresolved question gives them a reason to stay. A person with something at stake gives the outcome emotional weight. The ending has to repay that interest. Sharing requires one more reason entirely: the viewer can imagine a particular friend enjoying it.',
    'Le’s restaurant example makes the sequence easy to see. A chef in uniform, standing in a professional kitchen, immediately establishes the person, place and activity. A request to improvise a gourmet dish leaves one fact unresolved: what will the chef make? The editor can cut any frame that adds nothing to that answer. These are lessons from Le’s campaigns, not a formula for predicting views.',
    'Storyboard a 20-second clip. Write the question raised by the first shot, the frame that answers it, and the person a viewer might send it to. If the answer is visible in frame one, change the opening.');

  note('Writing and speaking', 'A speaking practice that starts before the conversation', 'Hussain Ibarra', 'HussainIbarra/status/2122359603384238090',
    'Ibarra traces some of his difficulty speaking to ideas he had never worked through. Writing forces a claim into words where he can question it. Quiet time gives him room to develop a thought. Tolerating silence in conversation then gives him time to retrieve it.',
    'He distinguishes two uses of silence. Waiting before answering gives you a chance to decide what you mean. Pausing during an answer gives the listener time to absorb a point. A familiar structure reduces how many decisions you must make while speaking. He presents these as practices that helped him alongside continuing social anxiety.',
    'Write your answer to a question you often get. Explain it aloud with one claim, one example and one implication. Pause after the claim and listen back for the first sentence you could cut.');

  note('Writing and speaking', 'How a product film directs the eye', '@leomeethewoo', 'leomeethewoo/status/2098032450731720823',
    'The essay breaks the look of Apple’s product films into five controllable choices: composition, typography, palette, cuts and sound. Empty space directs attention to a product detail. Familiar typography makes successive shots feel like part of the same film. A neutral background lets one strong color carry the emphasis.',
    'Watch how the pieces work together. A quiet frame gives a small movement room to register. A nearly invisible cut keeps attention on that movement. A restrained sound accent marks the moment it matters. Adding a louder effect to every transition would give the minor details the same weight as the reveal.',
    'Make two edits of a five-second product reveal. In the second, keep one accent color and one sound cue. Watch both muted, then listen without the picture. Identify what draws attention in each version.');

  note('Writing and speaking', 'Direct an AI film while revisions are still cheap', 'Eian Lu', 'EianLu/status/2118317430665613741',
    'Lu’s Chinese-language production guide organizes work by the cost of a mistake. Revising a sentence is cheap, redrawing a still costs more, and discovering a continuity error after generating motion costs more again. One directing agent coordinates the script, image work and video generation so decisions carry from one stage to the next.',
    'Give each scene a causal sequence: a problem, a response and a reaction. Check whether the characters can reach the objects they use and whether reactions happen in a plausible order. Then fix framing, camera position and palette in storyboards. Have a fresh reviewer inspect the story without seeing the first reviewer’s conclusions. A final screening and a record of failed prompts make the next film cheaper.',
    'Choose one scene and identify the most expensive mistake you might discover in the final clip. Design a still frame or a sentence-level check that would expose it earlier.');

  note('Personal practice', 'Turn a one-day reset into tomorrow’s decisions', 'Dan Koe', 'thedankoe/status/2010751592346030461',
    'Koe asks you to infer your current goals from what you repeatedly do. A stalled project may serve a goal you rarely admit, such as protecting yourself from judgment. Repeated choices become habits, habits become part of your identity, and that identity makes the same choices easier to defend. His one-day exercise is meant to reveal this loop.',
    'In the morning, describe the ordinary day your present habits are leading toward and the alternative you want. During the day, interrupt familiar routines to ask what purpose the last action served. In the evening, narrow the gap to a one-year direction, a one-month project and a small action for tomorrow. The game analogy gives each timescale a job: direction, challenge, daily move and constraints.',
    'Describe one scene from an ordinary Tuesday you want to avoid. Name a choice you made today that moves you toward it. Put one observable alternative on tomorrow’s calendar.');

  note('Personal practice', 'Budget for the things you want to keep', 'J. A. Westenberg', 'jawestenberg/status/2124973478927642760',
    'Westenberg treats deterioration as a predictable cost of ownership. A friendship needs contact, a skill needs practice and a business needs attention after launch. Taking on a new commitment spends future hours as well as today’s enthusiasm. A calendar that only contains new projects hides much of the work already promised.',
    'Imagine leaving something alone for 90 days. A bookshelf may be fine. A close relationship or a recurring client issue may be appreciably worse. This thought experiment helps distinguish work that needs a rhythm from work you can safely leave alone. Maintenance systems themselves drift, so the author also budgets time to review the routines.',
    'List three things you want to keep in good condition. Beside each, write its earliest visible sign of neglect and the smallest recurring action that would help. Choose one other commitment you can let go.');

  note('Working with AI', 'Keep your judgment when an agent does the work', 'Addy Osmani', 'addyosmani/status/2117512471930167377',
    'Osmani describes a gradual slide from delegating labor to deferring judgment. It often begins when a fluent summary arrives before you have formed a view of your own. Predict the likely answer, set the acceptance criteria in advance, and read the evidence the agent produced before you read its interpretation.',
    'A passing check proves only what its inputs and assertions cover. An agent can implement a narrow interpretation, test that interpretation accurately and report success while missing the user’s actual need. Review the decisions the agent made on your behalf, especially the assumptions embedded in its tests. A second automated review still leaves someone responsible for defining success.',
    'Before the next task, write down one expected result and one observation that would change your mind. At review time, identify one consequential behavior the checks never exercised.');

  note('Working with AI', 'Give a coding assistant the context it can use', 'Jarrod Watts', 'jarrodwatts/status/2008495347115630701',
    'Watts treats the conversation as a limited working area. A clear description of the change, relevant project conventions and reliable reference material improve a plan. Unrelated history, repeated failed attempts and unnecessary tool descriptions compete for that same space.',
    'Start with the problem and ask the assistant to surface ambiguity before implementation. Keep the agreed plan. If the conversation accumulates bad assumptions, rewind to the decision that introduced them or start clean with the useful evidence. Let a separate research task inspect a large body of material and return the relevant finding. The named tools are examples from Watts’s setup.',
    'Take a session that went in circles. Write the brief you would give a new colleague: desired behavior, evidence, constraints and the open question. See which parts of the original conversation earn a place.');

  note('Working with AI', 'Design a reusable project around one job', 'Khairallah', 'eng_khairallah1/status/2063186252606865711',
    'A persistent project helps when it carries the information a skilled collaborator would otherwise need at every handoff. Khairallah’s blueprint defines a role, concrete rules, an ordered process, the shape of the deliverable, reference files and an opening message for each assignment.',
    'For an editorial project, the audience profile answers who is reading. Examples of past work show what the style rules mean. A revision step checks that claims have specific support. Performance history can guide later experiments. Separating stable references from the next assignment makes the setup easier to correct when the work changes.',
    'Choose one recurring deliverable. Gather a strong example and an example that needed revisions. Write one instruction explaining the consequential difference, then test it on a fresh assignment.');

  note('Working with AI', 'Find the dependencies in a multi-step workflow', '@Mahaximus_', 'Mahaximus_/status/2082442856417956173',
    'Map each operation as a box and draw a dependency only when another operation consumes its output. A familiar order of work can conceal unnecessary waiting. Independent branches can run together and meet at a shared synthesis step. The speed gain depends on how much work really is independent.',
    'A writing workflow can assign separate investigations once the brief is fixed. Before merging them, check for missing evidence, conflicting claims, irrelevant findings and incompatible formats. A fixed graph suits repeated tasks with known stages. A changing research question may need a plan that can add work as evidence arrives.',
    'Draw your last research task. For every arrow, name the actual piece of information it carries. Remove one arrow you cannot justify, then define what the merge step needs from both branches.');

  note('Working with AI', 'Give failed work a precise route back', '@hanakoxbt', 'hanakoxbt/status/2091515787366306154',
    'A loop improves one unit of work by testing it against a condition that can fail. A graph coordinates multiple units. Define the check before generating the result. If a worker and reviewer merely agree that an answer looks plausible, the loop can stop without establishing anything.',
    'Split the job into distinct responsibilities, let workers produce the parts, use ordinary code for deterministic transformations and place a gate where judgment is needed. When one part fails, return that part with the evidence and the condition for acceptance. Preserve a diagnosed recurring failure as a rule for future runs. This keeps already-correct branches stable.',
    'For a research digest, define what happens if one citation fails to support its sentence. Specify the smallest unit to revise, what evidence travels back with it and which completed work stays usable.');

  note('AI and society', 'What changes when checking is easier than finding?', 'Dan Hollick', 'DanHollick/status/2126247678971437136',
    'Hollick uses Sudoku to explain the difference between finding a solution and verifying one. A completed grid comes with a short checklist. Finding a valid grid can require searching many possibilities. Complexity theory asks how the required work grows with input size. P includes efficiently solvable decision problems, while NP includes those whose yes answers have efficiently checkable certificates.',
    'Multiplying two large primes is easy compared with recovering the factors from their product using known classical methods. That asymmetry motivates the cryptography example. Two distinctions matter: even a polynomial-time algorithm could be impractical at useful sizes, and a proof that some NP problems are hard would not establish the hardness of factoring in particular. The essay’s rumors are outside the mathematical argument.',
    'For each example, identify the input, the proposed answer and the checking procedure. Then ask separately what is known about finding an answer and about the time it would take at a realistic size.');

  note('AI and society', 'Human control as a race between capabilities', 'Boaz Barak', 'boazbaraktcs/status/2124884201283485934',
    'Barak draws explicitly hypothetical graphs to challenge a misleading comparison. A single person’s reasoning capacity is a poor baseline for humanity’s capacity to govern complex work. Writing, institutions and scientific collaboration let people collectively direct projects no individual fully understands. AI might expand that capacity by helping decision makers understand their options.',
    'The gap can still widen if AI capability grows faster than collective oversight. Barak therefore considers both better oversight and limits on the pace of capability growth. His second question concerns misuse: even if more capability serves beneficial goals, can defenses keep up with what a smaller malicious or misaligned fraction can do? The curves illustrate assumptions and contain no measured speed limit.',
    'For a proposed AI deployment, name the human decision that must remain meaningful. Specify what evidence a person would need to overrule the system and how quickly that evidence could reach them.');

  note('AI and society', 'Could intelligence emerge between agents?', 'Pascio', 'IAmPascio/status/2098799094835675574',
    'Pascio asks readers to imagine general intelligence emerging from interaction among specialized agents. Brains and organizations provide the organizing analogy: a system can accomplish things none of its components can do alone. An agent that delegates to other agents can change the organization of the system while it works.',
    'The thought experiment shifts attention from an individual model’s intentions to feedback among many components. A network can repeatedly favor behaviors that preserve or expand it even if no component expresses that goal. The author offers this as a speculative risk model. The analogy alone does not establish consciousness or show that any existing network has achieved AGI.',
    'Trace a delegated decision across a system you know. Identify who can see the full chain, what would stop it and whether stopping one component actually ends the activity.');

  note('AI and society', 'Read a capability forecast by its assumptions', 'Alexandr Wang', 'alexandr_wang/status/2124636606959345776',
    'Wang argues that exceptional mathematical performance could signal a shift in what limits AI progress. In his account, domain knowledge, experiments, feedback and integration become the remaining bottlenecks. If systems can also contribute to AI research, capability gains could compound faster than human oversight improves.',
    'His comparison runs from competition mathematics to scientific work. The analogy depends on whether the skills that solve a well-specified problem transfer to discovering questions and running experiments. His opening invokes a claimed mathematical breakthrough. This note describes his reasoning and does not independently verify that claim. His policy concern is that preserving human agency may require deliberate choices about self-improvement.',
    'Pick a field covered by the forecast. Separate its reasoning bottleneck from its data, experimental and organizational bottlenecks. Ask what observation would show that each one had actually shifted.');

  note('Work and business', 'Find an AI service by looking for recurring costs', '@Zephyr_hg', 'Zephyr_hg/status/2043735668396872188',
    'The author proposes six narrow services: monitoring compliance changes, drafting proposals, checking product listings, creating industry training, tracking local competitors and auditing existing automations. Their common feature is a buyer who already pays for the work through staff hours, rework or missed information.',
    'A proposal service can begin with the customer’s past proposals and one live brief. A competitor digest earns its place only if it surfaces a change that affects a decision. Compliance alerts require a knowledgeable reviewer because an overlooked obligation carries a different cost from a formatting error. The headline’s earnings promise is a forecast, and the piece promotes the author’s paid material.',
    'Choose one offer and interview someone who currently does the job. Ask to see the last finished example, how long it took and what an expensive mistake looks like. Use those answers to define a pilot.');

  note('Work and business', 'Turn a recurring task into a repeatable process', '@Zephyr_hg', 'Zephyr_hg/status/2029857716626235650',
    'This essay connects five skills: integrating AI into a workflow, building simple automations, supplying reusable context, evaluating output and seeing the whole process. The common shift is from personally remembering each action to specifying a trigger, the necessary information and a decision about what happens next.',
    'A weekly report is a better learning project than a vague goal to learn AI. Identify what starts the report, which records it uses, who reads it and which checks catch a bad result. Once those are explicit, you can automate a bounded step and measure the effect. The author’s 18-month deadline is promotional framing.',
    'Map one repeated task from trigger to recipient. Circle the first step where a wrong answer would cost more than the time saved. Give that step an explicit check.');

  note('Work and business', 'The work that remains after an automation launches', '@Zephyr_hg', 'Zephyr_hg/status/2027309074396668174',
    'This companion essay describes the roles behind a reliable service. Someone designs the system, curates examples, connects tools, checks output, maintains the workflow as inputs change, supplies context and decides where a person takes over. A demo can succeed while leaving every one of those responsibilities unassigned.',
    'Consider an automated editorial workflow. Good examples establish the standard, a reviewer catches unsupported claims, and an owner updates the process when formats or tools change. Those are distinct skills with different evidence of competence. The hourly rate in the original title is the author’s prediction and comes without demonstrated market rates.',
    'Pick one workflow you could build. Write down who would notice a quiet decline in quality after six months, how they would detect it and who would repair it.');

  note('Work and business', 'Build a one-person creative team around editorial judgment', 'Dan Koe', 'thedankoe/status/2117664712532123680',
    'Koe divides a creative service into three jobs. Brand strategy identifies the ideas and perspective an audience should associate with a person. Content strategy decides which ideas deserve sustained coverage. Writing and distribution turn that plan into work readers can encounter regularly. Cheaper production increases the value of a distinctive point of view in his business thesis.',
    'His client process begins with an interview to uncover the person’s characteristic ideas, then examines their strongest prior work. For a new author, research can provide a starting map of reader questions. Organize the material into a content plan before generating posts. The commercial claim depends on finding clients who value that judgment and on earning distribution.',
    'Interview someone about a decision they make differently from peers. Turn their reasoning into one substantial piece, then outline two short posts that each teach a different part of it.');

  window.GUIDES.push({
    id: 'twitter-bookmarks', title: 'Twitter Bookmarks', category: 'Learn',
    description: 'Reading notes on saved essays about storytelling, personal practice, AI and work.',
    research: {title: 'Twitter Bookmarks', reviewed: 'December 4, 2026',
      lead: 'Start with a question you care about. Each note unpacks a saved essay, follows the argument through an example and ends with something to try.',
      sections}
  });
}
