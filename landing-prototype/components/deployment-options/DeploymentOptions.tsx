import { actionLinkProps } from "../../lib/action-link";
import { publicAsset } from "../../lib/public-asset";
import styles from "./DeploymentOptions.module.css";

export type DeploymentOption = {
  name: string;
  badge?: string;
  benefits: string[];
  action?: { label: string; href: string; target?: "_self" | "_blank" };
};

type DeploymentOptionsBase = {
  id?: string;
  title: string;
};

export type DeploymentNarrativeOption = {
  name: string;
  badge?: string;
  description: string;
  image: { desktop: string; mobile: string; alt: string };
  action?: { label: string; href: string; target?: "_self" | "_blank" };
};

export type DeploymentOptionsProps = DeploymentOptionsBase & ({
  variant?: "comparison";
  cloud?: DeploymentOption;
  onPremise?: DeploymentOption;
} | {
  variant: "narrative";
  cloud?: DeploymentNarrativeOption;
  onPremise?: DeploymentNarrativeOption;
});

export function DeploymentOptions(props: DeploymentOptionsProps) {
  const { id = "deployment-options", title, cloud, onPremise } = props;
  if (props.variant === "narrative") {
    const narrativeOptions = [props.cloud, props.onPremise].filter((option): option is DeploymentNarrativeOption => Boolean(option));
    if (narrativeOptions.length === 0) throw new Error("DeploymentOptions requires a cloud or on-premise option.");

    return (
      <section className={`${styles.section} ${styles.narrative}`} id={id} aria-labelledby={`${id}-title`}>
        <h2 id={`${id}-title`}>{title}</h2>
        <div className={`${styles.grid} ${narrativeOptions.length === 1 ? styles.single : ""}`}>
          {narrativeOptions.map((option, index) => (
            <article className={`${styles.card} ${styles.narrativeCard}`} key={`${option.name}-${index}`}>
              <div className={styles.narrativeContent}>
                <div className={styles.cardHeading}>
                  <h3>{option.name}</h3>
                  {option.badge ? <span className={styles.badge}>{option.badge}</span> : null}
                </div>
                <p className={styles.description}>{option.description}</p>
                <picture className={styles.illustration}>
                  <source media="(max-width: 767px)" srcSet={publicAsset(option.image.mobile)} />
                  <img src={publicAsset(option.image.desktop)} alt={option.image.alt} loading="lazy" />
                </picture>
              </div>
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

  const options = [cloud, onPremise].filter((option): option is DeploymentOption => Boolean(option));
  if (options.length === 0) throw new Error("DeploymentOptions requires a cloud or on-premise option.");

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
