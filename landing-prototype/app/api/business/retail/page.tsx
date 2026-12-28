import type { Metadata } from "next";
import { Hero } from "../../../../components/hero/Hero";
import { MainValues } from "../../../../components/main-values/MainValues";
import { IconFeatureCards } from "../../../../components/icon-feature-cards/IconFeatureCards";
import { AudienceScenarios } from "../../../../components/audience-scenarios/AudienceScenarios";
import { TechnicalDemonstration } from "../../../../components/technical-demonstration/TechnicalDemonstration";
import { ImageFeatureCards } from "../../../../components/image-feature-cards/ImageFeatureCards";
import { TimedTabs } from "../../../../components/timed-tabs/TimedTabs";
import { IntermediateCta } from "../../../../components/intermediate-cta/IntermediateCta";
import { SchemeDemonstration } from "../../../../components/scheme-demonstration/SchemeDemonstration";
import { DeploymentOptions } from "../../../../components/deployment-options/DeploymentOptions";
import { Reasons } from "../../../../components/reasons/Reasons";
import { Cases } from "../../../../components/cases/Cases";
import { Faq } from "../../../../components/faq/Faq";
import { LeadForm } from "../../../../components/lead-form/LeadForm";
import { retailApiGroups } from "../../../../content/retail-api-groups";
import { casePreviewItems } from "../../../../content/cases-preview";
import { retailEditor } from "../../../../content/retail-editor";
import { retailFaq } from "../../../../content/retail-preserved-blocks";
import { typographContent, withoutSingleSentencePeriod } from "../../../../lib/typography";
import styles from "./page.module.css";
import { ResetInitialScroll } from "./ResetInitialScroll";

const copy = typographContent(retailEditor);
const apiGroups = typographContent(retailApiGroups);
const faqItems = typographContent(retailFaq);
const noDot = withoutSingleSentencePeriod;
const audienceIcons = ["plus-stroke", "cart-stroke", "map-pins-stroke", "route-travel-time-stroke", "gear-stroke"];
const taskIcons = ["map-stroke", "map-pin-stroke", "clock-stroke", "route-mini-map-stroke", "location-waves-north-fill", "layers-stroke"];
const taskImages = ["Map point", "Search_map", "Zone map", "Route_two", "Facts route", "Competitor"];
const valueIcons = ["hand_marker", "truck", "isochrone", "marker"];
const retailCases = typographContent([casePreviewItems[1], casePreviewItems[0], casePreviewItems[2]]);
const heroTitle = "API 2ГИС для ритейла и e-commerce";

export const metadata: Metadata = {
  title: heroTitle,
  description: noDot(copy.hero.description),
  robots: { index: false, follow: false },
};

