"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent, type TransitionEvent } from "react";
import { publicAsset } from "../../lib/public-asset";
import styles from "./Cases.module.css";

export type CaseItem = {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt?: string;
  categories?: readonly string[];
  products?: readonly string[];
};

export type CasesProps = {
  id: string;
  title: string;
  items: readonly CaseItem[];
  allCases?: { label: string; href: string };
};

const Arrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function CaseCard({ item, clone }: { item: CaseItem; clone: boolean }) {
  return (
    <a href={item.href} className={styles.cardLink} tabIndex={clone ? -1 : undefined}>
      <div className={styles.media}>
        <img src={publicAsset(item.image)} alt={item.imageAlt ?? ""} width="640" height="320" />
        {item.products && item.products.length > 0 && (
          <div className={styles.tags} aria-label="Продукты">
            {item.products.map((product) => <span key={product}>{product}</span>)}
          </div>
        )}
      </div>
      <div className={styles.content}>
        {item.categories && item.categories.length > 0 && (
          <p className={styles.categories}>
            {item.categories.map((category, index) => (
              <span className={styles.category} key={category}>
                {index > 0 && <svg className={styles.bullet} width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><circle cx="4" cy="4" r="4" fill="currentColor" /></svg>}
                {category}
              </span>
            ))}
          </p>
        )}
        <h3>{item.title}</h3>
        <p className={styles.description}>{item.description}</p>
        <span className={styles.readMore}>Посмотреть кейс</span>
      </div>
    </a>
  );
}

function MoreCasesCard({ href, clone }: { href: string; clone: boolean }) {
  return (
    <a href={href} className={styles.moreCardLink} tabIndex={clone ? -1 : undefined}>
      <img src={publicAsset("/images/cases/cases-card-bg.webp")} alt="" width="650" height="800" />
      <span className={styles.moreCardButton}>Больше кейсов <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M9 6h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
    </a>
  );
}

function DesktopCarousel({ items }: { items: readonly CaseItem[] }) {
  const looped = items.length > 1 ? [...items, ...items, ...items] : [...items];
  const stage = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const pointerStart = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const [step, setStep] = useState(489);
  const [index, setIndex] = useState(items.length > 1 ? items.length : 0);
  const [exiting, setExiting] = useState<number | null>(null);
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);
  const [animate, setAnimate] = useState(true);

  useLayoutEffect(() => {
    const viewport = stage.current;
    if (!viewport) return;
    const measure = () => {
      const card = viewport.querySelector("li");
      if (card) setStep(card.getBoundingClientRect().width + 19);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  function move(direction: -1 | 1) {
    if (busy.current || items.length < 2) return;
    busy.current = true;
    setDirection(direction);
    setExiting(direction === 1 ? index : null);
    setIndex(index + direction);
  }

  function finish(event: TransitionEvent<HTMLLIElement>, slideIndex: number) {
    if (slideIndex !== index || event.propertyName !== (direction === -1 ? "transform" : "left")) return;
    setAnimate(false);
    setExiting(null);
    if (index === items.length - 1 || index === items.length * 2) {
      setIndex(index === items.length - 1 ? items.length * 2 - 1 : items.length);
    }
    requestAnimationFrame(() => requestAnimationFrame(() => {
      setAnimate(true);
      busy.current = false;
    }));
  }

  function pointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < 40) return;
    suppressClick.current = true;
    window.setTimeout(() => { suppressClick.current = false; }, 500);
    move(distance < 0 ? 1 : -1);
  }

  return (
    <div className={`${styles.carousel} ${styles.wideCarousel}`}>
      <div className={`${styles.trackViewport} ${styles.desktopStage}`} ref={stage} onDragStart={(event) => event.preventDefault()} onPointerDown={(event) => { pointerStart.current = event.clientX; }} onPointerUp={pointerUp} onPointerCancel={() => { pointerStart.current = null; }} onClickCapture={(event) => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
        <ul className={styles.desktopTrack} aria-label="Кейсы клиентов" tabIndex={0} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }}>
          {looped.map((item, slideIndex) => {
            const clone = slideIndex < items.length || slideIndex >= items.length * 2;
            const leaving = slideIndex === exiting;
            const offset = slideIndex - index;
            const prepared = offset === -1 && !leaving;
            return <li
              className={`${styles.card} ${styles.desktopCard} ${animate ? styles.desktopAnimated : ""} ${leaving ? styles.desktopExiting : ""} ${prepared ? styles.desktopPrepared : ""} ${offset < -1 && !leaving ? styles.desktopOffstage : ""}`}
              key={`${item.href}-${slideIndex}`}
              aria-hidden={clone}
              onTransitionEnd={(event) => finish(event, slideIndex)}
              style={{ left: `${(leaving || prepared ? 0 : offset * step)}px`, zIndex: leaving || prepared ? 1 : offset === 0 ? 3 : 2 } as CSSProperties}
            ><CaseCard item={item} clone={clone} /></li>;
          })}
        </ul>
        {items.length > 1 && <img className={styles.sliderOverlay} src={publicAsset("/images/cases/cases-slider-overlay.png")} alt="" aria-hidden="true" />}
      </div>
      {items.length > 1 && <div className={styles.controls}>
        <button type="button" onClick={() => move(-1)} aria-label="Предыдущий кейс" className={index === items.length ? styles.firstPrevious : undefined}><Arrow /></button>
        <button type="button" onClick={() => move(1)} aria-label="Следующий кейс"><Arrow /></button>
      </div>}
    </div>
  );
}

