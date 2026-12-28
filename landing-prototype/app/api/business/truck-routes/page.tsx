import type { Metadata } from "next";
import { Hero } from "../../../../components/hero/Hero";
import { MainValues } from "../../../../components/main-values/MainValues";
import { AudienceScenarios } from "../../../../components/audience-scenarios/AudienceScenarios";
import { TechnicalDemonstration } from "../../../../components/technical-demonstration/TechnicalDemonstration";
import { IconFeatureCards } from "../../../../components/icon-feature-cards/IconFeatureCards";
import { TimedTabs } from "../../../../components/timed-tabs/TimedTabs";
import { IntermediateCta } from "../../../../components/intermediate-cta/IntermediateCta";
import { ImageFeatureCards } from "../../../../components/image-feature-cards/ImageFeatureCards";
import { CtaStrip } from "../../../../components/cta-strip/CtaStrip";
import { StartWork } from "../../../../components/start-work/StartWork";
import { SchemeDemonstration } from "../../../../components/scheme-demonstration/SchemeDemonstration";
import { DeploymentOptions } from "../../../../components/deployment-options/DeploymentOptions";
import { Reasons } from "../../../../components/reasons/Reasons";
import { Cases } from "../../../../components/cases/Cases";
import { Faq } from "../../../../components/faq/Faq";
import { LeadForm } from "../../../../components/lead-form/LeadForm";
import { typographContent } from "../../../../lib/typography";
import { truckRoutesCopy, truckRoutesCases } from "../../../../content/truck-routes";
import styles from "./page.module.css";

const copy = typographContent(truckRoutesCopy);
const cases = typographContent(truckRoutesCases);

export const metadata: Metadata = {
  title: copy.hero.title,
  description: copy.hero.description,
  robots: { index: false, follow: false },
};

export default function TruckRoutesPage() {
  return <main className={styles.page}>
    <Hero title={copy.hero.title} description={copy.hero.description} actions={[{ kind: "primary", label: copy.hero.actionLabel, href: "#lead-form" }]} media={{ kind: "decorative", alt: "", desktop: { src: "/images/hero/truck-route/truck-route-desktop.png", placement: "contain" }, mobile: { src: "/images/hero/truck-route/truck-route-mobile.png", placement: "contain" } }} />
    <MainValues id="main-values" items={copy.mainValues.items} />
    <AudienceScenarios id="problems" {...copy.problems} image={{ desktop: "/images/audience-scenarios/truck route/truck-desktop.webp", mobile: "/images/audience-scenarios/truck route/truck-mobile.webp", alt: "" }} />
    <TechnicalDemonstration id="technical-demonstration" title={copy.demonstration.title} description={copy.demonstration.description} glowSrc="/images/technical-demonstration/constructor map/glow.png" image={{ desktop: "/images/technical-demonstration/truck route/Truck Route API_desktop.png", mobile: "/images/technical-demonstration/truck route/Truck Route API_mobile.png", alt: "Интерфейс планирования и контроля грузового рейса на карте" }} />
    <MainValues id="demo-services" orientation="horizontal" appearance="plain" items={copy.demonstration.features} />
    <IconFeatureCards id="audiences" title={copy.audiences.title} items={copy.audiences.items} />
    <TimedTabs id="tasks" title={copy.tasks.title} items={copy.tasks.items.map(({ description, ...item }) => ({ ...item, caption: description }))} />
    <IntermediateCta id="demo-cta" title={copy.demonstrationCta.title} primaryAction={{ label: copy.demonstrationCta.actionLabel, href: "#lead-form" }} image={{ desktop: "/images/intermediate-cta/geoflow-route-desktop.png", mobile: "/images/intermediate-cta/geoflow-route-mobile.png", alt: "", fit: "contain" }} />
    <ImageFeatureCards id="services" title={copy.services.title} description={copy.services.description} columns={3} items={copy.services.items} />
    <CtaStrip id="services-cta" text={copy.services.cta.title} action={{ label: copy.services.cta.actionLabel, href: "#lead-form" }} />
    <StartWork id="start-work" title={copy.startWork.title} slider items={copy.startWork.items} />
    <SchemeDemonstration id="integration-scheme" title="" items={[]} visualOnly image={{ desktop: "/images/scheme-demonstration/truck route/scheme-api-truck-desktop-v3.webp", mobile: "/images/scheme-demonstration/truck route/scheme-api-truck-mobile-v3.webp", alt: "От адресов и параметров грузовиков до маршрута и сравнения плана с фактом" }} footer={{ text: copy.integration.footerText }} />
    <DeploymentOptions id="deployment" variant="narrative" title={copy.deployment.title} cloud={{ name: copy.deployment.cloud.name, badge: "Cloud", description: copy.deployment.cloud.description, image: { desktop: "/images/deployment-options/narrative/Cloud-image.png", mobile: "/images/deployment-options/narrative/Cloud-image-mobile.png", alt: "" }, action: { label: copy.deployment.cloud.actionLabel, href: "#lead-form" } }} onPremise={{ name: copy.deployment.onPremise.name, badge: "On-Premise", description: copy.deployment.onPremise.description, image: { desktop: "/images/deployment-options/narrative/On-premise-image.png", mobile: "/images/deployment-options/narrative/On-premise-image-mobile.png", alt: "" }, action: { label: copy.deployment.onPremise.actionLabel, href: "https://dev.2gis.ru/onpremise" } }} />
    <Reasons id="reasons" twoAcross title={copy.reasons.title} items={copy.reasons.items} />
    <Cases id="cases" title="Как решения 2ГИС помогают нашим клиентам" items={cases} allCases={{ label: "Больше кейсов", href: "https://dev.2gis.ru/cases" }} />
    <Faq title="Вопросы и ответы" items={copy.faq.items} />
    <LeadForm title="Расскажите о задаче — поможем её решить" productId="truck-routes-api" productLabel={copy.hero.title} submitLabel="Отправить заявку" />
  </main>;
}
