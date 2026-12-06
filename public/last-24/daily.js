const byId = id => document.getElementById(id);
const el = (tag, text, cls) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (cls) node.className = cls;
  return node;
};
function link(row) {
  const a = el("a", row.title);
  a.href = row.url;
  return a;
}
function age(time) {
  const minutes = Math.max(0, Math.floor((Date.now() / 1000 - time) / 60));
  return minutes < 60 ? (minutes || 1) + "m ago" : Math.floor(minutes / 60) + "h ago";
}
let feed, topic = "All", newsLimit = 12, postLimit = 5;
function more(parent, remaining, action) {
  if (remaining <= 0) return;
  const button = el("button", "Show more (" + remaining + ")", "more");
  button.onclick = action;
  parent.append(button);
}
function render() {
  const now = Date.now() / 1000;
  const fresh = row => row.time > now - 86400 && row.time <= now;
  const news = feed.stories.filter(fresh);
  const posts = feed.posts.filter(fresh);
  const topics = ["All", ...new Set(news.map(row => row.section))];
  if (!topics.includes(topic)) topic = "All";
  byId("topics").replaceChildren(...topics.map(name => {
    const button = el("button", name);
    button.setAttribute("aria-pressed", name === topic);
    button.onclick = () => { topic = name; newsLimit = 12; render(); byId("topics").querySelector('[aria-pressed=true]').focus(); };
    return button;
  }));
  // Interleave publishers in their editorial feed order for the main edition.
  const queues = new Map();
  for (const row of news.filter(r => topic === "All" || r.section === topic)) {
    const group = row.section + row.source;
    if (!queues.has(group)) queues.set(group, []);
    queues.get(group).push(row);
  }
  const seen = new Set(), ordered = [];
  function add(row) {
    if (!row || seen.has(row.url) || seen.has(row.title)) return;
    seen.add(row.url); seen.add(row.title); ordered.push(row);
  }
  if (topic === "All") {
    const leads = [...queues.values()].filter(rows => rows[0].section === "Top stories");
    for (let i = 0; i < 2; i++) leads.forEach(rows => add(rows.shift()));
  }
  while ([...queues.values()].some(rows => rows.length)) queues.forEach(rows => add(rows.shift()));
  const list = byId("headlines-list");
  list.replaceChildren();
  for (const row of ordered.slice(0, newsLimit)) {
    const article = el("article", "", "entry");
    const title = el("h3");
    title.append(link(row));
    article.append(el("p", [row.section, row.source, age(row.time)].join(" · "), "meta"), title);
    if (row.summary && row.summary !== row.title) article.append(el("p", row.summary, "summary"));
    list.append(article);
  }
  if (!ordered.length) list.append(el("p", "No current headlines available."));
  more(list, ordered.length - newsLimit, () => { newsLimit += 12; render(); });
  const rail = byId("posts");
  rail.replaceChildren();
  for (const row of posts.slice(0, postLimit)) {
    const li = el("li");
    const metrics = [row.views + " views"];
    if (row.likes !== null) metrics.push(row.likes.toLocaleString() + " likes");
    li.append(el("p", row.source + " · " + age(row.time), "meta"), link(row), el("p", metrics.join(" · "), "metrics"));
    rail.append(li);
  }
  const social = rail.parentElement;
  social.querySelector(".more, .empty")?.remove();
  if (!posts.length) social.append(el("p", "No current ranked posts available.", "empty"));
  more(social, posts.length - postLimit, () => { postLimit += 10; render(); });
  const updated = new Date(feed.updated * 1000).toLocaleString(undefined, {dateStyle:"medium", timeStyle:"short"});
  byId("stamp").textContent = "Updated " + updated + (feed.unavailable.length ? " · Some feeds are delayed." : "");
}
async function refresh() {
  try {
    const response = await fetch("feed.json", {cache:"no-store"});
    if (!response.ok) throw new Error();
    feed = await response.json();
    render();
  } catch {
    if (feed) render();
    byId("stamp").textContent = feed ? byId("stamp").textContent + " · Refresh unavailable." : "Couldn’t load this edition. Please try again shortly.";
  }
}
refresh();
setInterval(refresh, 60000);
