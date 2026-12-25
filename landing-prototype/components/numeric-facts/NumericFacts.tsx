import styles from "./NumericFacts.module.css";

const graphLineXs = Array.from({ length: 16 }, (_, index) => index * 60);
const graphLineTopGap = 16;
const desktopLines = graphLineXs.map((x) => ({ x, y: 500 - 500 * (x / 960) ** 2 }));
const tabletLines = graphLineXs.map((x) => ({ x, y: 490 - 170 * (x / 960) ** 2 }));

function mobileCurveYAt(x: number): number {
  let low = 0;
  let high = 1;
  for (let index = 0; index < 20; index++) {
    const t = (low + high) / 2;
    const curveX = 3 * (1 - t) ** 2 * t * 390 + 3 * (1 - t) * t ** 2 * 740 + t ** 3 * 960;
    if (curveX < x) low = t;
    else high = t;
  }
  const t = (low + high) / 2;
  return (1 - t) ** 3 * 545 + 3 * (1 - t) ** 2 * t * 520 + 3 * (1 - t) * t ** 2 * 420 + t ** 3 * 280;
}

const mobileLines = graphLineXs.map((x) => ({ x, y: mobileCurveYAt(x) }));

export type NumericFact = {
  value: string;
  label: string;
  footnote?: string;
};

export type NumericFactsProps = {
  id: string;
  title: string;
  description?: string;
  items: readonly NumericFact[];
  source?: string;
};

export function NumericFacts({ id, title, description, items, source }: NumericFactsProps) {
  if (items.length === 0) throw new Error("NumericFacts requires at least one item.");

  const footnotes = items.filter((item) => item.footnote);

  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.visual}>
        <svg className={styles.graphic} viewBox="0 0 960 568" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <defs>
            <linearGradient id={`${id}-graph-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#12951a" stopOpacity="0.11" />
              <stop offset="1" stopColor="#12951a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${id}-graph-mobile-fill`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#12951a" stopOpacity="0.16" />
              <stop offset="1" stopColor="#12951a" stopOpacity="0" />
            </linearGradient>
            {desktopLines.map(({ x, y }) => (
              <linearGradient key={`desktop-${x}`} id={`${id}-graph-line-${x}`} x1={x} y1={y + graphLineTopGap} x2={x} y2="568" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#12951a" stopOpacity="0.75" />
                <stop offset="1" stopColor="#12951a" stopOpacity="0" />
              </linearGradient>
            ))}
            {tabletLines.map(({ x, y }) => (
              <linearGradient key={`tablet-${x}`} id={`${id}-graph-tablet-line-${x}`} x1={x} y1={y + graphLineTopGap} x2={x} y2="568" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#12951a" stopOpacity="0.75" />
                <stop offset="1" stopColor="#12951a" stopOpacity="0" />
              </linearGradient>
            ))}
            {mobileLines.map(({ x, y }) => (
              <linearGradient key={`mobile-${x}`} id={`${id}-graph-mobile-line-${x}`} x1={x} y1={y + graphLineTopGap} x2={x} y2="568" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#12951a" stopOpacity="0.85" />
                <stop offset="1" stopColor="#12951a" stopOpacity="0" />
              </linearGradient>
            ))}
          </defs>
          <g className={styles.desktopCurve}>
            <path d="M 0 500 Q 480 500 960 0 V 568 H 0 Z" fill={`url(#${id}-graph-fill)`} />
            {desktopLines.map(({ x, y }) => <path key={x} d={`M ${x} ${y + graphLineTopGap} V 568`} fill="none" stroke={`url(#${id}-graph-line-${x})`} strokeWidth="1" strokeDasharray="6 10" />)}
            <path d="M 0 500 Q 480 500 960 0" fill="none" stroke="#12951a" strokeOpacity="0.56" strokeWidth="1.5" />
          </g>
          <g className={styles.tabletCurve}>
            <path d="M 0 490 Q 480 490 960 320 V 568 H 0 Z" fill={`url(#${id}-graph-fill)`} />
            {tabletLines.map(({ x, y }) => <path key={x} d={`M ${x} ${y + graphLineTopGap} V 568`} fill="none" stroke={`url(#${id}-graph-tablet-line-${x})`} strokeWidth="1" strokeDasharray="6 10" />)}
            <path d="M 0 490 Q 480 490 960 320" fill="none" stroke="#12951a" strokeOpacity="0.56" strokeWidth="1.5" />
          </g>
          <g className={styles.mobileCurve}>
            <path d="M 0 545 C 390 520 740 420 960 280 V 568 H 0 Z" fill={`url(#${id}-graph-mobile-fill)`} />
            {mobileLines.map(({ x, y }) => <path key={x} d={`M ${x} ${y + graphLineTopGap} V 568`} fill="none" stroke={`url(#${id}-graph-mobile-line-${x})`} strokeWidth="1" strokeDasharray="6 10" />)}
            <path d="M 0 545 C 390 520 740 420 960 280" fill="none" stroke="#12951a" strokeOpacity="0.7" strokeWidth="1.5" />
          </g>
        </svg>
        <h2 id={`${id}-title`}>{title}</h2>
        {description ? <p className={styles.description}>{description}</p> : null}
        <ul className={styles.grid}>
          {items.map((item) => (
            <li className={styles.fact} key={`${item.value}-${item.label}`}>
              <strong>{item.value}</strong>
              <p>{item.label}{item.footnote ? <sup aria-label="Сноска">*</sup> : null}</p>
            </li>
          ))}
        </ul>
      </div>
      {footnotes.map((item) => <p className={styles.footnote} key={item.label}>* {item.footnote}</p>)}
      {source ? <p className={styles.source}>{source}</p> : null}
    </section>
  );
}
