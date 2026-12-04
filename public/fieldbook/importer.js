(() => {
  const aliases = {
    hiking: ['climb mountains','hiking','go hiking'],
    piano: ['learn piano','learn the piano'],
    blog: ['write a blog post'], acting: ['act','acting'],
    survivor: ['survivor application'], speaking: ['record urself talk','record yourself talk'],
    bots: ['create x bots'], modeling: ['modeling','modelling'],
    auto: ['car insurance','get car insurance'], health: ['health insurance','get health insurance'],
    snap: ['food stamps','snap benefits'], war: ['learn the war'],
    philosophy: ['ask chat to summarize philosophers aristotles arguments','ask chat to summarize philosophers qristotles arguments','summarize philosophers']
  };
  const normalize = s => s.normalize('NFKD').toLowerCase().replace(/['’]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const textLines = text => text.split(/\r?\n/).map(s => s.replace(/^\s*(?:[-*|•☐☑✓]+|\d+[.)])\s*/, '').trim())
    .filter(s => s && !/^(try it|my list|to[- ]do|notes|bucket list)\s*[:.!]?$/i.test(s)
      && !/^(?:january|february|march|april|may|june|july|august|september|october|november|december)\s+\d{1,2},?\s+\d{4}(?:\s+at\s+[\d:]+\s*[ap]m)?$/i.test(s))
    .flatMap(s => /^(?:(?:u|you|i) need to )?(?:get )?(?:both )?car and health insurance[.!]?$/i.test(s) ? ['Car insurance','Health insurance'] : [s]);
  function review(text) {
    const existing = new Set();
    for (const guide of window.getGuides()) {
      [guide.title, ...(aliases[guide.id] || [])].forEach(s => existing.add(normalize(s)));
    }
    const titles = [], duplicates = [];
    for (const title of textLines(text)) {
      const key = normalize(title);
      if (!key) continue;
      if (existing.has(key)) duplicates.push(title);
      else { titles.push(title); existing.add(key); }
    }
    return { titles, duplicates };
  }
  const practices = {
    Learn: ['Try a short lesson','Choose one beginner exercise on this topic. Work through it once, then repeat it from memory and mark where you needed help.'],
    Create: ['Make a first version','Choose one small piece you can finish today. Save the first version and write down one change to try next time.'],
    Explore: ['Plan a first outing','Pick a destination and a date. Check the destination’s official visitor page for current hours, access, and reservations.'],
    'Life admin': ['Gather the details','List the information you already have and the decision you need to make. Confirm requirements and dates with the provider or agency.']
  };
  function categoryFor(title) {
    if (/\b(insurance|tax|renew|benefits|register|registration|application|budget|license|passport|rent|pay|apply)\b/i.test(title)) return 'Life admin';
    if (/\b(hike|hiking|visit|explore|travel|camp|climb|trail|trip|park|museum|cycle)\b/i.test(title)) return 'Explore';
    if (/\b(write|build|create|paint|draw|make|film|record|compose|design|photograph|bake|cook|knit)\b/i.test(title)) return 'Create';
    return 'Learn';
  }
  function guideFor(title) {
    const category = categoryFor(title), [stepTitle, text] = practices[category];
    return { id: 'import-' + crypto.randomUUID(), title, category, description: 'A starting point from your imported list.', steps: [{ title: stepTitle, text }], sources: [] };
  }
  let library;
  function loadOCR() {
    if (window.Tesseract) return Promise.resolve();
    if (!library) library = new Promise((resolve,reject) => {
      const script = document.createElement('script');
      script.src = new URL('ocr/tesseract.min.js',document.baseURI).href;
      script.onload = resolve;
      script.onerror = () => { library = null; script.remove(); reject(Error('OCR could not load.')); };
      document.head.append(script);
    });
    return library;
  }
  function openImport() {
    if (document.getElementById('fb-import')) return;
    const dialog = document.createElement('dialog');
    dialog.id = 'fb-import';
    dialog.setAttribute('aria-labelledby','fbi-title');
    dialog.innerHTML = `<style>
      #fb-import {box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(540px,calc(100% - 28px));max-height:90dvh;overflow-y:auto;border:1px solid #c9c9b6;border-radius:18px;background:#fcfbf6;color:#27352a;padding:clamp(22px,4vw,34px);box-shadow:0 18px 75px #1d2b2050;font:16px/1.45 system-ui,sans-serif;text-align:left}
      #fb-import::backdrop{background:#17251fc2} #fb-import h2{font:normal clamp(32px,6vw,43px)/1.03 Georgia,serif;letter-spacing:-1.5px;margin:4px 36px 10px 0} #fb-import p{margin:0 0 20px;color:#50584d;font-size:15px}
      #fb-import button,#fb-import textarea{font:inherit} #fb-import button{cursor:pointer} #fb-import .fbi-close{position:absolute;top:14px;right:16px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;color:#384239;font-size:28px;line-height:1}
      #fb-import .fbi-drop{display:grid;align-items:center;justify-items:center;gap:4px;width:100%;padding:20px 10px;border:1px dashed #8d9c82;border-radius:10px;background:#f0f3e8;color:#374a33} #fb-import .fbi-drop.drag{background:#e0e9d5} #fb-import .fbi-drop span{font-size:13px} #fb-import label.fbi-label{display:block;margin:17px 0 6px;font-weight:600;font-size:14px}
      #fb-import textarea{box-sizing:border-box;display:block;width:100%;min-height:100px;max-height:30vh;padding:12px;resize:vertical;border:1px solid #c7cabd;background:#fffefb;color:#28342b;border-radius:7px}
      #fb-import .fbi-status{min-height:1.4em;margin:12px 0;color:#4c584b;font-size:14px} #fb-import .fbi-save{display:block;width:100%;padding:12px;border:0;border-radius:8px;color:white;background:#364c39;font-weight:600} #fb-import button:disabled{opacity:.52;cursor:default} #fb-import :focus-visible{outline:3px solid #ab5f36;outline-offset:2px}
    </style><button class="fbi-close" type="button" aria-label="Close import">×</button>
    <h2 id="fbi-title">Import a list</h2><p>Upload a screenshot or paste your list. Review the items before adding them to your collection.</p>
    <input type="file" accept="image/png,image/jpeg,image/webp,text/plain,.txt,.md" hidden>
    <button type="button" class="fbi-drop"><svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 16V3m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></svg><strong>Choose a screenshot or text file</strong><span>Or drop it here</span></button>
    <label class="fbi-label" for="fbi-lines">One item per line</label><textarea id="fbi-lines" placeholder="Learn piano&#10;Climb mountains"></textarea>
    <div class="fbi-status" role="status" aria-live="polite"></div><button class="fbi-save" type="button" disabled>Add guides</button>`;
    document.body.append(dialog);
    const el = s => dialog.querySelector(s), file = el('[type=file]'), drop = el('.fbi-drop'), lines = el('textarea'), status = el('.fbi-status'), save = el('.fbi-save');
    const controller = new AbortController();
    let busy = false, worker, finished = false;
    dialog.addEventListener('close', () => { controller.abort(); if (worker) { worker.terminate(); worker = null; } dialog.remove(); });
    el('.fbi-close').onclick = () => dialog.close();
    dialog.addEventListener('click', event => {if(event.target === dialog){ const b = dialog.getBoundingClientRect(); if(event.clientX<b.left || event.clientX>b.right || event.clientY<b.top || event.clientY>b.bottom)dialog.close(); }});
    const update = () => {
      if (busy) return;
      const {titles,duplicates} = review(lines.value);
      status.textContent = [titles.length ? titles.length + ' new ' + (titles.length === 1 ? 'guide' : 'guides') : '', duplicates.length ? duplicates.length + ' already listed' : ''].filter(Boolean).join(' · ');
      save.disabled = !titles.length;
      save.textContent = titles.length ? 'Add ' + titles.length + (titles.length === 1 ? ' guide' : ' guides') : 'Add guides';
    };
    const lock = state => { busy = state; [drop,lines,save].forEach(node => node.disabled=state); };
    async function readFile(f) {
      if (!f || busy) return;
      lock(true);
      let failure;
      try {
        if (f.size > 25*1024*1024) throw Error('Choose a file smaller than 25 MB.');
        let result;
        if (/\.(txt|md)$/i.test(f.name) || f.type.startsWith('text/')) result = await f.text();
        else {
          if (!/^image\/(png|jpeg|webp)$/.test(f.type) && !/\.(png|jpe?g|webp)$/i.test(f.name)) throw Error('Choose a PNG, JPEG, WebP, or text file.');
          status.textContent = 'Preparing text recognition…';
          await loadOCR();
          if (controller.signal.aborted) return;
          const base = new URL('ocr/',document.baseURI);
          worker = await window.Tesseract.createWorker('eng',1,{
            workerPath:new URL('worker.min.js',base).href,corePath:new URL('tesseract-core-lstm.wasm.js',base).href,langPath:base.href,logger:m => {if(m.status === 'recognizing text') status.textContent = 'Reading screenshot · ' + Math.round(m.progress*100) + '%';}
          });
          if (controller.signal.aborted) return;
          const { data } = await worker.recognize(f);
          result = data.text;
        }
        const incoming = textLines(result);
        if (!incoming.length) throw Error('No list items found. Paste your items below or choose a clearer screenshot.');
        lines.value = [lines.value.trim(),...incoming].filter(Boolean).join('\n');
      } catch(err) {failure = err.message?.startsWith('Choose') || err.message?.startsWith('No list') ? err.message : 'Couldn’t read this file. Try another screenshot or paste your items below.';}
      finally { if(worker) {await worker.terminate(); worker=null;} lock(false); update(); if(failure) status.textContent=failure; file.value='';}
    }
    drop.onclick = () => file.click();
    file.onchange = () => readFile(file.files[0]);
    drop.ondragover = event => {event.preventDefault();drop.classList.add('drag');};
    drop.ondragleave = () => drop.classList.remove('drag');
    drop.ondrop = event => {event.preventDefault();drop.classList.remove('drag');readFile(event.dataTransfer.files[0]);};
    lines.oninput = update;
    save.onclick = async () => {
      if(finished){dialog.close();return;}
      const {titles} = review(lines.value);
      if(!titles.length || busy) return;
      lock(true);
      try {
        const guides = titles.map(guideFor);
        const current = new Set(review(lines.value).titles.map(normalize));
        const fresh = guides.filter(g=>current.has(normalize(g.title)));
        await window.addGuides(fresh);
        finished=true; busy=false; save.disabled=false;
        save.textContent='Back to collection';
        status.textContent=fresh.length+' '+(fresh.length===1?'guide added':'guides added')+' to your collection.';
      } catch {if(!controller.signal.aborted){lock(false);update();status.textContent='Couldn’t save your guides. Your list is still here. Try again.';}}
    };
    dialog.showModal();
  }
  window.openImport = openImport;
})();
