import { readings } from './readings.js';

const sheet = new URL('./reader.css', import.meta.url).href;
const editions = '/manual/examined-life/';
const sources = {
  tuesday: ['William James · What Makes a Life Significant?', 'https://www.gutenberg.org/files/16287/16287-h/16287-h.htm', 'James opens with a place that appears to possess every outward sign of a good life. Read the opening and ask what an observer can know about the people who live there.'],
  attention: ['William James · Attention', 'https://www.gutenberg.org/files/16287/16287-h/16287-h.htm', 'In the lecture on attention, look for the relation between an object that already interests you and one you hope to learn to notice. Apply it to the instrument you find hardest to hear.'],
  envy: ['Epictetus · Enchiridion, §25', 'https://classics.mit.edu/Epictetus/epicench.html', 'Epictetus asks what someone paid to secure a coveted invitation. What price might be invisible from where you are standing?'],
  friendship: ['Aristotle · Nicomachean Ethics, Book VIII', 'https://classics.mit.edu/Aristotle/nicomachaen.8.viii.html', 'Read sections 3 and 5 alongside one friendship that has survived a long absence. Where does Aristotle describe it accurately? Where does your experience push back?'],
  revision: ['John Stuart Mill · On Liberty, chapter II', 'https://www.gutenberg.org/files/34901/34901-h/34901-h.htm', 'Look for Mill’s account of hearing an argument from someone who believes it. What can that person supply that a sympathetic summary leaves out?'],
  enough: ['Epictetus · Enchiridion, §1', 'https://classics.mit.edu/Epictetus/epicench.html', 'Epictetus separates what depends on us from what the world can withhold. Test that division against the example of buying back a Friday.'],
  ending: ['William James · On a Certain Blindness in Human Beings', 'https://www.gutenberg.org/files/16287/16287-h/16287-h.htm', 'James describes seeing a landscape differently after hearing what it means to someone else. Try the same shift with a recording whose maker hears years of work inside it.']
};

export function openReader(host, saved) {
  if (!document.querySelector('link[href="' + sheet + '"]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = sheet;
    document.head.append(link);
  }
  host.innerHTML = `<article class="morning">
    <div class="edition-nav"><a href="/manual/#">← Collection</a><span><a href="${editions}v1/">Previous version</a> <a href="${editions}">Edition history</a></span></div>
    <div class="mast"><div><p class="kicker">The Examined Life · Edition II</p><h1>The ordinary<br><i>Tuesday test.</i></h1>
    <p class="lead">A job offer, an unfinished song, a friend you keep meaning to call. Seven mornings with decisions that are easy to postpone.</p>
    <button class="begin" type="button">Begin reading ↓</button></div>
    <div class="planner"><p class="kicker">The cost of a recurring yes</p><h2>One more meeting.</h2><p>If you agreed to this every week for 48 weeks, how much of the year would you be giving it?</p>
    <label for="minutes">Minutes per week <output id="minutes-label" for="minutes">45</output></label>
    <input type="range" id="minutes" min="0" max="120" step="5" value="45">
    <div class="days" aria-hidden="true">${Array.from({length:12},()=>'<span></span>').join('')}</div>
    <p><strong id="hours">36 hours</strong> over the year. <span id="day-total">4.5 eight-hour days.</span></p>
    </div></div>
    <div class="reader-layout"><aside><h2>Morning readings</h2><div class="contents">${readings.map((r,i)=>`<button data-reading="${i}"><small>${r.topic}</small>${r.title}</button>`).join('')}</div>
    ${typeof saved==='boolean'?`<button class="saveguide" data-save="philosophy">${saved?'Saved':'Save guide'}</button>`:''}</aside>
    <section class="leaf" aria-label="Selected reading"></section></div>
    <div class="edition-nav bottom"><a href="${editions}v1/">Previous version</a><a href="${editions}">Edition history</a></div></article>`;
  const leaf = host.querySelector('.leaf');
  const contents = [...host.querySelectorAll('[data-reading]')];
  const slider = host.querySelector('#minutes');
  function updatePlanner() {
    const hours = Number(slider.value) * 48 / 60;
    host.querySelector('#minutes-label').value = slider.value;
    host.querySelector('#hours').textContent = hours + ' hours';
    host.querySelector('#day-total').textContent = hours / 8 + ' eight-hour days.';
    host.querySelectorAll('.days span').forEach((cell, i) =>
      cell.style.setProperty('--fill', Math.min(1, Math.max(0, hours / 8 - i)) * 100 + '%'));
  }
  slider.addEventListener('input',updatePlanner);
  updatePlanner();
  function select(index, focus) {
    const r = readings[index];
    const [source,url,cue] = sources[r.id];
    contents.forEach((b,i)=>b.setAttribute('aria-current',i===index?'true':'false'));
    leaf.innerHTML = `<p class="kicker">${r.topic} · Reading ${index+1} of ${readings.length}</p>
      <h2 tabindex="-1">${r.title}</h2><p class="question">${r.question}</p>
      <div class="prose">${r.essay.map(p=>`<p>${p}</p>`).join('')}</div>
      <section class="counter"><p class="kicker">Change one fact</p><h3>${r.turn}</h3><div class="choices">${r.choices.map(([c],i)=>`<button data-response="${i}" aria-pressed="false">${c}</button>`).join('')}</div><p class="reply" aria-live="polite"></p></section>
      <section class="field"><p class="kicker">Try it today</p><p>${r.test}</p><label for="morning-note">${r.note}</label>
      <textarea id="morning-note" rows="3" placeholder="A note for tomorrow morning"></textarea><small role="status">Notes stay in this browser.</small></section>
      <details class="further"><summary>Read alongside this essay</summary><p>${cue}</p><a href="${url}">${source} ↗</a></details>
      <button class="next">${index+1<readings.length?'Next morning · '+readings[index+1].topic:'Back to the first morning'} →</button>`;
    const note = leaf.querySelector('textarea');
    const key = 'examined-life.v2.'+r.id;
    try { note.value = localStorage.getItem(key) || ''; } catch {}
    note.oninput = () => {
      const status = note.nextElementSibling;
      try {localStorage.setItem(key,note.value);status.textContent='Saved in this browser.'}
      catch {status.textContent='Storage unavailable. Copy this note to keep it.'}
    };
    const choices = [...leaf.querySelectorAll('[data-response]')];
    choices.forEach((button,i)=>button.onclick=()=>{
      choices.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      leaf.querySelector('.reply').textContent = r.choices[i][1];
    });
    leaf.querySelector('.next').onclick=()=>select((index+1)%readings.length,true);
    if (focus) {
      leaf.querySelector('h2').focus({preventScroll:true});
      leaf.scrollIntoView({block:'start'});
    }
  }
  contents.forEach((b,i)=>b.onclick=()=>select(i,true));
  host.querySelector('.begin').onclick=()=>select(0,true);
  select(0,false);
}
