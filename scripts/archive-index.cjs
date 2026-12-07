const fs = require("node:fs");
const path = require("node:path");
const archive = path.resolve(__dirname, "../public/archive");
const details = JSON.parse(fs.readFileSync(path.join(archive, "details.json"), "utf8"));
const files = fs.readdirSync(path.join(archive, "files"), { withFileTypes: true })
  .filter(entry => entry.isFile() && !entry.name.startsWith("."))
  .map(({ name }) => {
    const parsed = path.parse(name);
    const cover = parsed.name + ".jpg";
    return {
      name,
      title: parsed.name.replace(/[_-]/g, " "),
      collection: "Documents",
      ...details[name],
      type: parsed.ext.slice(1).toUpperCase() || "FILE",
      cover: fs.existsSync(path.join(archive, "covers", cover)) ? cover : null,
    };
  }).sort((a, b) => (a.rank ?? Infinity) - (b.rank ?? Infinity) || a.title.localeCompare(b.title, "en"));
fs.writeFileSync(path.join(archive, "index.json"), JSON.stringify(files, null, 2) + "\n");
