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
import { casePreviewItems } from "../../../../content/cases-preview";
import { typographContent } from "../../../../lib/typography";
import lines from "../../../../content/truck-routes-copy.json";
import styles from "./page.module.css";

// Paragraphs are kept verbatim from the supplied brief; the numeric references
// retain its order and make future copy updates straightforward to compare.
const copy = typographContent(lines);
const t = (line: number) => copy[line];
const pair = (title: number, description: number) => ({ title: t(title), description: t(description) });
const buttonLabel = (line: number) => t(line)
  .replace(/^Кнопка:\s*/u, "")
  .replace(/\s*\(анкор на[\s\u00a0]CRM-форму\)/u, "");
const commonIcon = (name: string) => `/icons/Сommon icons/24/${name}.svg`;
const apiImage = (desktop: string, mobile: string) => ({
  imageSrc: `/images/image-feature-cards/truck-route/${desktop}`,
  mobileImageSrc: `/images/image-feature-cards/truck-route/${mobile}`,
  imageAlt: "",
});

const valueIcons = ["truck", "gear", "database_plus", "sdk"];
const audiences = [[51, 52], [54, 55], [57, 58], [60, 61], [63, 64], [66, 67]];
const audienceIcons = ["route-mini-map-stroke", "route-travel-time-stroke", "map-pins-stroke", "cart-stroke", "map-stroke", "gear-stroke"];
const tabs = [[73, 74], [76, 77], [79, 80], [82, 83], [85, 86], [88, 89], [91, 92]];
const tabIcons = ["point-bottom-left-to-top-right-fill", "map-pins-stroke", "ruler-fill", "clock-stroke", "percent-rectangle-stroke", "navigation-pole-stroke", "location-waves-north-fill"];
const tabImages = [
  "route truck",
  "point distributions",
  "comparison of cars",
  "Time",
  "route comparison",
  "navigator",
  "route comparison",
] as const;
const tabImageSrc = (index: number, mobile = false) => {
  if (index === 0 && !mobile) return "/images/timed-tabs/truck route/route truck_mobile.webp";
  const suffix = index === 6 ? "-1" : index === 3 && mobile ? "-v2" : "";
  return `/images/timed-tabs/truck route/${tabImages[index]}_${mobile ? "mobile" : "desktop"}${suffix}.webp`;
};
const services = [
  [103, 104, "Routing API_desktop.png", "Routing API_desktop-1.png", "https://dev.2gis.ru/api/routing-api"],
  [105, 106, "TSP API_desktop.png", "TSP API_mobile.png", "https://docs.2gis.com/api/navigation/tsp/overview"],
  [107, 108, "Distance Matrix API.png", "Distance Matrix API-1.png", "https://dev.2gis.ru/api/matrix-api"],
  [109, 110, "Map Matching API_desktop.png", "Map Matching API_mobile.png", "https://dev.2gis.ru/api/map-matching"],
  [111, 112, "Map Tiles API_desktop.png", "Map Tiles API_mobile.png", "https://dev.2gis.ru/api/map-tiles"],
  [113, 114, "Geocoder_desktop.png", "Geocoder_mobile.png", "https://dev.2gis.ru/api/geocoder"],
  [115, 116, "Suggest API_desktop.png", "Suggest API_desktop-1.png", "https://dev.2gis.ru/api/suggest-api"],
  [117, 118, "Places API_desktop.png", "Places API_desktop-1.png", "https://dev.2gis.ru/api/places-api"],
  [119, 120, "Mobile SDK_desktop.png", "Mobile SDK_mobile.png", "https://dev.2gis.ru/api/mobile-sdk"],
] as const;
const steps = [[127, 128], [129, 130], [131, 132], [133, 134], [135, 136], [137, 138], [139, 140]];
const faqLines = [
  [175, 176], [177, 178], [179, 180], [181, 182], [183, 184], [185, 186], [187, 188],
  [189, 190], [191, 192], [193, 194], [195, 196], [197, 198], [199, 200], [201, 202],
];
const cases = typographContent([casePreviewItems[0], casePreviewItems[2], casePreviewItems[1]]);

export const metadata: Metadata = {
  title: t(1),
  description: t(4),
  robots: { index: false, follow: false },
};

