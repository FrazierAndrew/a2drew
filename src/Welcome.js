import { useEffect, useState } from "react";
import "./Welcome.css";

const email = "a2drewfrazier@gmail.com";
const mailto = "mailto:" + email + "?subject=About%20my%20business%20website";
const issues = [
  ["Your website", "Is the phone number buried on mobile? I can bring it up front, make it tap-to-call and check that your contact form delivers messages.",
    "M3 5h26v22H3z M3 11h26 M7 8h.3 M11 8h.3 M16 15l10 5-5 1-2 5z"],
  ["Online booking", "Does “Book now” drop people on a generic page? I can link directly to the right service and test the steps through confirmation.",
    "M4 6h24v23H4z M4 13h24 M10 3v6 M22 3v6 M11 21l3 3 7-7"],
  ["Business listings", "Different hours on Google and your site? I can compare your listings, flag outdated details and help correct hours, phone numbers and links.",
    "M16 30S5 19 5 12a11 11 0 0 1 22 0c0 7-11 18-11 18z M20 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0"]
];

function Contact() {
  const [label, setLabel] = useState("Copy email");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied!");
    } catch {
      setLabel("Select the address to copy it");
    }
  }
  return <div className="contact">
    <a className="cta" href={mailto}>Email Andrew <span aria-hidden="true">↗</span></a>
    <button type="button" onClick={copy} aria-live="polite">{label}</button>
  </div>;
}

export default function Welcome() {
  useEffect(() => {
    document.title = "Andrew Frazier — Website help for small businesses";
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);
  return <div className="welcome">
    <header>
      <a className="identity" href="/"><img src="/headshot.jpg" alt="" width="46" height="46"/>Andrew Frazier</a>
      <nav aria-label="Main"><a href="#help">How I can help</a><a href="#about">About me</a><a href="#reply">Get in touch ↘</a></nav>
    </header>
    <main>
      <section className="intro">
        <div>
          <p className="kicker">Small business website help</p>
          <h1>Make it easy to<br/><em>book with you.</em></h1>
          <p>Hi, I’m Andrew, a software engineer. I help small business owners fix the little things that get in the way of a call, a booking or a visit.</p>
          <p className="note">Got my email? Just hit reply, or start a new message.</p>
          <Contact/>
        </div>
        <img className="mascot" src="/post.svg" alt="" width="440" height="410"/>
      </section>
      <section id="help">
        <h2>How I can help</h2>
        <div className="issues">{issues.map(([title, description, path]) =>
          <article key={title}>
            <svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true"><path d={path}/></svg>
            <h3>{title}</h3><p>{description}</p>
          </article>)}</div>
      </section>
      <section id="about" className="split">
        <h2>A bit about me</h2>
        <div><p>I taught coding at UW and wrote software at Microsoft. These days I also <a href="https://open.spotify.com/artist/6Jsvb6OyiHyz2kCTWmnz9O">make music</a> and build things for fun.</p>
        <p>One personal project is the <a href="/trails/">Heber Trail Atlas</a>. You can search for runs, compare elevation profiles and find the trailhead on a map.</p>
        <div className="links"><a href="/Andrew_Resume.pdf">Résumé ↗</a><a href="https://github.com/FrazierAndrew">GitHub ↗</a><a href="/?version=previous#work">All projects ↗</a></div></div>
      </section>
      <section className="split" id="reply">
        <h2>Send me a link.</h2>
        <div><p>Reply to my email with the page or listing and what you want customers to do there. A sentence is plenty.</p>
        <a className="address" href={mailto}>{email}</a><Contact/></div>
      </section>
    </main>
    <footer><strong>Andrew Frazier</strong><a href="/?version=previous#ball">Play with the ball</a><a href="/?version=previous#site">Previous version ↗</a></footer>
  </div>;
}
