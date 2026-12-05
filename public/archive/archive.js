const shelf = document.querySelector("#shelf");
const filters = document.querySelector("#filters");
const input = document.querySelector("input");
const count = document.querySelector("#count");
let documents = [];
let collection = "All";

function element(tag, className, text) {
  const node = document.createElement(tag);
  node.className = className;
  if (text) node.textContent = text;
  return node;
}

function card(doc) {
  const item = element("div", "item");
  const link = element("a", "card");
  link.href = "files/" + encodeURIComponent(doc.name);
  const mount = element("div", "mount");
  mount.dataset.collection = doc.collection;
  if (doc.cover) {
    const image = element("img", "cover");
    image.src = "covers/" + encodeURIComponent(doc.cover);
    image.alt = "";
    mount.append(image);
  } else {
    mount.append(element("span", "paper", doc.type));
  }
  link.append(mount, element("span", "subject", doc.collection),
    element("h2", "", doc.title), element("span", "meta", [doc.type, doc.pages && doc.pages + " pages"].filter(Boolean).join(" · ")));
  item.append(link);
  if (window.Rating) item.insertAdjacentHTML("beforeend", window.Rating.html("archive:" + doc.name, doc.title));
  return item;
}

function render() {
  const term = input.value.trim().toLowerCase();
  const matches = documents.filter(doc =>
    (collection === "All" || doc.collection === collection) &&
    [doc.title, doc.name, doc.collection].some(value => value.toLowerCase().includes(term)));
  shelf.replaceChildren(...matches.map(card));
  count.textContent = matches.length ? matches.length + (matches.length === 1 ? " document" : " documents") : "No documents match. Try another search or collection.";
  for (const button of filters.children) button.setAttribute("aria-pressed", String(button.textContent === collection));
}

async function load() {
  const response = await fetch("index.json");
  if (!response.ok) throw new Error("Index unavailable");
  documents = await response.json();
  for (const name of ["All", ...new Set(documents.map(doc => doc.collection).sort())]) {
    const button = element("button", "", name);
    button.onclick = () => { collection = name; render(); };
    filters.append(button);
  }
  input.addEventListener("input", render);
  render();
}
load().catch(() => { count.textContent = "The collection could not load. Refresh to try again."; });
