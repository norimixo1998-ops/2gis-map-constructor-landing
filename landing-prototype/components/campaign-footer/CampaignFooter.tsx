import { publicAsset } from "../../lib/public-asset";
import styles from "./CampaignFooter.module.css";

export function CampaignFooter() {
  return (
    <footer className={styles.footer} aria-label="Контакты 2ГИС">
      <div className={styles.inner}>
        <img className={styles.logo} src={publicAsset("/brand/logo-2gis.svg")} alt="2ГИС" />
        <div className={styles.contacts}>
          <h2>Если появятся вопросы</h2>
          <div className={styles.links}>
            <a href="tel:88002003600"><img src={publicAsset("/icons/footer/number-icon.svg")} alt="" aria-hidden="true" />8 800 200-36-00</a>
            <a href="mailto:dev@2gis.ru"><img src={publicAsset("/icons/footer/email-icon.svg")} alt="" aria-hidden="true" />Отправьте письмо</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
