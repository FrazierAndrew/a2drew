// 1–10 rating slider shared by Archive and Manual. Ratings live in this browser's localStorage.
// Value 0 means "not rated": the handle waits just left of a grey bar. Sliding onto the bar
// colors it from red (1) to green (10).
(() => {
  const KEY = "a2drew.ratings";
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  const label = v => (v ? v + "/10" : "Rate");
  const spoken = v => (v ? v + " out of 10" : "Not rated");
  const vars = v => "--fill:" + (v ? (v - 1) / 9 : 0) + ";--hue:" + (v ? Math.round(((v - 1) / 9) * 120) : 0);

  function html(id, title) {
    const v = Number(load()[id]) || 0;
    return '<div class="rating' + (v ? " rated" : "") + '" style="' + vars(v) + '">' +
      '<div class="rating-track"><input type="range" min="0" max="10" step="1" value="' + v + '" data-rating="' + esc(id) +
      '" aria-label="' + esc("Your rating for " + title) + '" aria-valuetext="' + spoken(v) + '"></div>' +
      '<output class="rating-value" aria-hidden="true">' + label(v) + "</output></div>";
  }

  function paint(input) {
    const v = Number(input.value), box = input.closest(".rating");
    box.classList.toggle("rated", v > 0);
    box.setAttribute("style", vars(v));
    box.querySelector(".rating-value").textContent = label(v);
    input.setAttribute("aria-valuetext", spoken(v));
  }

  document.addEventListener("input", e => {
    const input = e.target;
    if (!input.matches || !input.matches("input[data-rating]")) return;
    const ratings = load(), v = Number(input.value);
    if (v) ratings[input.dataset.rating] = v; else delete ratings[input.dataset.rating];
    try { localStorage.setItem(KEY, JSON.stringify(ratings)); } catch {}
    paint(input);
  });
  window.Rating = { html };
})();
