import type { Metadata } from "next";
import { Hero } from "../../components/hero/Hero";
import { MainValues } from "../../components/main-values/MainValues";
import { StartWork } from "../../components/start-work/StartWork";
import { Faq } from "../../components/faq/Faq";
import { CampaignHeader } from "../../components/campaign-header/CampaignHeader";
import { ImageFeatureCards } from "../../components/image-feature-cards/ImageFeatureCards";
import { IconFeatureNumbers } from "../../components/icon-feature-numbers/IconFeatureNumbers";
import { NumericFacts } from "../../components/numeric-facts/NumericFacts";
import { DeliveryScenarios } from "../../components/delivery-scenarios/DeliveryScenarios";
import { IntermediateCta } from "../../components/intermediate-cta/IntermediateCta";
import { CampaignFooter } from "../../components/campaign-footer/CampaignFooter";
import { AudienceScenarios } from "../../components/audience-scenarios/AudienceScenarios";
import { audienceScenarios, capabilities, connectCta, deliveryScenarios, faq, hero, keyPoints, numericFacts, workTools, workflow } from "../../content/geoflow-hero-preview";
import { typographContent } from "../../lib/typography";
import styles from "./page.module.css";
import keyPointsStyles from "./key-points-heading.module.css";

const copy = typographContent({ hero, keyPoints, audienceScenarios, numericFacts, workflow, deliveryScenarios, capabilities, workTools, faq, connectCta });

export const metadata: Metadata = {
  title: "Планируйте маршруты доставки за минуты — акция ГеоПотока",
  description: hero.description,
  robots: { index: false, follow: false },
};

export default function GeoflowHeroPreviewPage() {
  return <><CampaignHeader /><main className={styles.page}><div className={styles.heroStage}><Hero {...copy.hero} holidayDecor /></div><AudienceScenarios {...copy.audienceScenarios} /><div className={keyPointsStyles.section}><h3 className={keyPointsStyles.heading}>Для новых клиентов в рамках акции</h3><MainValues {...copy.keyPoints} /></div><NumericFacts {...copy.numericFacts} /><StartWork {...copy.workflow} /><DeliveryScenarios {...copy.deliveryScenarios} /><IconFeatureNumbers {...copy.workTools} /><ImageFeatureCards {...copy.capabilities} /><IntermediateCta {...copy.connectCta} /><Faq {...copy.faq} /></main><CampaignFooter /></>;
}
