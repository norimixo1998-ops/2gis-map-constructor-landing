import type { CSSProperties } from "react";
import { publicAsset } from "../../lib/public-asset";
import { actionLinkProps } from "../../lib/action-link";
import { VideoPopup, type VideoPopupMedia } from "../video-popup/VideoPopup";
import styles from "./Hero.module.css";

type HeroActionBase<Kind extends "primary" | "secondary"> = {
  kind: Kind;
  label: string;
};

export type HeroLinkAction<Kind extends "primary" | "secondary"> = HeroActionBase<Kind> & {
  href: string;
  target?: "_self" | "_blank";
  video?: never;
};

export type HeroAction<Kind extends "primary" | "secondary"> = HeroLinkAction<Kind> | (HeroActionBase<Kind> & {
  video: VideoPopupMedia;
  href?: never;
  target?: never;
});

export type HeroVisualSource = {
  src: string;
  placement: "contain" | "cover";
  position?: string; // only for a specifically approved crop
};

type HeroMediaBase = {
  desktop: HeroVisualSource;
  mobile?: HeroVisualSource; // absent: desktop file and placement are reused
};

export type HeroMedia = { kind: "placeholder"; label: string } | HeroMediaBase & (
  | { kind: "decorative"; alt: "" }
  | { kind: "meaningful"; alt: string }
) & { video?: string };

type HeroBase = {
  holidayDecor?: boolean;
  eyebrow?: string;
  eyebrowIconSrc?: string;
  title: string;
  titleBreakAfter?: string; // optional soft wrap hint; does not force a line break
  description: string;
  offerTitle?: string;
  offerNote?: string;
  actions: [HeroAction<"primary">] | [HeroAction<"secondary">, HeroAction<"primary">] | [HeroAction<"primary">, HeroAction<"secondary">];
  media: HeroMedia;
};

export type HeroProps = HeroBase;

const breakpoint = 992;

function HeroImage({ media }: { media: HeroMedia }) {
  if (media.kind === "placeholder") {
    return <div className={styles.imagePlaceholder} role="img" aria-label={media.label}>{media.label}</div>;
  }
  if (media.kind === "meaningful" && !media.alt.trim()) {
    throw new Error("A meaningful Hero visual requires a non-empty alt description.");
  }
  const imageStyle = {
    "--desktop-fit": media.desktop.placement,
    "--mobile-fit": media.mobile?.placement ?? media.desktop.placement,
    "--desktop-position": media.desktop.position ?? "center",
    "--mobile-position": media.mobile?.position ?? media.desktop.position ?? "center",
  } as CSSProperties;

  const picture = (
    <picture className={styles.picture}>
      {media.mobile && (
        <source media={`(max-width: ${breakpoint - 1}px)`} srcSet={publicAsset(media.mobile.src)} />
      )}
      <img src={publicAsset(media.desktop.src)} alt={media.alt} style={imageStyle} />
    </picture>
  );

  if (!media.video) return picture;

  return (
    <div className={styles.videoVisual}>
      <video
        className={styles.heroVideo}
        src={publicAsset(media.video)}
        style={imageStyle}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-label={media.alt || undefined}
      />
      <div className={styles.motionFallback}>{picture}</div>
    </div>
  );
}

export function Hero({ eyebrow, eyebrowIconSrc, title, titleBreakAfter, description, offerTitle, offerNote, actions, media, holidayDecor = false }: HeroProps) {
  const breakIndex = titleBreakAfter ? title.indexOf(titleBreakAfter) : -1;
  const titleContent = breakIndex >= 0 && titleBreakAfter ? (
    <>
      {title.slice(0, breakIndex + titleBreakAfter.length)}
      <wbr />
      {title.slice(breakIndex + titleBreakAfter.length)}
    </>
  ) : title;

  return (
    <section className={`${styles.hero} ${holidayDecor ? styles.holidayHero : ""}`}>
      {holidayDecor && <div className={styles.sideGlows} aria-hidden="true">
        <img className={styles.glowLeft} src={publicAsset("/images/hero/geopotok-actions/glow-left.png")} alt="" />
        <img className={styles.glowRight} src={publicAsset("/images/hero/geopotok-actions/glow-right.png")} alt="" />
      </div>}
      <div className={styles.layout}>
        <div className={styles.copy}>
          <div className={styles.text}>
            {eyebrow ? <p className={styles.eyebrow}>{eyebrowIconSrc ? <img src={publicAsset(eyebrowIconSrc)} alt="" width="24" height="24" aria-hidden="true" /> : null}{eyebrow}</p> : null}
            <h1>{titleContent}</h1>
            <p>{description}</p>
          </div>
          <div className={styles.actions}>
            {actions.map((action) => action.video ? (
              <VideoPopup key={action.kind} label={action.label} media={action.video} className={`${styles.action} ${styles.secondary}`} />
            ) : (
              <a
                key={action.kind}
                className={`${styles.action} ${action.kind === "primary" ? styles.primary : styles.secondary}`}
                href={action.href}
                {...actionLinkProps(action.href, action.target)}
              >
                {action.label}
              </a>
            ))}
          </div>
          {offerTitle || offerNote ? <div className={styles.offer}>
            {offerTitle ? <p className={styles.offerTitle}>{offerTitle}</p> : null}
            {offerNote ? <p className={styles.offerNote}>{offerNote}</p> : null}
          </div> : null}
        </div>
        <div className={styles.visual}>
          <HeroImage media={media} />
          {holidayDecor && <div className={styles.snow} aria-hidden="true">
            <img className={styles.snowDesktop} src={publicAsset("/images/hero/geopotok-actions/snow.png?v=20261202-1849")} alt="" />
            <img className={styles.snowMobile} src={publicAsset("/images/hero/geopotok-actions/snow-mobile.png")} alt="" />
          </div>}
        </div>
      </div>
    </section>
  );
}
