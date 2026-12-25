"use client";

import { useRef, useState, type CSSProperties } from "react";
import { actionLinkProps } from "../../lib/action-link";
import { useCardCarousel } from "../card-carousel/useCardCarousel";
import styles from "./StartWork.module.css";

export type StartWorkItem = ({
  heading: string;
  text?: string;
} | {
  heading?: never;
  text: string;
}) & {
  action?: { label: string; href: string; target?: "_blank" | "_self" };
};

export type StartWorkProps = {
  title: string;
  eyebrow?: string;
  description?: string;
  items: StartWorkItem[];
  id?: string;
  action?: { label: string; href: string; target?: "_blank" | "_self" };
  desktopColumns?: 2 | 3 | 4;
  wideItems?: number[];
  slider?: boolean;
};

const Arrow = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M4 12h16m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function StartWork({ title, eyebrow, description, items, id = "start-work", action, desktopColumns, wideItems = [], slider = false }: StartWorkProps) {
  const carousel = useCardCarousel(styles.dragging);
  const listRef = useRef<HTMLUListElement>(null);
  const [position, setPosition] = useState(0);
  if (items.length === 0) throw new Error("StartWork requires at least one item.");

  const columns = desktopColumns ?? (items.length <= 4 ? items.length : 3);
  const sliding = slider && items.length > 1;

  function advance(direction: -1 | 1) {
    const list = listRef.current;
    const card = list?.querySelector<HTMLElement>(`li.${styles.item}`);
    if (!list || !card) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({ left: direction * (card.getBoundingClientRect().width + gap), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section className={`${styles.section} ${description ? styles.hasDescription : ""} ${sliding ? styles.desktopSlider : ""}`} id={id} aria-labelledby={`${id}-title`}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 id={`${id}-title`}>{title}</h2>
      {description ? <p className={styles.description}>{description}</p> : null}
      <ul
        ref={listRef}
        className={`${styles.list} ${carousel.isDragging ? styles.dragging : ""}`}
        style={{ "--card-columns": columns } as CSSProperties}
        tabIndex={0}
        aria-label={`${title}: ${sliding ? "горизонтальная прокрутка карточек" : "горизонтальная прокрутка карточек на узком экране"}`}
        onScroll={() => setPosition(listRef.current?.scrollLeft ?? 0)}
        onPointerDown={carousel.onPointerDown}
        onPointerMove={carousel.onPointerMove}
        onPointerUp={carousel.onPointerUp}
        onPointerCancel={carousel.onPointerCancel}
        onClickCapture={carousel.onClickCapture}
        onDragStart={carousel.onDragStart}
      >
        {items.map((item, index) => (
          <li className={`${styles.item} ${!sliding && wideItems.includes(index + 1) ? styles.wideItem : ""}`} key={`${index}-${item.heading ?? item.text}`}>
            <div className={styles.card}>
              <div className={styles.content}>
                {item.heading && <h3 className={styles.heading}>{item.heading}</h3>}
                {item.text && <p className={styles.text}>{item.text}</p>}
              </div>
              <div className={styles.bottom}>
                <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                {item.action ? (
                  <a
                    className={styles.action}
                    href={item.action.href}
                    {...actionLinkProps(item.action.href, item.action.target)}
                  >
                    {item.action.label}
                  </a>
                ) : null}
              </div>
            </div>
          </li>
        ))}
      </ul>
      {sliding ? <div className={styles.controls} aria-label="Управление карточками шагов">
        <button type="button" onClick={() => advance(-1)} disabled={position < 2} aria-label="Предыдущие шаги"><Arrow /></button>
        <button type="button" onClick={() => advance(1)} disabled={position >= (listRef.current ? listRef.current.scrollWidth - listRef.current.clientWidth - 2 : Infinity)} aria-label="Следующие шаги"><Arrow /></button>
      </div> : null}
      {action ? (
        <a className={styles.sectionAction} href={action.href} {...actionLinkProps(action.href, action.target)}>
          {action.label}
        </a>
      ) : null}
    </section>
  );
}
