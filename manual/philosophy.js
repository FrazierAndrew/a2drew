// The collection URL always opens the current edition. Published editions have permanent URLs.
const examinedGuide = window.GUIDES.find(guide => guide.id === 'philosophy');
examinedGuide.description = 'A morning reader on ambition, attention, friendship, and the choices that shape an ordinary week.';

async function philosophyPage(guide) {
  const host = document.createElement('div');
  main.replaceChildren(host);
  host.textContent = 'Opening The Examined Life…';
  try {
    const { openReader } = await import('./examined-life/v2/reader.js');
    if (host.isConnected) openReader(host, saved.has(guide.id));
  } catch {
    const link = document.createElement('a');
    link.href = 'examined-life/v2/';
    link.textContent = 'Open The Examined Life';
    host.replaceChildren(link);
  }
}
