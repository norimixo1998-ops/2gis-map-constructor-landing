"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { publicAsset } from "../../lib/public-asset";
import styles from "./TimedTabs.module.css";

export type TimedTab = {
  id: string;
  title: string;
  iconSrc: string;
  imageSrc: string;
  imageAlt: string;
  caption: string;
  imagePosition?: string;
};

export type TimedTabsProps = {
  id?: string;
  title: string;
  description?: string;
  items: TimedTab[];
  durationMs?: number;
};

function MediaCard({ item, desktop = false }: { item: TimedTab; desktop?: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!desktop || !cardRef.current || !captionRef.current) return;
    const card = cardRef.current;
    const caption = captionRef.current;
    const updateHeight = () => {
      const captionHeight = caption.getBoundingClientRect().height;
      card.style.minHeight = captionHeight ? `${Math.ceil(captionHeight / 0.4)}px` : "";
    };
    const observer = new ResizeObserver(updateHeight);
    observer.observe(caption);
    updateHeight();
    return () => observer.disconnect();
  }, [desktop, item.caption]);

  return <div ref={cardRef} className={styles.mediaCard}>
    <div className={styles.imageSlot}>
      <img key={item.id} src={publicAsset(item.imageSrc)} alt={item.imageAlt} decoding="async" style={{ objectPosition: item.imagePosition ?? "center" }} />
    </div>
    <p key={item.id} ref={captionRef} className={styles.caption}>{item.caption}</p>
  </div>;
}

export function TimedTabs({ id = "timed-tabs", title, description, items, durationMs = 7000 }: TimedTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const elapsed = useRef(0);
  const progressRef = useRef<HTMLSpanElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const safeDuration = Math.max(durationMs, 1000);
  const paused = hovered || focused || !visible || reducedMotion;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (paused || items.length < 2) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      elapsed.current += now - previous;
      previous = now;
      if (elapsed.current >= safeDuration) {
        elapsed.current = 0;
        setActiveIndex((index) => (index + 1) % items.length);
      } else {
        progressRef.current?.style.setProperty("--progress", `${elapsed.current / safeDuration * 100}%`);
      }
    }, 50);
    return () => window.clearInterval(timer);
  }, [paused, safeDuration, items.length]);

  useEffect(() => {
    if (!visible || items.length < 2) return;
    const next = items[(activeIndex + 1) % items.length];
    const image = new Image();
    image.src = publicAsset(next.imageSrc);
    void image.decode().catch(() => {});
  }, [activeIndex, items, visible]);

  if (items.length < 5 || items.length > 6) return null;
  const selected = items[activeIndex] ?? items[0];
  const select = (index: number) => {
    elapsed.current = 0;
    progressRef.current?.style.setProperty("--progress", "0%");
    setActiveIndex(index);
  };

  return <section ref={sectionRef} id={id} className={styles.section} aria-labelledby={`${id}-title`}
    onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
    onFocusCapture={(event) => setFocused(event.target.matches(":focus-visible"))}
    onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
    <div className={styles.heading}>
      <h2 id={`${id}-title`}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
    <div className={styles.content}>
      <div className={styles.tabs} role="group" aria-label="Этапы демонстрации">
        {items.map((item, index) => <div className={styles.tabGroup} key={item.id}>
          <button type="button" className={`${styles.tab} ${index === activeIndex ? styles.active : ""}`}
            aria-expanded={index === activeIndex}
            onClick={() => select(index)}>
            <span className={styles.icon}><img src={publicAsset(item.iconSrc)} alt="" /></span>
            <span className={styles.tabTitle}>{item.title}</span>
            {index === activeIndex && <span ref={progressRef} className={styles.progress} style={{ "--progress": "0%" } as CSSProperties} aria-hidden="true" />}
          </button>
          <div className={`${styles.mobileMedia} ${index === activeIndex ? styles.mobileMediaActive : ""}`} aria-hidden={index !== activeIndex}>
            <div className={styles.mobileMediaInner}><MediaCard item={item} /></div>
          </div>
        </div>)}
      </div>
      <div className={styles.desktopMedia} aria-live="off"><MediaCard item={selected} desktop /></div>
    </div>
  </section>;
}
