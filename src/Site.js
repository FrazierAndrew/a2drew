import { lazy, Suspense, useEffect, useState } from "react";
import BallLanding from "./BallLanding";

// Load the original site, including its styles and audio, only on entry.
const OriginalSite = lazy(() => import("./OriginalSite"));
const ClassicSite = lazy(() => import("./ClassicSite"));
const isClassic = new URLSearchParams(window.location.search).get("version") === "classic";
const currentHash = () => window.location.hash;

export default function Site() {
  const [hash, setHash] = useState(currentHash);

  useEffect(() => {
    const onNavigate = () => setHash(currentHash());
    window.addEventListener("hashchange", onNavigate);
    return () => window.removeEventListener("hashchange", onNavigate);
  }, []);

  return hash ? (
    <Suspense fallback={<div className="site-loading" role="status">Loading…</div>}>
      {isClassic ? <ClassicSite /> : <OriginalSite macHacksOpen={hash === "#mac-hacks"} />}
    </Suspense>
  ) : (
    <BallLanding onEnter={() => { window.location.hash = "site"; }} />
  );
}