function CaseCarousel({ items, allCases, mobile }: { items: readonly CaseItem[]; allCases?: CasesProps["allCases"]; mobile: boolean }) {
  const slides: readonly (CaseItem | "more")[] = mobile && allCases ? [...items, "more"] : items;
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const pointerStart = useRef<number | null>(null);
  const suppressClick = useRef(false);
  const busy = useRef(false);
  const [step, setStep] = useState(0);
  const [index, setIndex] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useLayoutEffect(() => {
    const viewport = stage.current;
    const list = track.current;
    if (!viewport || !list) return;
    const measure = () => {
      const card = list.querySelector("li");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      setStep(card.getBoundingClientRect().width + gap);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  function move(direction: -1 | 1) {
    if (busy.current || slides.length < 2 || !step || index + direction < 0 || index + direction >= slides.length) return;
    busy.current = true;
    setTransitioning(true);
    setIndex((current) => current + direction);
  }

  function finish(event: TransitionEvent<HTMLUListElement>) {
    if (event.target !== track.current || event.propertyName !== "transform") return;
    busy.current = false;
  }

  function pointerUp(event: PointerEvent<HTMLDivElement>) {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(distance) < 40) return;
    suppressClick.current = true;
    window.setTimeout(() => { suppressClick.current = false; }, 500);
    move(distance < 0 ? 1 : -1);
  }

  return (
    <div className={`${styles.carousel} ${mobile ? styles.mobileCarousel : styles.wideCarousel}`}>
      <div className={styles.trackViewport} ref={stage} onDragStart={(event) => event.preventDefault()} onPointerDown={(event) => { pointerStart.current = event.clientX; }} onPointerUp={pointerUp} onPointerCancel={() => { pointerStart.current = null; }} onClickCapture={(event) => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
        <ul className={`${styles.track} ${transitioning ? styles.transitioning : ""}`} ref={track} onTransitionEnd={finish} onKeyDown={(event) => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); move(event.key === "ArrowRight" ? 1 : -1); } }} style={{ transform: `translate3d(${-index * step}px, 0, 0)` } as CSSProperties} tabIndex={0} aria-label="Кейсы клиентов">
          {slides.map((item, slideIndex) => {
            return <li className={`${styles.card} ${item === "more" ? styles.moreCard : ""}`} key={`${item === "more" ? "more" : item.href}-${slideIndex}`}>
              {item === "more" ? <MoreCasesCard href={allCases?.href ?? "/cases"} clone={false} /> : <CaseCard item={item} clone={false} />}
            </li>;
          })}
        </ul>
        {!mobile && slides.length > 1 && <img className={styles.sliderOverlay} src={publicAsset("/images/cases/cases-slider-overlay.png")} alt="" aria-hidden="true" />}
      </div>
      {slides.length > 1 && (
        <div className={styles.controls}>
          <button type="button" onClick={() => move(-1)} aria-label="Предыдущий кейс"><Arrow /></button>
          <button type="button" onClick={() => move(1)} aria-label="Следующий кейс"><Arrow /></button>
        </div>
      )}
    </div>
  );
}

export function Cases({ id, title, items, allCases }: CasesProps) {
  if (items.length === 0) throw new Error("Cases requires at least one item.");
  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <h2 id={`${id}-title`}>{title}</h2>
          {allCases && <a className={styles.allCases} href={allCases.href}>{allCases.label}</a>}
        </div>
        <DesktopCarousel items={items} />
        <CaseCarousel items={items} allCases={allCases} mobile />
      </div>
    </section>
  );
}
