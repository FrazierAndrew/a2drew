const paths={
 book:'<path d="M2 4q5-2 10 2 5-4 10-2v15q-5-2-10 2-5-4-10-2z"/><path d="M12 6v15M5 8l4 1.5M5 12l4 1.5M15 9.5L19 8M15 13.5l4-1.5"/>',
 upload:'<path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/>',save:'<path d="M6 4h12v17l-6-4-6 4z"/>',
 pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0z"/><circle cx="12" cy="10" r="2"/>',
 search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>', compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
 learn:'<path d="m2 9 10-5 10 5-10 5zM6 11v6q6 4 12 0v-6"/>',create:'<path d="m4 17 13-13 3 3L7 20l-4 1zM14 7l3 3"/>',life:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3M3 12q9 5 18 0"/>'};
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+paths[name]+'</svg>';
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function read(key,fallback){try{return JSON.parse(localStorage.getItem('fieldbook.'+key))??fallback}catch{return fallback}}
function persist(key,value){localStorage.setItem('fieldbook.'+key,JSON.stringify(value))}
const extra=read('items',[]), saved=new Set(read('saved',[]));
const guides=()=>[...window.GUIDES,...extra];
window.getGuides=guides;
let category='All items',query='',layout=read('layout','grid');
window.addGuides=items=>{const ids=new Set(guides().map(g=>g.id));for(const g of items){if(!ids.has(g.id)){extra.push(g);ids.add(g.id)}}persist('items',extra);category='All items';query='';location.hash='';render()};
const categories=['All items','Explore','Create','Learn','Life admin'];
const themes={'Explore':['compass','#c6d3bf'],'Create':['create','#dcc3a9'],'Learn':['learn','#c9d6dc'],'Life admin':['life','#d2c9d5']};
const photoIds=['hiking','piano','blog','acting','philosophy'];
const types={running:'Interactive trail map',hiking:'Trail guide',piano:'Keyboard lessons',blog:'Writing workshop',acting:'Practice guide',speak:'Speaking course',interview:'Skills tracker',market:'Market study',auto:'Coverage guide'};
const cover=g=>photoIds.includes(g.id)?'<img class="cover" alt="" src="images/'+g.id+'.jpg">':'<div class="cover illustration" style="--tint:'+(themes[g.category]||themes.Learn)[1]+'">'+icon((themes[g.category]||themes.Learn)[0])+'</div>';
const chip=g=>'<span class="chip '+({'Learn':'learn','Create':'create','Life admin':'life'}[g.category]||'')+'">'+esc(g.category)+'</span>';
const saveLabel=g=>esc((saved.has(g.id)?'Unsave ':'Save ')+g.title);
function card(g){return '<article class="card">'+cover(g)+'<button class="bookmark '+(saved.has(g.id)?'saved':'')+'" data-save="'+esc(g.id)+'" aria-label="'+saveLabel(g)+'" aria-pressed="'+saved.has(g.id)+'">'+icon('save')+'</button><div class="cardbody">'+chip(g)+'<h3><a href="#guide/'+encodeURIComponent(g.id)+'">'+esc(g.title)+'</a></h3><p>'+esc(g.description)+'</p>'+(window.Rating?window.Rating.html('manual:'+g.id,g.title):'')+'<div class="cardfoot">'+icon('book')+esc(types[g.id]||'Field guide')+'</div></div></article>'}
const main=document.querySelector('main');
function savedPage(){return location.hash==='#saved'}
function results(){const all=guides().filter(g=>!savedPage()||saved.has(g.id));const filtered=all.filter(g=>(category==='All items'||g.category===category)&&[g.title,g.description,g.category].join(' ').toLowerCase().includes(query.toLowerCase().trim()));document.querySelector('.count').textContent=filtered.length+' '+(filtered.length===1?'guide':'guides');const grid=document.querySelector('.grid');grid.className='grid '+layout;grid.innerHTML=filtered.length?filtered.map(card).join(''):'<p class="empty">'+(savedPage()&&!all.length?'Use the bookmark on any guide to save it here.':'No guides match this search.')+'</p>'}
let reportGuide=null, practiceLabel='At your desk';
function researchSection(section, index) {
  const paragraphs = (section.paragraphs || []).map(text => '<p>' + esc(text) + '</p>').join('');
  const refs = (section.refs || []).filter(([, url]) => /^https:\/\//.test(url)).map(([title, url]) =>
    '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(title) + '</a>').join('');
  const table = section.columns ? '<div class="comparison"><table aria-labelledby="section-' + index + '"><thead><tr>' +
    section.columns.map(label => '<th scope="col">' + esc(label) + '</th>').join('') + '</tr></thead><tbody>' +
    section.rows.map(row => '<tr><th scope="row">' + esc(row[0]) + '</th>' +
      row.slice(1).map(cell => '<td>' + esc(cell) + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div>' : '';
  const notebookKey = (reportGuide && reportGuide !== 'blog' ? reportGuide : 'blog') + '.lesson.' + index;
  const practice = section.practice ? '<div class="writing-practice"><h3>' + esc(practiceLabel) + '</h3><p>' +
    esc(section.practice[0]) + '</p><p><strong>Check your work.</strong> ' + esc(section.practice[1]) +
    '</p><details><summary>Open your notebook</summary><label for="draft-' + index +
    '">Your draft · saved in this browser</label><textarea id="draft-' + index +
    '" data-notebook="' + notebookKey + '" rows="7">' + esc(read(notebookKey,'')) +
    '</textarea><small role="status"></small></details></div>' : '';
  const bars = section.bars ? (section.bars.caption ? '<p class="bar-caption">' + esc(section.bars.caption) + '</p>' : '') +
    '<ul class="bar-list">' + section.bars.rows.map(([label, value, note]) => '<li><span class="bar-label">' + esc(label) +
    '</span><span class="skill-bar" aria-hidden="true"><span style="width:' + Math.min(100, Math.round(100 * value / (section.bars.max || 100))) +
    '%"></span></span><span class="skill-count">' + esc(value + (section.bars.suffix ?? '%')) + '</span>' +
    (note ? '<small>' + esc(note) + '</small>' : '') + '</li>').join('') + '</ul>' : '';
  return '<section class="chapter"><h2 id="section-' + index + '" tabindex="-1">' + esc(section.title) + '</h2>' +
    (section.intro ? '<p>' + esc(section.intro) + '</p>' : '') + bars + table +
    (section.keyboards && window.renderKeyboards ? window.renderKeyboards(section.keyboards) : '') + paragraphs +
    (section.code ? '<pre><code>' + esc(section.code) + '</code></pre>' : '') +
    practice + (refs ? '<div class="chapter-sources"><strong>Sources</strong>' + refs + '</div>' : '') + '</section>';
}
function researchPage(g) {
  const report = g.research;
  reportGuide = g.id; practiceLabel = report.practiceLabel || 'At your desk';
  const chapterList = report.sections.map((section, index) =>
    '<button type="button" data-chapter="' + index + '">' + esc(section.title) + '</button>').join('');
  return '<article class="report"><a class="back" href="#">Collection / ' + esc(g.title) + '</a>' +
    '<div class="report-heading">' + (['hiking','blog'].includes(g.id) ? '<img src="images/' + g.id + '.jpg" alt="">' : '') +
    '<div>' + chip(g) + '<h1>' + esc(report.title) + '</h1><p>' + esc(report.lead) + '</p>' +
    '<small>Sources reviewed ' + esc(report.reviewed || 'December 3, 2026') + '</small> <button class="saveguide" data-save="' + esc(g.id) + '">' +
    icon('save') + ' ' + (saved.has(g.id) ? 'Saved' : 'Save guide') + '</button></div></div>' +
    '<div class="report-layout"><aside aria-label="Contents"><h2>In this guide</h2>' + chapterList + '</aside><div>' +
    report.sections.map(researchSection).join('') + '</div></div></article>';
}
function render(){closeRunningMap();const detail=location.hash.startsWith('#guide/'), g=detail&&guides().find(g=>'#guide/'+encodeURIComponent(g.id)===location.hash);
document.querySelector('#allnav').classList.toggle('active',!savedPage());document.querySelector('#savednav').classList.toggle('active',savedPage());document.title=(g?g.title:savedPage()?'Saved guides':'My collection')+' · Manual';
if(g?.id==='running'){showRunningGuide(g);return}
if(g?.id==='philosophy'){philosophyPage(g);return}
if(g?.id==='fde-interview'){mockInterviewPage();return}
if(g?.id==='interview'){interviewPage(g);return}
if(g && g.research){main.innerHTML=researchPage(g);return}
if(g){const sources=(g.sources||[]).filter(s=>/^https?:\/\//i.test(s.url));main.innerHTML='<div class="detail"><a class="back" href="#">Collection / '+esc(g.category)+'</a>'+cover(g)+chip(g)+'<h1>'+esc(g.title)+'</h1><p>'+esc(g.description)+'</p><button class="saveguide" data-save="'+esc(g.id)+'">'+icon('save')+' '+(saved.has(g.id)?'Saved to collection':'Save guide')+'</button><section><h2>Getting started</h2>'+(g.steps||[]).map(s=>'<h3>'+esc(s.title)+'</h3><p>'+esc(s.text)+'</p>').join('')+'</section>'+(sources.length?'<section><h2>Sources &amp; resources</h2><ul>'+sources.map(s=>'<li><a href="'+esc(s.url)+'" target="_blank" rel="noopener noreferrer">'+esc(s.title)+'</a></li>').join('')+'</ul></section>':'')+'</div>';return}
main.innerHTML=(savedPage()?'':'<section class="manual-poster"><div class="poster-type"><h1>deep dives into <em>random thoughts</em> I\'ve had</h1></div><img src="images/manual-print.jpg" alt="An indigo contour print folded over a vermilion disc on salmon paper." fetchpriority="high"></section>')+'<section class="library"><div class="section-head"><h2>'+(savedPage()?'Saved guides':'Your collection')+'</h2><span class="count"></span></div><div class="controls"><div class="tabs" aria-label="Filter by category">'+categories.map(c=>'<button data-cat="'+c+'" aria-pressed="'+(c===category)+'" class="'+(c===category?'on':'')+'">'+c+'</button>').join('')+'</div><div class="right"><label class="search">'+icon('search')+'<input type="search" aria-label="Search guides" placeholder="Search guides" value="'+esc(query)+'"></label><div class="layout">'+['grid','list'].map(x=>'<button aria-label="'+x+' view" aria-pressed="'+(layout===x)+'" class="'+(layout===x?'on':'')+'" data-layout="'+x+'">'+icon(x)+'</button>').join('')+'</div></div></div><div class="grid"></div></section>';results()}
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.hasAttribute('data-chapter')){const heading=document.getElementById('section-'+b.dataset.chapter);heading?.focus({preventScroll:true});heading?.scrollIntoView({block:'start'});return}if(b.dataset.save){const id=b.dataset.save;saved.has(id)?saved.delete(id):saved.add(id);persist('saved',[...saved])}else if(b.dataset.cat){category=b.dataset.cat}else if(b.dataset.layout){layout=b.dataset.layout;persist('layout',layout)}else{return}render();const attr=b.dataset.save?'data-save':b.dataset.cat?'data-cat':'data-layout';[...main.querySelectorAll('['+attr+']')].find(el=>el.getAttribute(attr)===b.getAttribute(attr))?.focus({preventScroll:true})});
main.addEventListener('input',e=>{if(e.target.dataset.notebook){
  const status=e.target.nextElementSibling;
  try{persist(e.target.dataset.notebook,e.target.value);status.textContent='Saved on this device.'}
  catch{status.textContent='Browser storage is unavailable. Copy your draft before leaving.'}
  return;
}if(e.target.type==='search'){query=e.target.value;results()}});
const importBtn=document.querySelector('#import');importBtn.innerHTML=icon('upload')+'Import note';importBtn.onclick=()=>window.openImport();
window.addEventListener('hashchange',()=>{category='All items';query='';render();window.scrollTo(0,0)});render();