export default function RetailPage() {
  return <main className={styles.page}>
    <ResetInitialScroll />
    <Hero title={heroTitle} description={noDot(copy.hero.description)} actions={[{ kind: "primary", label: copy.hero.action, href: "#lead-form" }]} media={{ kind: "decorative", alt: "", desktop: { src: "/images/hero/retail-tech-hub/hero-api-desktop.png", placement: "contain" }, mobile: { src: "/images/hero/retail-tech-hub/hero-api-mobile.png", placement: "contain" } }} />
    <MainValues id="offers" items={copy.offers.map((item, index) => ({ ...item, description: noDot(item.description), iconSrc: `/icons/benefits/blue icons 3d/96px/${valueIcons[index]}.png` }))} />
    <AudienceScenarios id="problem" title={copy.problem.title} description={copy.problem.description} panelTitle="Проблемы ритейла" items={copy.problem.items} image={{ desktop: "/images/audience-scenarios/retail/problem-image-desktop.png?v=20261214-1125", mobile: "/images/audience-scenarios/retail/problemimage-mobile.png?v=20261214-1126", alt: "Сравнение маршрутов на карте: 8 км с экономией 10 минут и 9 км с задержкой 15 минут" }} />
    <TechnicalDemonstration id="demo" title={copy.demo.title} description={copy.demo.description} image={{ desktop: "/images/technical-demonstration/retail/retail-platform-collage.png?v=20261225-1306", mobile: "/images/technical-demonstration/retail/retail-platform-collage-mobile.webp", alt: "Карта магазинов и самовывоза, доставка заказов и развитие сети" }} />
    <IconFeatureCards id="audiences" title={copy.audiences.title} items={copy.audiences.items.map((item, index) => ({ ...item, description: noDot(item.description), iconSrc: `/icons/Сommon icons/24/${audienceIcons[index]}.svg` }))} />
    <TimedTabs id="tasks" title={copy.tasks.title.replace(" API", "\nAPI")} items={copy.tasks.items.map((item, index) => ({ id: `task-${index + 1}`, title: item.title, caption: noDot(item.description), iconSrc: `/icons/Сommon icons/24/${taskIcons[index]}.svg`, imageSrc: `/images/timed-tabs/retail tech/${taskImages[index]}_desktop.png`, mobileImageSrc: `/images/timed-tabs/retail tech/${taskImages[index]}_mobile.png`, imageAlt: item.title }))} />
    <IntermediateCta id="retail-cta" title={copy.cta.title} description={copy.cta.description} primaryAction={{ label: copy.cta.action, href: "#lead-form" }} image={{ desktop: "/images/intermediate-cta/geoflow-route-desktop.png", mobile: "/images/intermediate-cta/geoflow-route-mobile.png", alt: "", fit: "contain" }} />
    <ImageFeatureCards id="image-feature-cards-groups" title={copy.services.title} description={noDot(copy.services.description)} columns={3} groups={apiGroups} cta={{ title: noDot(copy.services.cta), primaryAction: { label: copy.services.action, href: "#lead-form" } }} />
    <SchemeDemonstration
      id="integration"
      title={copy.integration.title}
      items={copy.integration.items.map((item) => ({ title: item.title, description: noDot(item.description) }))}
      image={{
        desktop: "/images/scheme-demonstration/retail/desktop/scheme-retail.webp",
        mobile: "/images/scheme-demonstration/retail/mobile/scheme-retail-tight.webp",
        alt: "Схема доставки и самовывоза: от формы заказа через магазины, маршруты курьеров или пункт выдачи к статусу заказа",
      }}
      footer={{ text: typographContent("Данные о заказах, остатках, статусах и доступных исполнителях — из систем клиента") }}
    />
    <DeploymentOptions
      id="deployment"
      variant="narrative"
      title={copy.deployment.title}
      cloud={{
        name: "В облаке",
        badge: "Cloud",
        description: copy.deployment.cloud,
        image: { desktop: "/images/deployment-options/narrative/Cloud-image.png", mobile: "/images/deployment-options/narrative/Cloud-image-mobile.png", alt: "" },
        action: { label: copy.deployment.action, href: "#lead-form" },
      }}
      onPremise={{
        name: "Локально",
        badge: "On-Premise",
        description: copy.deployment.onPremise,
        image: { desktop: "/images/deployment-options/narrative/On-premise-image.png", mobile: "/images/deployment-options/narrative/On-premise-image-mobile.png", alt: "" },
        action: { label: copy.deployment.action, href: "#lead-form" },
      }}
    />
    <Reasons id="reasons" title={copy.reasons.title} items={copy.reasons.items.map((text, index) => ({ text: noDot(text), iconSrc: ["/icons/benefits/green icons 3d/database.png", "/icons/benefits/green icons 3d/hand.png", "/icons/benefits/green icons 3d/target.png", "/icons/benefits/green icons 3d/handshake.png"][index] }))} />
    <Cases id="cases" title="Как решения 2ГИС помогают ритейлу" items={retailCases} allCases={{ label: "Больше кейсов", href: "https://dev.2gis.ru/cases" }} />
    <Faq title="Вопросы и ответы" items={faqItems} />
    <LeadForm title="Расскажите о задаче — поможем её решить" productId="retail-api" productLabel="API 2ГИС для ритейла" submitLabel="Отправить заявку" />
  </main>;
}
