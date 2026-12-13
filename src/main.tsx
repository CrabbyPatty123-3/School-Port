import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import Markdown from "react-markdown";
import {
  ArrowDown,
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Plane,
  Maximize2,
  ZoomIn,
  ZoomOut,
  X,
  Menu,
} from "lucide-react";
import "@fontsource-variable/inter/index.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./style.css";
import { days, clean, type Photo } from "./content";
import photos from "./photos.json";
import intro from "../content/introduction.md?raw";
import reflection from "../content/reflection.md?raw";

const name = "Charles Dowie T. Calunod";
function Picture({
  id,
  eager = false,
  full = false,
}: {
  id: Photo;
  eager?: boolean;
  full?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return <p role="status">Photo unavailable — {photos[id]}</p>;
  const cert = id === "certificateTour",
    w = cert ? 2048 : 1536,
    path = "/photos/" + id + "-";
  return (
    <img
      onError={() => setFailed(true)}
      src={path + w + ".webp"}
      width={w}
      height={cert ? 1536 : 2048}
      srcSet={
        full
          ? undefined
          : path + "640.webp 640w, " + path + w + ".webp " + w + "w"
      }
      sizes={eager ? "100vw" : "(max-width:760px) 100vw, 570px"}
      loading={eager || full ? "eager" : "lazy"}
      alt={photos[id]}
    />
  );
}
function Stamp() {
  return (
    <div className="stamp" aria-hidden="true">
      <svg viewBox="0 0 180 112">
        <g stroke="currentColor" fill="none">
          <circle cx="125" cy="56" r="51" strokeWidth="2" />
          <circle cx="125" cy="56" r="33" />
          {[41, 49, 57, 65].map((y) => (
            <path key={y} d={"M1 " + y + " q12 -8 25 0 t25 0 t25 0 t23 0"} />
          ))}
        </g>
        <defs>
          <path id="arc" d="M87 56a38 38 0 0 1 76 0" />
          <path id="bottom" d="M80 56a45 45 0 0 0 90 0" />
        </defs>
        <g
          fill="currentColor"
          fontSize="10"
          letterSpacing="3"
          textAnchor="middle"
        >
          <text>
            <textPath href="#arc" startOffset="50%">
              CEBU
            </textPath>
          </text>
          <text>
            <textPath href="#bottom" startOffset="50%">
              PHILIPPINES
            </textPath>
          </text>
        </g>
        <Plane x="107" y="38" width="36" height="36" strokeWidth="1.3" />
      </svg>
    </div>
  );
}
function Header() {
  const [open, toggle] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          toggle(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="bar">
        <a className="brand" href="#home" onClick={() => toggle(false)}>
          <BookOpen strokeWidth={1.5} size={27} />
          {name}
        </a>
        <button
          className="menu"
          ref={menu}
          aria-label="Navigation"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? "open" : ""}>
          {["About", "Journey", "Reflection", "Certificate"].map((n) => (
            <a
              key={n}
              href={"#" + n.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {n}
            </a>
          ))}
        </nav>
      </div>
      <div id="progress" />
    </header>
  );
}
function motion() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const progress = document.getElementById("progress")!,
    hero = document.querySelector<HTMLElement>(".sky")!;
  function update() {
    const range = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform =
      "scaleX(" +
      (range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0) +
      ")";
    hero.style.transform =
      reduce.matches || innerWidth < 760
        ? "none"
        : "translateY(" + Math.min(110, Math.max(0, scrollY * 0.18)) + "px)";
  }
  update();
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  reduce.addEventListener("change", update);
  if ("IntersectionObserver" in window && !reduce.matches) {
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("appear");
          observer.unobserve(entry.target);
        }
      }),
    );
    document
      .querySelectorAll("section, article")
      .forEach((el) => observer.observe(el));
  }
}
function Journal({
  index,
  change,
}: {
  index: number;
  change: (i: number) => void;
}) {
  const day = days[index];
  return (
    <div className="reading">
      <span className="label">{day.date}</span>
      <h2 id="dialogTitle">{day.title}</h2>
      <Picture id={day.cover} />
      {day.sections.map(({ heading, body, images }) => {
        const opening = heading === "Opening narrative",
          daily = heading === "Daily reflection";
        if (
          !body &&
          !images.length &&
          !daily &&
          heading !== "Anjo World Theme Park"
        )
          return null;
        return (
          <div key={heading}>
            {!opening && (
              <h3>
                {heading === "Other moments" && !body
                  ? "On the way home"
                  : heading}
              </h3>
            )}
            {body ? (
              <Markdown skipHtml>{body}</Markdown>
            ) : daily ? (
              <p>Daily reflection to follow.</p>
            ) : heading === "Anjo World Theme Park" ? (
              <p>
                After both company visits, the group spent the rest of the day
                at Anjo World.
              </p>
            ) : heading.startsWith("Basilica") ? (
              <p>
                Our guide shared facts about the basilica. I lit candles and
                prayed.
              </p>
            ) : null}
            <div className="frames">
              {images.map((id) => (
                <figure key={id}>
                  <Picture id={id} />
                  <figcaption>{photos[id]}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        );
      })}
      <div className="switch">
        {index > 0 && (
          <button onClick={() => change(index - 1)}>
            <ArrowLeft />
            Previous day
          </button>
        )}
        {index < 2 && (
          <button onClick={() => change(index + 1)}>
            Next day
            <ArrowRight />
          </button>
        )}
      </div>
    </div>
  );
}
function App() {
  const [zoom, setZoom] = useState(false);
  const [page, setPage] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(motion, []);
  function show(i: number, button?: HTMLButtonElement) {
    if (button) trigger.current = button;
    setZoom(false);
    setPage(i);
    const el = dialog.current!;
    if (!el.open) el.showModal();
    el.scrollTop = 0;
    close.current?.focus({ preventScroll: true });
  }
  return (
    <>
      <Header />
      <main id="home">
        <div className="hero">
          <div className="sky">
            <Picture id="firstDayFlight2" eager />
          </div>
          <div className="headline">
            <div className="label">November 25–27, 2026</div>
            <h1>
              Educational Tour
              <br />
              <i>in Cebu</i>
            </h1>
            <p>A journey beyond the classroom.</p>
          </div>
          <a className="scroll label" href="#about">
            Scroll to explore
            <ArrowDown strokeWidth={1.4} />
          </a>
          <Stamp />
        </div>
        <section id="about" className="pair wrap">
          <div className="prints">
            <Picture id="basilica4" />
            <Picture id="firstDayFlight" />
          </div>
          <div>
            <span className="label">About the tour</span>
            <h2>Beyond the classroom</h2>
            {clean(intro) ? (
              <Markdown skipHtml>{clean(intro)}</Markdown>
            ) : (
              <p>
                I’m {name}, a BS Information Technology student at Holy Cross of
                Davao College. Our ADV103 educational tour took us to Cebu to
                see how IT professionals work across different companies.
              </p>
            )}
            <p>
              For three days, we explored Cebu from our base at Bai Hotel Cebu.
            </p>
          </div>
        </section>
        <section id="journey" className="wrap">
          <span className="label">November 2026</span>
          <h2>The journey</h2>
          {days.map((day, i) => (
            <article className="pair" key={day.title}>
              <div className="cover">
                <Picture id={day.cover} />
              </div>
              <div>
                <span className="label">
                  Day 0{i + 1} &nbsp; / &nbsp; {day.date}
                </span>
                <h3>{day.title}</h3>
                <p>{day.stops}</p>
                <button
                  className="action"
                  aria-label={"Read journal for day " + (i + 1)}
                  onClick={(e) => show(i, e.currentTarget)}
                >
                  Read journal <ArrowRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </section>
        <section id="reflection">
          <span className="label">Reflection</span>
          <h2>What I take home</h2>
          {clean(reflection) ? (
            <Markdown skipHtml>{clean(reflection)}</Markdown>
          ) : (
            <p>My reflection on the three days in Cebu is still to come.</p>
          )}
        </section>
        <section id="certificate" className="pair wrap">
          <Picture id="certificateTour" />
          <div>
            <span className="label">ADV103</span>
            <h2>Certificate of completion</h2>
            <button
              className="action"
              onClick={(e) => show(3, e.currentTarget)}
            >
              View certificate <Maximize2 size={17} />
            </button>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <strong>{name}</strong>Holy Cross of Davao College{" "}
          <span>ADV103 · Instructor Keana Cirela Giron</span>
        </div>
      </footer>
      <dialog
        ref={dialog}
        aria-labelledby="dialogTitle"
        className={page === 3 ? "certificate" : ""}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="toolbar">
            <span className="label" aria-live="polite">
              {page === 3 ? "Certificate" : "Day 0" + (page + 1) + " / 03"}
            </span>
            {page === 3 && (
              <button
                aria-label={zoom ? "Zoom out" : "Zoom in"}
                style={{ marginLeft: "auto", marginRight: 10 }}
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? <ZoomOut /> : <ZoomIn />}
              </button>
            )}
            <button
              aria-label="Close"
              ref={close}
              onClick={() => dialog.current?.close()}
            >
              <X />
            </button>
          </div>
          {page === 3 ? (
            <div
              id="dialogTitle"
              className={zoom ? "sheet enlarged" : "sheet"}
              tabIndex={zoom ? 0 : undefined}
            >
              <Picture id="certificateTour" full />
            </div>
          ) : (
            <Journal key={page} index={page} change={show} />
          )}
        </div>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
