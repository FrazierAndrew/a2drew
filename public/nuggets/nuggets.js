(() => {
  const nuggets = window.NUGGETS || [];
  const LABELS = { excerpt: "Writing", quote: "Quote", link: "Link", document: "Document" };
  const list = document.getElementById("nuggets");
  const filters = document.getElementById("filters");
  let filter = "all";

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value == null || value === false) continue;
      if (key === "class") node.className = value;
      else if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? "" : value);
    }
    node.append(...children.filter(Boolean));
    return node;
  };

  const domainOf = (href) => {
    try { return new URL(href, location.href).hostname.replace(/^www\./, ""); } catch { return ""; }
  };
  const isExternal = (href) => /^https?:/.test(href) && domainOf(href) !== location.hostname;
  const linkAttrs = (href) => (isExternal(href) ? { href, target: "_blank", rel: "noopener noreferrer" } : { href });
  const formatDate = (iso) =>
    new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  function excerpt(nugget, number) {
    const [lede, ...rest] = nugget.paragraphs || [];
    const parts = [el("p", { class: "lede", text: lede })];
    if (rest.length) {
      const restId = `nugget-${number}-rest`;
      const more = el("div", { class: "rest", id: restId, hidden: true }, ...rest.map((text) => el("p", { text })));
      const closedLabel = `Read the rest · ${rest.length} more ${rest.length === 1 ? "paragraph" : "paragraphs"}`;
      const toggle = el("button", {
        class: "toggle", type: "button", "aria-expanded": "false", "aria-controls": restId, text: closedLabel,
        onclick: () => {
          const open = more.hidden;
          more.hidden = !open;
          toggle.setAttribute("aria-expanded", String(open));
          toggle.textContent = open ? "Show less" : closedLabel;
        },
      });
      parts.push(more, toggle);
    }
    if (nugget.source) {
      parts.push(el("p", { class: "source" }, "From ", nugget.href ? el("a", { ...linkAttrs(nugget.href), text: nugget.source }) : nugget.source));
    }
    return parts;
  }

  function quote(nugget) {
    return [el("figure", { class: "quote" }, el("blockquote", { text: nugget.text }), nugget.by && el("figcaption", { text: nugget.by }))];
  }

  function destination(nugget) {
    const isDocument = nugget.type === "document";
    const kind = nugget.kind || "File";
    const detail = isDocument ? [kind, nugget.pages && `${nugget.pages} pages`].filter(Boolean).join(" · ") : domainOf(nugget.href);
    return [el("a", { class: `destination ${isDocument ? "is-document" : "is-link"}`, ...linkAttrs(nugget.href) },
      el("span", { class: "glyph", "aria-hidden": "true", text: isDocument ? kind.slice(0, 4) : "↗" }),
      el("span", { class: "destination-text" },
        el("strong", { text: isDocument ? "Open the document" : "Go to the page" }),
        el("span", { text: detail })))];
  }

  function card(nugget, number) {
    const titleId = `nugget-${number}-title`;
    const body = { excerpt, quote, link: destination, document: destination }[nugget.type] || (() => []);
    return el("article", { class: `nugget nugget-${nugget.type}`, id: `n${number}`, "aria-labelledby": titleId },
      el("div", { class: "meta" },
        el("a", { class: "number", href: `#n${number}`, text: `№ ${String(number).padStart(2, "0")}` }),
        el("span", { class: "type", text: LABELS[nugget.type] || nugget.type }),
        el("time", { datetime: nugget.added, text: formatDate(nugget.added) })),
      el("div", { class: "body" },
        el("h2", { id: titleId, text: nugget.title }),
        nugget.note && el("p", { class: "note", text: nugget.note }),
        ...body(nugget, number)));
  }

  function render() {
    list.replaceChildren(...nuggets
      .map((nugget, index) => ({ nugget, number: nuggets.length - index }))
      .filter(({ nugget }) => filter === "all" || nugget.type === filter)
      .map(({ nugget, number }) => card(nugget, number)));
    for (const button of filters.querySelectorAll("button")) button.setAttribute("aria-pressed", String(button.dataset.type === filter));
  }

  const types = [...new Set(nuggets.map((nugget) => nugget.type))];
  if (types.length > 1) {
    filters.hidden = false;
    filters.append(...["all", ...types].map((type) =>
      el("button", { type: "button", "data-type": type, text: type === "all" ? "All" : LABELS[type] || type, onclick: () => { filter = type; render(); } })));
  }

  document.getElementById("stamp").textContent = `${nuggets.length} kept`;
  render();
})();
