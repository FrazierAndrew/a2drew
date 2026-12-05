// A seminar begins with a decision. The longer readings belong behind that decision.
const seminars = [
  {
    field: 'Political obligation', thinkers: 'Socrates & Crito', question: 'Would you help Socrates escape?',
    scene: 'Athens, 399 BCE. Socrates is awaiting execution. His friend Crito has the money, a place to hide him, and one last chance to change his mind. Imagine he hands you the key.',
    choices: ['Open the door', 'Leave it locked'],
    replies: [
      'Crito would welcome your help. Socrates asks a harder question. If the verdict wronged him, what gives him permission to wrong someone else? Your best defense of escape must explain who, if anyone, would be harmed by opening the door.',
      'You reach the same decision as Socrates. Crito asks what that decision costs his children. A father could keep faith with the city and still fail the people who depend on him. Which obligation earns priority here?'
    ],
    idea: 'Socrates imagines the laws of Athens speaking to him. He stayed in their city, raised a family there, and accepted its protection. Could he now discard their authority when a judgment goes against him?',
    twist: 'Suppose the city had forbidden Socrates to leave throughout his life. Would staying still count as consent? Change that one fact and see how much of his argument survives.',
    reading: ['Read the prison conversation · Crito, 49a–54d', 'https://classics.mit.edu/Plato/crito.html']
  },
  {
    field: 'Moral knowledge', thinkers: 'Plato’s Socrates', question: 'Can everyone approve of a cruel act?',
    scene: 'Every judge in a city calls a punishment just. A child asks what makes it just. Is pointing to the unanimous verdict enough?',
    choices: ['Agreement settles it', 'Ask for another reason'],
    replies: ['Try naming the mistake a unanimous court could make. If no such mistake is possible, a reformer who persuaded the judges would change justice itself.', 'You owe the child a criterion. Suppose you propose equal treatment. A city could punish everyone equally harshly. What would your criterion need to capture?'],
    idea: 'In Euthyphro, Plato’s Socrates asks which way the explanation runs. Do the gods love an action because it is pious, or does their loving it make it pious? Even perfect agreement leaves that question open.',
    twist: 'Compare applause at a concert with the votes in an election. In which case does approval help create the outcome it recognizes? Which case is justice closer to?', section: 0
  },
  {
    field: 'Virtue ethics', thinkers: 'Aristotle & Confucius', question: 'How do you learn when to speak up?',
    scene: 'At a dinner, your host makes the newest guest the punchline. Everyone laughs. You could interrupt now or speak to the host in private.',
    choices: ['Interrupt the joke', 'Speak after dinner'],
    replies: ['Aristotle would ask what your interruption achieves for this guest. A brave gesture can become a performance if you lose sight of the person you intend to help.', 'Confucius would have you look around the table. Silence from a respected guest can teach everyone else what this group permits. What lesson will the room take home?'],
    idea: 'For Aristotle, character is something you practice until you can judge what a particular moment demands. Confucius adds a social dimension. A greeting, a seating arrangement, even whom the host allows to finish a sentence can train a room in respect.',
    twist: 'The guest later tells you they dreaded being publicly defended. Does that change what courage required at dinner, or what you could reasonably have known?', section: 1
  },
  {
    field: 'Philosophy of mind', thinkers: 'The Buddha & Ibn Sina', question: 'What is left when sensation falls silent?',
    scene: 'Imagine coming into existence suspended in air. Your limbs never touch. You have no memories, sights, or sounds. Could you still recognize that you exist?',
    choices: ['I would know I exist', 'I need an experience'],
    replies: ['Ibn Sina takes this intuition seriously. Now locate the leap. Knowing you exist without sensing your body may establish something about awareness. Does it also establish that awareness could exist apart from a body?', 'What exactly would be missing? If wondering whether you exist already counts as an experience, your answer may grant Ibn Sina the very awareness his experiment isolates.'],
    idea: 'Ibn Sina’s suspended person asks what self-awareness requires. An early Buddhist discourse asks a different question. Body, feeling, and consciousness all change beyond our command. Which of them could one safely cling to as a permanent self?',
    twist: 'Consider “I feel anger” and “I am an angry person.” What evidence would justify moving from the first judgment to the second? What might loosen its grip?', section: 2
  },
  {
    field: 'Knowledge', thinkers: 'René Descartes & David Hume', question: 'Would you trust the hundredth crossing?',
    scene: 'A bridge held yesterday and on each of your ninety-eight previous trips. A friend says those crossings prove it will hold today. Do you agree?',
    choices: ['The record proves it', 'I would cross on a bet'],
    replies: ['Imagine the bridge failing today. Is there any contradiction in saying it held ninety-nine times and failed once? Hume asks what carries you across the gap between a record and a prediction.', 'You have separated confidence from proof. Now defend that confidence. If your reason is that past records have usually been reliable, notice which assumption your defense already uses.'],
    idea: 'Hume argues that experience trains us to expect regularities, while reasoning from yesterday to tomorrow presupposes some continuity in nature. Descartes asks what can survive a more radical doubt. Even a deceiver who fools you about the bridge needs someone there to deceive.',
    twist: 'An engineer finds a fresh crack. Your confidence should fall. Explain why this new evidence matters even though it too comes from experience. Does Hume’s question make all predictions equally good?', section: 3
  },
  {
    field: 'Moral duty', thinkers: 'Immanuel Kant & John Stuart Mill', question: 'Would you make a promise you cannot keep?',
    scene: 'You need rent money. A friend will lend it if you promise repayment on Friday. You already know Friday is impossible.',
    choices: ['Promise to repay', 'Tell the whole truth'],
    replies: ['Kant asks what you have taken from your friend. Even if you later repay every dollar, they never got to decide whether to lend on the actual terms. Can a good outcome give that choice back?', 'Mill wants the consequences of honesty examined too. If losing your home would be disastrous and the loan trivial to your friend, what reasons for honesty still carry weight? Include the future of the friendship.'],
    idea: 'Kant tests the principle of the act and whether it respects another person’s capacity to choose. Mill asks how a decision affects everyone’s well-being, including the security that reliable promises make possible. Their different reasons can support the same verdict.',
    twist: 'You meant the promise on Monday. A medical bill arrived Thursday. Your friend ends up equally short on Friday. Which part of your judgment changes?', section: 4
  },
  {
    field: 'Identity & freedom', thinkers: 'W. E. B. Du Bois & Simone de Beauvoir', question: 'Who gets to be just a person?',
    scene: 'You have prepared a case for a new policy. Before you start, the chair asks you to explain how “your people” feel about it. Is the invitation a way to give you authority?',
    choices: ['It can give me a voice', 'It changes my assignment'],
    replies: ['What would happen if you declined to represent anyone else? That is a practical test of whether the invitation expands your freedom.', 'Notice the extra task. You must make your case and manage what the room believes you represent. Who else in that room gets to disagree without speaking for a group?'],
    idea: 'Du Bois describes double consciousness under the American color line, including the strain of seeing yourself through a hostile public gaze. Beauvoir examines how men come to stand for the supposedly universal human being, while women are marked as the Other. Ask whose standpoint gets to go unnamed.',
    twist: 'Now you requested the chance to describe a shared experience. Same audience, same subject. What does authorship of the invitation change?', section: 5
  },
  {
    field: 'Justice', thinkers: 'John Rawls', question: 'Which town would you choose to be born into?',
    scene: 'In one town the least advantaged residents have 30 units of resources and the best-off have 35. In another they have 40 and 100. Basic liberties and fair opportunity are equal. You do not know where you will land.',
    choices: ['The smaller gap', 'The higher floor'],
    replies: ['Why accept a loss of ten units for the people with least? If your worry is that a large gap buys political influence, you have challenged an important assumption of the experiment.', 'Your verdict fits Rawls’s difference principle in this simplified case. His priority for basic liberties matters. Even a substantial material gain cannot buy permission to deny a group its vote.'],
    idea: 'Rawls places choosers behind a veil of ignorance so nobody can design institutions around their own advantages. Once basic liberties and fair opportunity are secured, inequalities must work to the greatest benefit of the least advantaged.',
    twist: 'A third town offers 40 and 200. The poorest group gains nothing compared with the second town. Does the difference principle alone tell you which to choose? Identify what additional reason you would need.', section: 6
  }
];

