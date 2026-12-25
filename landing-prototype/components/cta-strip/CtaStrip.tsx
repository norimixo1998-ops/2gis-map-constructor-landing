import { actionLinkProps } from "../../lib/action-link";
import styles from "./CtaStrip.module.css";

export function CtaStrip({ id, text, action }: { id?: string; text: string; action: { label: string; href: string } }) {
  return <section className={styles.section} id={id} aria-label={text}>
    <div className={styles.strip}>
      <p>{text}</p>
      <a href={action.href} {...actionLinkProps(action.href)}>{action.label}</a>
    </div>
  </section>;
}
