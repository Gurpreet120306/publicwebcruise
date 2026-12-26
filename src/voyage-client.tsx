"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { scenes } from "./content";

function WheelIcon() {
  return <svg viewBox="1328 36 28 28" fill="none" aria-hidden="true">
    <path d="M1350.1 50C1350.1 54.4735 1346.47 58.1 1342 58.1C1337.53 58.1 1333.9 54.4735 1333.9 50C1333.9 45.5265 1337.53 41.9 1342 41.9C1346.47 41.9 1350.1 45.5265 1350.1 50Z" />
    <path d="M1344.02 50C1344.02 51.1184 1343.12 52.025 1342 52.025C1340.88 52.025 1339.97 51.1184 1339.97 50C1339.97 48.8816 1340.88 47.975 1342 47.975C1343.12 47.975 1344.02 48.8816 1344.02 50Z" />
    <path d="M1342 38.4286V47.5893M1342 52.4107V61.5714M1330.43 50H1339.59M1344.41 50H1353.57M1333.8 41.8036L1340.26 48.2643M1343.74 51.7357L1350.2 58.1964M1350.2 41.8036L1343.74 48.2643M1340.26 51.7357L1333.8 58.1964" />
  </svg>;
}

export function VoyageControls() {
  const button = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  const swipe = useRef<{ x: number; y: number; active: boolean } | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("island");

  useEffect(() => {
    const elements = [...document.querySelectorAll<HTMLElement>("[data-scene]")];
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = "";
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const maximum = document.documentElement.scrollHeight - height;
      document.documentElement.style.setProperty("--progress", String(maximum > 0 ? scrollY / maximum : 0));
      let current = elements[0];
      for (const scene of elements) {
        const rect = scene.getBoundingClientRect();
        if (rect.top <= height * .45) current = scene;
        if (rect.bottom > 0 && rect.top < height && !motion.matches) {
          const offset = Math.max(-1, Math.min(1, rect.top / height));
          scene.style.setProperty("--travel", `${offset * -26}px`);
          scene.style.setProperty("--zoom", String(1.035 + Math.abs(offset) * .045));
        }
      }
      if (current && current.id !== previous) {
        previous = current.id;
        setActive(current.id);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const pictures = document.querySelectorAll<HTMLPictureElement>("picture[data-deferred]");
    const loadPicture = (picture: HTMLPictureElement) => {
      const source = picture.querySelector("source");
      const image = picture.querySelector("img");
      if (source?.dataset.srcset) source.srcset = source.dataset.srcset;
      if (image?.dataset.src) image.src = image.dataset.src;
      delete picture.dataset.deferred;
    };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < .01) continue;
        loadPicture(entry.target as HTMLPictureElement);
        observer?.unobserve(entry.target);
      }
    }, { threshold: [.01] });
    pictures.forEach(picture => {
      if (observer) observer.observe(picture);
      else loadPicture(picture);
    });
    update();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const outside = (event: globalThis.PointerEvent) => {
      const target = event.target;
      if (target instanceof Node && !nav.current?.contains(target) && !button.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);

  const destinationAt = (event: PointerEvent<HTMLElement>) => {
    const link = document.elementFromPoint(event.clientX, event.clientY)?.closest<HTMLAnchorElement>("a");
    return link && nav.current?.contains(link) ? link : null;
  };

  return <>
    <button ref={button} className="wheel" type="button" aria-label={open ? "Close journey navigation" : "Open journey navigation"} aria-expanded={open} aria-controls="journey" onClick={() => setOpen(!open)}><WheelIcon /></button>
    <nav ref={nav} hidden={!open} id="journey" className="journey glass" aria-label="Journey destinations"
      onPointerDown={event => {
        if (event.pointerType === "touch" && destinationAt(event)) {
          swipe.current = { x: event.clientX, y: event.clientY, active: false };
          event.currentTarget.setPointerCapture(event.pointerId);
        }
      }}
      onPointerMove={event => {
        const gesture = swipe.current;
        if (!gesture) return;
        if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 8) gesture.active = true;
        nav.current?.querySelector("[data-gesture]")?.removeAttribute("data-gesture");
        if (gesture.active) destinationAt(event)?.setAttribute("data-gesture", "");
      }}
      onPointerUp={event => {
        if (swipe.current) destinationAt(event)?.click();
        swipe.current = null;
        nav.current?.querySelector("[data-gesture]")?.removeAttribute("data-gesture");
      }}
      onPointerCancel={() => {
        swipe.current = null;
        nav.current?.querySelector("[data-gesture]")?.removeAttribute("data-gesture");
      }}>
      <header><p className="eyebrow">Voyage index / 20 waypoints</p><h2>Choose your destination</h2></header>
      <div className="journey-groups">
        {([
          ["Outbound", scenes.slice(0, 4)],
          ["Aboard the galleon", scenes.slice(4, 18)],
          ["Back to shore", scenes.slice(18)],
        ] as const).map(([group, destinations], index) => <section key={group} className={index === 1 ? "aboard" : undefined} aria-label={group}>
          <h3>{group}</h3>
          <ul>{destinations.map(([id, label]) => <li key={id}><a href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => {
            setOpen(false);
            requestAnimationFrame(() => document.getElementById(id)?.focus({ preventScroll: true }));
          }}>{label}</a></li>)}</ul>
        </section>)}
      </div>
    </nav>
    <div className="track" aria-hidden="true"><svg viewBox="0 0 28 24"><path d="M14 1v14m0-14L6 12h8m2-8 7 8h-7M2 16h24l-5 6H8z" /></svg></div>
  </>;
}

