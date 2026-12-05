const $ = (selector) => document.querySelector(selector);
const input = $(".search input");
const state = { section: "all", term: "" };
let data;
let labels = {};

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function link(url, text) {
  const anchor = element("a", "", text);
  anchor.href = url;
  if (/^https?:/.test(url)) anchor.rel = "noopener";
  return anchor;
}

// Parse YYYY-MM-DD at local noon so the day never shifts across time zones.
function day(iso, options) {
  return new Date(iso + "T12:00:00").toLocaleDateString("en-US", options);
}

function story(item) {
  const article = element("article", "story");
  article.id = item.id;
  const when = element("div", "when");
  const time = element("time", "", day(item.date, { month: "short", day: "numeric" }));
  time.dateTime = item.date;
  const tag = element("span", "tag", labels[item.section]);
  tag.dataset.section = item.section;
  when.append(time, tag);
  if (item.big) when.append(element("span", "big", "Big one"));

  const body = element("div", "body");
  const angle = element("p", "angle");
  angle.append(element("b", "", "Why it matters for you"), item.angle);
  const sources = element("p", "sources", "Sources: ");
  item.sources.forEach((source, index) => {
    if (index) sources.append(" · ");
    sources.append(link(source.url, source.label));
  });
  body.append(element("h2", "", item.headline), element("p", "summary", item.summary), angle, sources);
  article.append(when, body);
  return article;
}

function render() {
  const term = state.term.trim().toLowerCase();
  const matches = data.stories.filter((item) =>
    (state.section === "all" || item.section === state.section) &&
    (!term || [item.headline, item.summary, item.angle, labels[item.section]].join(" ").toLowerCase().includes(term)));
  $("#stories").replaceChildren(...matches.map(story));
  $("#count").textContent = matches.length
    ? matches.length + (matches.length === 1 ? " story" : " stories")
    : "No stories match. Try another search or section.";
  for (const button of $("#filters").children) button.setAttribute("aria-pressed", String(button.dataset.id === state.section));
}

// A link to a story first clears the filters, so the story is on the page to scroll to.
function showAll() {
  state.section = "all";
  state.term = input.value = "";
  render();
}

function storyLink(id, text) {
  const anchor = link("#" + id, text);
  anchor.addEventListener("click", showAll);
  return anchor;
}

function setup() {
  labels = Object.fromEntries(data.sections.map((section) => [section.id, section.label]));
  data.stories.sort((a, b) => b.date.localeCompare(a.date));
  const headlines = Object.fromEntries(data.stories.map((item) => [item.id, item.headline]));

  const short = { month: "short", day: "numeric" };
  $("#stamp").textContent = "Covers " + day(data.window.from, short) + " to " +
    day(data.window.to, { ...short, year: "numeric" }) + " · Updated " +
    day(data.updated, { month: "long", day: "numeric", year: "numeric" }) + " · " + data.stories.length + " stories";

  $("#brief").replaceChildren(...data.takeaways.map((takeaway) => {
    const item = element("li");
    item.append(storyLink(takeaway.story, takeaway.text));
    return item;
  }));

  for (const section of [{ id: "all", label: "All" }, ...data.sections]) {
    const button = element("button", "", section.label);
    button.type = "button";
    button.dataset.id = section.id;
    button.onclick = () => { state.section = section.id; render(); };
    $("#filters").append(button);
  }
  input.addEventListener("input", () => { state.term = input.value; render(); });

  $("#skills").replaceChildren(...data.skills.map((skill) => {
    const card = element("div", "skill");
    card.append(element("h3", "", skill.name), element("p", "", skill.why));
    skill.stories.forEach((id, index) => {
      if (index) card.append(element("br"));
      card.append(storyLink(id, "Read: " + headlines[id]));
    });
    return card;
  }));

  const [before, after] = data.method.split("{skill}");
  $("#method-text").replaceChildren(before, link(data.skill.url, data.skill.label), after);

  render();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

// The live list comes straight from Hacker News' public search API on every visit.
async function live() {
  const since = Math.floor(Date.now() / 1000) - 7 * 86400;
  const url = "https://hn.algolia.com/api/v1/search?query=AI&tags=story&hitsPerPage=80&numericFilters=" +
    encodeURIComponent("created_at_i>" + since + ",points>40");
  const response = await fetch(url);
  if (!response.ok) return;
  const { hits } = await response.json();
  const aboutAI = /\b(AI|LLMs?|GPT[\w.-]*|Claude|Gemini|OpenAI|Anthropic|agents?|agentic|Nvidia|DeepSeek|Qwen|Copilot|Codex|Cursor|MCP|models?)\b/i;
  const top = hits.filter((hit) => hit.title && aboutAI.test(hit.title)).sort((a, b) => b.points - a.points).slice(0, 8);
  if (!top.length) return;
  $("#hn").replaceChildren(...top.map((hit) => {
    const discussion = "https://news.ycombinator.com/item?id=" + hit.objectID;
    const item = element("li");
    const title = element("div");
    title.append(link(hit.url || discussion, hit.title));
    if (hit.url) title.append(element("span", "host", new URL(hit.url).hostname.replace(/^www\./, "")));
    const meta = element("span", "hn-meta", hit.points + " points · ");
    meta.append(link(discussion, hit.num_comments + " comments"));
    item.append(title, meta);
    return item;
  }));
  $("#live").hidden = false;
}

fetch("news.json")
  .then((response) => {
    if (!response.ok) throw new Error("News unavailable");
    return response.json();
  })
  .then((json) => { data = json; setup(); })
  .catch(() => { $("#stamp").textContent = "The stories could not load. Refresh to try again."; });

live().catch(() => {});