function philosophyPage(guide) {
  const art = 'https://www.metmuseum.org/art/collection/search/436105';
  main.innerHTML = `<article class="philo"><div class="ph-bar"><a href="#">← Collection</a><button data-save="philosophy">${icon('save')} ${saved.has(guide.id) ? 'Saved' : 'Save guide'}</button></div>
    <div class="ph-mast"><div class="ph-mast-copy"><span class="ph-label">A philosophy seminar</span><h1>The <br>Examined <br><i>Life.</i></h1><p>Before the hemlock, there was a way out. A friend offered Socrates an escape. Why would anyone stay?</p><button class="ph-start" data-case="0">Enter the prison <span>→</span></button></div><figure><img alt="Socrates reaches for the cup as his companions turn away." src="images/philosophy.jpg"><figcaption><a href="${art}" target="_blank" rel="noopener">The Death of Socrates · Jacques Louis David, 1787 ↗</a></figcaption></figure></div>
    <div class="ph-index"><h2>Choose a question</h2><p>Eight thought experiments</p></div><div class="ph-catalog">${seminars.map((s,i)=>`<button data-case="${i}"><span class="ph-label">${s.field}</span><strong>${s.question}</strong><span class="ph-by">${s.thinkers} <b aria-hidden="true">↗</b></span></button>`).join('')}</div><dialog class="ph-room" aria-labelledby="ph-question"><div class="ph-content"></div></dialog></article>`;
  const room = main.querySelector('.ph-room');
  const content = room.querySelector('.ph-content');
  let current = 0;
  function openCase(index) {
    current = index;
    const s = seminars[index];
    const chapter = guide.research.sections[s.section];
    const refs = chapter ? chapter.refs : [s.reading];
    content.innerHTML = `<div class="ph-roomtop"><span class="ph-label">${s.field}</span><button data-close aria-label="Close seminar">×</button></div><h2 id="ph-question" tabindex="-1">${s.question}</h2><div class="ph-author">${s.thinkers}</div><p class="ph-scene">${s.scene}</p><fieldset><legend>Where do you stand?</legend>${s.choices.map((c,i)=>`<button data-choice="${i}" aria-pressed="false">${c}</button>`).join('')}</fieldset><div class="ph-response" aria-live="polite"></div><details><summary>Read the argument and sources</summary><p>${s.idea}</p>${(chapter?.paragraphs || []).map(p=>`<p>${esc(p)}</p>`).join('')}${refs.map(([title,url])=>`<a href="${esc(url)}" target="_blank" rel="noopener">${esc(title)} ↗</a>`).join('')}</details><button class="ph-next" data-next>${index === seminars.length-1 ? 'Return to the questions' : 'Next question →'}</button>`;
    if (!room.open) room.showModal();
    room.scrollTop = 0;
    content.querySelector('h2').focus({preventScroll:true});
  }
  main.querySelector('.philo').addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-case')) openCase(Number(button.dataset.case));
    if (button.hasAttribute('data-close')) room.close();
    if (button.hasAttribute('data-next')) {
      if (current + 1 < seminars.length) openCase(current+1);
      else room.close();
    }
    if (button.hasAttribute('data-choice')) {
      const s = seminars[current];
      content.querySelectorAll('[data-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      content.querySelector('.ph-response').innerHTML = `<div><h3>A challenge to your answer</h3><p>${s.replies[Number(button.dataset.choice)]}</p></div><div><h3>Change one thing</h3><p>${s.twist}</p></div>`;
    }
  });
}
