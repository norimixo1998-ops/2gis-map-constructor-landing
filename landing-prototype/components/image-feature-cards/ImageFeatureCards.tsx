import styles from "./ImageFeatureCards.module.css";
import { publicAsset } from "../../lib/public-asset";
import { actionLinkProps } from "../../lib/action-link";

export type ImageFeatureCardItem = {
  title: string;
  description: string;
  imageSrc?: string;
  mobileImageSrc?: string;
  imageAlt?: string;
  action?: { label: string; href: string; target?: "_self" | "_blank" };
  secondaryAction?: { label: string; href: string; target?: "_self" | "_blank" };
};

export type ImageFeatureCardsCta = {
  title: string;
  primaryAction: { label: string; href: string; target?: "_self" | "_blank" };
  secondaryAction?: { label: string; href: string; target?: "_self" | "_blank" };
  span?: 1 | 2;
};

export type ImageFeatureCardsProps = {
  id: string;
  eyebrow?: string;
  title?: string;
  titleBreakBefore?: string;
  description?: string;
  items?: readonly ImageFeatureCardItem[];
  groups?: readonly { title: string; items: readonly ImageFeatureCardItem[] }[];
  columns?: 2 | 3;
  cta?: ImageFeatureCardsCta;
};

export function ImageFeatureCards({ id, eyebrow, title, titleBreakBefore, description, items, groups, columns, cta }: ImageFeatureCardsProps) {
  if (items && groups) throw new Error("ImageFeatureCards accepts either items or groups, not both.");
  const cardGroups = groups ?? [{ title: "", items: items ?? [] }];
  if (cardGroups.every((group) => group.items.length === 0)) throw new Error("ImageFeatureCards requires at least one card.");
  const gridColumns = columns ?? (groups || items?.length === 3 ? 3 : 2);
  const breakAt = title && titleBreakBefore ? title.indexOf(titleBreakBefore) : -1;
  const renderCards = (cards: readonly ImageFeatureCardItem[], grouped: boolean, showCta: boolean) => (
    <ul className={`${styles.grid} ${gridColumns === 3 ? styles.threeColumns : ""}`}>
      {cards.map((item, index) => (
        <li className={styles.card} key={`${item.title}-${index}`}>
          <div className={styles.media}>
            {item.imageSrc ? (
              <picture>
                {item.mobileImageSrc && <source media="(max-width: 699px)" srcSet={publicAsset(item.mobileImageSrc)} />}
                <img src={publicAsset(item.imageSrc)} alt={item.imageAlt ?? ""} width={gridColumns === 3 ? 352 : 568} height={gridColumns === 3 ? 240 : 320} />
              </picture>
            ) : (
              <span className={styles.placeholder} aria-hidden="true">Изображение</span>
            )}
          </div>
          <div className={styles.body}>
            {grouped ? <h4>{item.title}</h4> : <h3>{item.title}</h3>}
            <p>{item.description}</p>
            {item.action && item.secondaryAction ? (
              <div className={styles.cardActions}>
                <a className={styles.action} href={item.action.href} {...actionLinkProps(item.action.href, item.action.target)}>{item.action.label}</a>
                <a className={styles.action} href={item.secondaryAction.href} {...actionLinkProps(item.secondaryAction.href, item.secondaryAction.target)}>{item.secondaryAction.label}</a>
              </div>
            ) : item.action ? (
              <a className={styles.action} href={item.action.href} {...actionLinkProps(item.action.href, item.action.target)}>
                {item.action.label}
              </a>
            ) : null}
          </div>
        </li>
      ))}
      {showCta && cta ? (
        <li className={`${styles.ctaCard} ${cta.span === 2 ? styles.ctaSpanTwo : ""}`}>
          {grouped ? <h4>{cta.title}</h4> : <h3>{cta.title}</h3>}
          <div className={styles.ctaActions}>
            <a className={styles.ctaPrimary} href={cta.primaryAction.href} {...actionLinkProps(cta.primaryAction.href, cta.primaryAction.target)}>{cta.primaryAction.label}</a>
            {cta.secondaryAction ? <a className={styles.ctaSecondary} href={cta.secondaryAction.href} {...actionLinkProps(cta.secondaryAction.href, cta.secondaryAction.target)}>{cta.secondaryAction.label}</a> : null}
          </div>
        </li>
      ) : null}
    </ul>
  );
  return (
    <section className={styles.section} id={id} aria-labelledby={title ? `${id}-title` : undefined} aria-label={title ? undefined : "Возможности продукта"}>
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      {title ? <h2 className={styles.heading} id={`${id}-title`}>{breakAt < 0 ? title : <>{title.slice(0, breakAt)}<br className={styles.desktopBreak} />{title.slice(breakAt)}</>}</h2> : null}
      {description ? <p className={styles.description}>{description}</p> : null}
      {cardGroups.map((group, index) => (
        <div className={styles.group} key={`${group.title}-${index}`}>
          {groups ? <h3 className={styles.groupHeading}>{group.title}</h3> : null}
          {renderCards(group.items, Boolean(groups), index === cardGroups.length - 1)}
        </div>
      ))}
    </section>
  );
}
