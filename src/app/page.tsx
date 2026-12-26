import Image from "next/image";
import { contacts, faqs, founders, links, processSteps, scenes, services } from "../content";
import { Loading, Tagline, VoyageControls, Workshop } from "../voyage-client";
import { Atmosphere } from "../atmosphere";

function Logo() {
  return <Image unoptimized src="/assets/webcruise-logo.webp" width="78" height="58" alt="WebCruise" />;
}

function ContactLinks({ footer = false }: { footer?: boolean }) {
  return <ul className="contact-links">{(footer ? [...contacts, ...links] : contacts).map(({ label, href }) => <li key={label}>
    {href ? <a className="water" href={href}>{label}</a> : <span className="water unavailable" aria-disabled="true">{label} <small>Coming soon</small></span>}
  </li>)}</ul>;
}

function SceneContent({ id }: { id: string }) {
  switch (id) {
    case "island":
      return <div className="actions"><a className="water" href="#communication-room">Start Your Voyage</a><a className="water" href="#treasure-room">Explore Our Work</a></div>;
    case "main-deck":
      return <a className="water" href="#communication-room">Start Your Voyage</a>;
    case "captains-cabin":
      return <ul className="chips"><li>Care in the details</li><li>Build for people</li><li>Keep communicating</li></ul>;
    case "crew-quarters":
      return <ul className="cards">{founders.map(({ name, role, bio, photo }) => <li key={name}>{photo && <Image unoptimized src={photo} width="96" height="96" alt="" loading="lazy" />}<h3>{name}</h3><p>{role}</p>{bio && <p>{bio}</p>}</li>)}</ul>;
    case "cargo-hold":
      return <ul className="cards service-grid">{services.map(([name, description]) => <li key={name}><h3>{name}</h3><p>{description}</p></li>)}</ul>;
    case "treasure-room":
      return <article className="project"><h3>BriefReady</h3><p>Live demonstration</p><a className="water" href="/work/briefready">Project preview</a> <a className="water" href="https://briefready.thecruisers.cv">Visit BriefReady <span aria-hidden="true">↗</span></a></article>;
    case "ship-workshop":
      return <Workshop />;
    case "engine-room":
      return <ul className="chips">{["HTML & CSS", "TypeScript", "React", "Next.js", "API integrations", "CMS", "Deployment"].map(item => <li key={item}>{item}</li>)}</ul>;
    case "navigation-room":
      return <ol className="steps">{processSteps.map(step => <li key={step}>{step}</li>)}</ol>;
    case "trading-room":
      return <a className="water" href="#communication-room">Discuss your project</a>;
    case "captains-log":
      return <details><summary>Designing for a readable web</summary><p>Start with semantic content. A solid document structure helps readers find what they need even when artwork or animation is unavailable.</p></details>;
    case "map-room":
      return <div className="faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
    case "communication-room":
      return <ContactLinks />;
    default:
      return null;
  }
}

const transits = new Set(["ocean", "approach", "boarding", "return", "docking"]);

export default function Home() {
  return <>
    <a className="skip" href="#island">Skip to content</a>
    <header className="masthead"><a className="brand" href="#island" aria-label="WebCruise home"><Logo /></a><VoyageControls /></header>
    <Loading />
    <Atmosphere />
    <main>
      {scenes.map(([id, label, heading, description], index) => {
        const image = ({ return: "03", docking: "01" } as Record<string, string>)[id] ?? String(index + 1).padStart(2, "0");
        const exterior = index < 5 || index === 14 || index > 17;
        return <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-title`} data-scene className={`scene ${exterior ? "exterior" : ""} ${transits.has(id) ? "passage" : ""}`}>
          <div className="art" aria-hidden="true">
            <picture data-coast={id === "island" || id === "docking" ? "" : undefined} data-deferred={index > 0 ? "" : undefined}>
              <source media="(max-width: 768px)" srcSet={index === 0 ? `/assets/${image}-768.webp` : undefined} data-srcset={index > 0 ? `/assets/${image}-768.webp` : undefined} />
              <img src={index === 0 ? `/assets/${image}-1536.webp` : undefined} data-src={index > 0 ? `/assets/${image}-1536.webp` : undefined} alt="" width="1536" height="1024" decoding={index === 0 ? "auto" : "async"} fetchPriority={index === 0 ? "high" : "auto"} />
            </picture>
            {index > 0 && <noscript><picture>
              <source media="(max-width: 768px)" srcSet={`/assets/${image}-768.webp`} />
              <img src={`/assets/${image}-1536.webp`} width="1536" height="1024" alt="" loading="lazy" />
            </picture></noscript>}
          </div>
          <div className="shade" aria-hidden="true" />
          <div className="scene-inner">
            <div className={`content ${index > 4 && !transits.has(id) ? "glass" : ""}`}>
              <p className="eyebrow">{index === 0 ? "Landfall / The WebCruise Voyage" : heading === label ? `Aboard the galleon / ${String(index - 3).padStart(2, "0")}` : label}</p>
              {index === 0 ? <div id="island-title"><Tagline /></div> : <h2 id={`${id}-title`}>{heading}</h2>}
              <p className="intro">{description}</p>
              <SceneContent id={id} />
            </div>
          </div>
          {id !== "docking" && <div className="landfall-bar">
            <span>{String(index + 1).padStart(2, "0")} / 20 <span className="landfall-name">{label}</span></span>
            <div className="waypoint-links">
              {index > 0 && <a href={`#${scenes[index - 1][0]}`} aria-label={`Previous: ${scenes[index - 1][1]}`}>← <span className="landfall-name">Previous</span></a>}
              <a href={`#${scenes[index + 1][0]}`} aria-label={`Continue to ${scenes[index + 1][1]}`}>{index === 0 ? "Scroll to explore" : "Continue"} <span aria-hidden="true">↓</span></a>
            </div>
          </div>}
          {id === "docking" && <footer className="glass footer">
            <a href="#island"><Logo /></a>
            <ContactLinks footer />
            <nav aria-label="Footer"><a href="#cargo-hold">Services</a><a href="#treasure-room">Work</a><a href="#communication-room">Contact</a></nav>
            <small>© {new Date().getFullYear()} WebCruise</small>
          </footer>}
        </section>;
      })}
    </main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "WebCruise",
      description: "Creative full-stack website development agency",
    }) }} />
  </>;
}
