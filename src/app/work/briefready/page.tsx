import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "BriefReady | WebCruise" };

export default function BriefReady() {
  return <main className="scene project-preview">
    <div className="art" aria-hidden="true">
      <picture>
        <source media="(max-width: 768px)" srcSet="/assets/09-768.webp" />
        <img src="/assets/09-1536.webp" alt="" width="1536" height="1024" />
      </picture>
    </div>
    <div className="shade" aria-hidden="true" />
    <div className="scene-inner">
      <Link className="water" href="/#treasure-room">← Back to work</Link>
      <p className="eyebrow">Selected work / Demonstration</p>
      <h1>BriefReady</h1>
      <p className="intro">Visit the live demonstration to see the project in use.</p>
      <section className="glass project-window" aria-labelledby="project-site">
        <p id="project-site">briefready.thecruisers.cv</p>
        <h2>Approved screenshot pending</h2>
      </section>
      <a className="water" href="https://briefready.thecruisers.cv">Open live demo ↗</a>
    </div>
  </main>;
}