export function Loading() {
  useEffect(() => {
    const curtain = document.getElementById("loading");
    const artwork = document.querySelector<HTMLImageElement>("#island .art img");
    let timeout = 0;
    let fallback = 0;
    let frame = 0;
    const dismiss = () => {
      clearTimeout(fallback);
      curtain?.classList.remove("is-loading");
    };
    if (!artwork?.complete && !location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      frame = requestAnimationFrame(() => curtain?.classList.add("is-loading"));
      artwork?.addEventListener("load", dismiss, { once: true });
      artwork?.addEventListener("error", dismiss, { once: true });
      fallback = window.setTimeout(dismiss, 850);
      timeout = window.setTimeout(() => { if (artwork?.complete) dismiss(); }, 100);
    }
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timeout);
      clearTimeout(fallback);
      artwork?.removeEventListener("load", dismiss);
      artwork?.removeEventListener("error", dismiss);
    };
  }, []);
  return <div id="loading" className="loading" aria-hidden="true"><Image unoptimized src="/assets/webcruise-logo.webp" width="180" height="134" alt="" /></div>;
}

export function Tagline() {
  const [alternate, setAlternate] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!motion.matches && !document.hidden) setAlternate(value => !value);
    }, 8500);
    return () => clearInterval(timer);
  }, []);
  return <h1><span className="sr-only">Navigate Beyond Ordinary.</span><span aria-hidden="true" key={String(alternate)} className={alternate ? "tagline alternate" : "tagline"}>{alternate ? <>Beyond Websites.<br />Beyond<br />Expectations.</> : <>Navigate<br />Beyond<br />Ordinary.</>}</span></h1>;
}

export function Workshop() {
  const [filter, setFilter] = useState("All");
  const [compact, setCompact] = useState(false);
  const examples = [["Design", "Responsive layouts"], ["Development", "Accessible interactions"], ["Development", "Connected content"]];
  return <div className="workshop">
    <label>Filter examples <select value={filter} onChange={event => setFilter(event.target.value)}><option>All</option><option>Design</option><option>Development</option></select></label>
    <button type="button" className="water" aria-pressed={compact} onClick={() => setCompact(!compact)}>Compact preview</button>
    <ul className={compact ? "examples compact" : "examples"} aria-label="Filtered examples">{examples.filter(([category]) => filter === "All" || filter === category).map(([category, label]) => <li key={label}><small>{category}</small>{label}</li>)}</ul>
  </div>;
}
