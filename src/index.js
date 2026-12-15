import React from "react";
import ReactDOM from "react-dom/client";

const version = new URLSearchParams(window.location.search).get("version");
const portfolio = version === "previous" || version === "classic" ||
  (window.location.hash && !["#help", "#about", "#reply"].includes(window.location.hash));

async function start() {
  const { default: Page } = await (portfolio ? import("./Site") : import("./Welcome"));
  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode><Page /></React.StrictMode>
  );
}
start();
