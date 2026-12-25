import { actionLinkProps, type ActionTarget } from "../../lib/action-link";
import { publicAsset } from "../../lib/public-asset";
import styles from "./SchemeDemonstration.module.css";

export type SchemeDemonstrationProps = {
  id?: string;
  title: string;
  description?: string;
  items: { title: string; description: string }[];
  image?: { desktop: string; mobile: string; alt: string };
  footer?: { text: string; action?: { label: string; href: string; target?: ActionTarget } };
  visualOnly?: boolean;
};

export function SchemeDemonstration({
  id = "scheme-demonstration",
  title,
  description,
  items,
  image,
  footer,
  visualOnly = false,
}: SchemeDemonstrationProps) {
  if (visualOnly && image) {
    return <section className={`${styles.section} ${styles.visualOnly}`} id={id} aria-label="Схема работы API 2ГИС">
      <div className={styles.panel}>
        <div className={styles.media}>
          <picture>
            <source media="(max-width: 699px)" srcSet={encodeURI(publicAsset(image.mobile))} />
            <img src={publicAsset(image.desktop)} alt={image.alt} />
          </picture>
        </div>
        {footer && <div className={styles.footer}>
          <p>{footer.text}</p>
          {footer.action && <a href={footer.action.href} {...actionLinkProps(footer.action.href, footer.action.target)}>{footer.action.label}</a>}
        </div>}
      </div>
    </section>;
  }
  if (items.length < 2 || items.length > 4) {
    throw new Error("SchemeDemonstration requires 2–4 items.");
  }

  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.intro}>
        <h2 id={`${id}-title`}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      <div className={styles.panel}>
        <div className={`${styles.items} ${items.length === 3 ? styles.three : ""}`}>
          {items.map((item, index) => (
            <div className={styles.item} key={`${index}-${item.title}`}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
        <div className={`${styles.media} ${image ? "" : styles.placeholder}`}>
          {image ? (
            <picture>
              <source media="(max-width: 699px)" srcSet={encodeURI(publicAsset(image.mobile))} />
              <img src={publicAsset(image.desktop)} alt={image.alt} />
            </picture>
          ) : (
            <span>Изображение</span>
          )}
        </div>
        {footer && (
          <div className={styles.footer}>
            <p>{footer.text}</p>
            {footer.action && (
              <a href={footer.action.href} {...actionLinkProps(footer.action.href, footer.action.target)}>
                {footer.action.label}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