export default function TruckRoutesPage() {
  return <main className={styles.page}>
    <Hero title={t(1)} description={t(4)} actions={[{ kind: "primary", label: buttonLabel(7), href: "#lead-form" }]} media={{ kind: "decorative", alt: "", desktop: { src: "/images/hero/truck-route/truck-route-desktop.png", placement: "contain" }, mobile: { src: "/images/hero/truck-route/truck-route-mobile.png", placement: "contain" } }} />
    <MainValues id="main-values" items={[[10, 11], [12, 13], [14, 15], [16, 17]].map(([a, b], i) => ({ ...pair(a, b), iconSrc: `/icons/benefits/blue icons 3d/96px/${valueIcons[i]}.png` }))} />
    <AudienceScenarios id="problems" title={t(20)} description={t(23)} items={[26, 27, 28, 29, 30, 31].map(t)} image={{ desktop: "/images/audience-scenarios/truck route/truck-desktop.webp", mobile: "/images/audience-scenarios/truck route/truck-mobile.webp", alt: "" }} />
    <TechnicalDemonstration id="technical-demonstration" title={t(35)} description={t(38)} glowSrc="/images/technical-demonstration/constructor map/glow.png" image={{ desktop: "/images/technical-demonstration/truck route/Truck Route API_desktop.png", mobile: "/images/technical-demonstration/truck route/Truck Route API_mobile.png", alt: "Интерфейс планирования и контроля грузового рейса на карте" }} />
    <MainValues id="demo-services" orientation="horizontal" appearance="plain" items={[[41, 42], [43, 44], [45, 46]].map(([a, b]) => pair(a, b))} />
    <IconFeatureCards id="audiences" title={t(49).replace("IconFeatureCardsЗаголовок: ", "")} items={audiences.map(([a, b], i) => ({ ...pair(a, b), iconSrc: commonIcon(audienceIcons[i]) }))} />
    <TimedTabs id="tasks" title={t(71)} items={tabs.map(([a, b], i) => ({ id: `task-${i + 1}`, title: t(a), caption: t(b), iconSrc: commonIcon(tabIcons[i]), imageSrc: tabImageSrc(i), mobileImageSrc: tabImageSrc(i, true), imageAlt: t(a) }))} />
    <IntermediateCta id="demo-cta" title={t(95)} primaryAction={{ label: buttonLabel(98), href: "#lead-form" }} image={{ desktop: "/images/intermediate-cta/geoflow-route-desktop.png", mobile: "/images/intermediate-cta/geoflow-route-mobile.png", alt: "", fit: "contain" }} />
    <ImageFeatureCards id="services" title={t(101).replace("Заголовок: ", "")} description={t(102)} columns={3} items={services.map(([a, b, desktop, mobile, href]) => ({ ...pair(a, b), ...apiImage(desktop, mobile), action: { label: "Подробнее", href } }))} />
    <CtaStrip id="services-cta" text={t(122)} action={{ label: buttonLabel(123), href: "#lead-form" }} />
    <StartWork id="start-work" title={t(126).replace("Заголовок: ", "")} slider items={steps.map(([a, b]) => ({ heading: t(a).replace(/^\d+\. /, ""), text: t(b) }))} />
    <SchemeDemonstration id="integration-scheme" title="" items={[]} visualOnly image={{ desktop: "/images/scheme-demonstration/truck route/scheme-api-truck-desktop-v3.webp", mobile: "/images/scheme-demonstration/truck route/scheme-api-truck-mobile-v3.webp", alt: "От адресов и параметров грузовиков до маршрута и сравнения плана с фактом" }} footer={{ text: typographContent("Выбор машины, выдача задания и сравнения результата — в вашей системе TMS. API 2ГИС дают адреса и карты.") }} />
    <DeploymentOptions id="deployment" variant="narrative" title={t(143).replace("Заголовок: ", "")} cloud={{ name: t(147), badge: "Cloud", description: t(148), image: { desktop: "/images/deployment-options/narrative/Cloud-image.png", mobile: "/images/deployment-options/narrative/Cloud-image-mobile.png", alt: "" }, action: { label: buttonLabel(149), href: "#lead-form" } }} onPremise={{ name: t(151), badge: "On-Premise", description: t(152), image: { desktop: "/images/deployment-options/narrative/On-premise-image.png", mobile: "/images/deployment-options/narrative/On-premise-image-mobile.png", alt: "" }, action: { label: "Подробнее", href: "https://dev.2gis.ru/onpremise" } }} />
    <Reasons id="reasons" twoAcross title={t(156).replace("Заголовок: ", "")} items={[158, 161, 164, 167].map((n, i) => ({ text: t(n), description: t(n + 1), iconSrc: `/icons/benefits/green icons 3d/${["database", "hand", "target", "handshake"][i]}.png` }))} />
    <Cases id="cases" title="Как решения 2ГИС помогают нашим клиентам" items={cases} allCases={{ label: "Больше кейсов", href: "https://dev.2gis.ru/cases" }} />
    <Faq title="Вопросы и ответы" items={faqLines.map(([q, a]) => ({ question: t(q), answer: t(a).replace("Дальше блок формы LeadForm и футер", "") }))} />
    <LeadForm title="Расскажите о задаче — поможем её решить" productId="truck-routes-api" productLabel={t(1)} submitLabel="Отправить заявку" />
  </main>;
}
