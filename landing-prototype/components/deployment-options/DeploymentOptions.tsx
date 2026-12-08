import { actionLinkProps } from "../../lib/action-link";
import styles from "./DeploymentOptions.module.css";

export type DeploymentOption = {
  name: string;
  badge?: string;
  benefits: string[];
  action?: { label: string; href: string; target?: "_self" | "_blank" };
};

export type DeploymentOptionsProps = {
  id?: string;
  title: string;
  cloud?: DeploymentOption;
  onPremise?: DeploymentOption;
};

export function DeploymentOptions({ id = "deployment-options", title, cloud, onPremise }: DeploymentOptionsProps) {
  const options = [cloud, onPremise].filter((option): option is DeploymentOption => Boolean(option));
  if (options.length === 0) return null;

  return (
    <section className={styles.section} id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className={`${styles.grid} ${options.length === 1 ? styles.single : ""}`}>
        {options.map((option, index) => (
          <article className={styles.card} key={`${option.name}-${index}`}>
            <div className={styles.cardHeading}>
              <h3>{option.name}</h3>
              {option.badge ? <span className={styles.badge}>{option.badge}</span> : null}
            </div>
            <ul className={styles.benefits}>
              {option.benefits.map((benefit, benefitIndex) => <li key={`${benefit}-${benefitIndex}`}>{benefit}</li>)}
            </ul>
            {option.action ? (
              <a className={styles.action} href={option.action.href} {...actionLinkProps(option.action.href, option.action.target)}>
                {option.action.label}
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
