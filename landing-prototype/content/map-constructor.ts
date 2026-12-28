import type { HeroProps } from "../components/hero/Hero";
import type { HeroVariant2Props } from "../components/hero/HeroVariant2";
import type { MainValuesProps } from "../components/main-values/MainValues";
import type { ImageFeatureCardsProps } from "../components/image-feature-cards/ImageFeatureCards";
import type { IntermediateCtaProps } from "../components/intermediate-cta/IntermediateCta";
import type { TechnicalDemonstrationProps } from "../components/technical-demonstration/TechnicalDemonstration";
import type { StartWorkProps } from "../components/start-work/StartWork";
import type { ReasonsProps } from "../components/reasons/Reasons";
import type { FaqProps } from "../components/faq/Faq";
import type { LeadFormProps } from "../components/lead-form/LeadForm";

const constructorUrl = "https://makemap.2gis.ru/";
const heroTitle = "Конструктор карт 2ГИС для сайтов";
const heroDescription = "Карта с метками, линиями и областями для встраивания на сайт. Бесплатно и без программирования.";
const createMapAction = { kind: "primary", label: "Создать карту", href: constructorUrl } as const;
const documentationAction = { kind: "secondary", label: "Документация", href: "https://docs.2gis.com/" } as const;

export const hero: HeroProps = {
  title: heroTitle,
  description: heroDescription,
  actions: [createMapAction, documentationAction],
  media: {
    kind: "meaningful",
    alt: "Объёмная иллюстрация карты с метками и маршрутами",
    desktop: { src: "/images/hero/constructor-map/constructor-desktop.png", placement: "contain" },
    mobile: { src: "/images/hero/constructor-map/constructor-mobile.png", placement: "contain" },
  },
};

export const heroVariant2: HeroVariant2Props = {
  title: heroTitle,
  description: heroDescription,
  actions: [documentationAction, createMapAction],
  image: {
    src: "/images/hero/variant-2/map-desktop.png",
    mobileSrc: "/images/hero/variant-2/mobile/map-mobile.png",
    alt: "Карта с отмеченными областями и инструментами Конструктора карт",
  },
  gridSrc: "/images/hero/variant-2/grid.png",
  glowSrc: "/images/hero/variant-2/light.png",
  mobileBackgroundSrc: "/images/hero/variant-2/mobile/grid-glow.png",
};

export const mainValues: MainValuesProps = {
  title: "Покажите на карте всё, что нужно вашим клиентам и посетителям",
  items: [
    { title: "Адреса и филиалы", description: "Отметьте офисы, магазины и пункты выдачи с названиями и пояснениями к каждой точке", iconSrc: "/icons/benefits/blue icons 3d/96px/marker.png" },
    { title: "Как пройти или проехать", description: "Нарисуйте маршрут от остановки, обозначьте вход, парковку или место встречи на карте", iconSrc: "/icons/benefits/blue icons 3d/96px/map_marker.png" },
    { title: "Территории и зоны", description: "Выделите зону обслуживания, территорию мероприятия или нужный участок с помощью фигур", iconSrc: "/icons/benefits/blue icons 3d/96px/eye.png" },
  ],
};

export const imageFeatureCards: ImageFeatureCardsProps = {
  id: "image-feature-cards",
  title: "Все инструменты для создания карты",
  items: [
    { title: "Метки с информацией", description: "Добавьте отметки по адресу или на карте — с подписями и описаниями", imageSrc: "/images/image-feature-cards/constructor-map/constructor-desktop-1.png", mobileImageSrc: "/images/image-feature-cards/constructor-map/constructor-mobile-1.png", imageAlt: "Карта с метками и карточкой объекта" },
    { title: "Линии и области", description: "Рисуйте линии, круги, прямоугольники и многоугольники. Настраивайте цвет и оформление фигур", imageSrc: "/images/image-feature-cards/constructor-map/constructor-desktop-2.png", mobileImageSrc: "/images/image-feature-cards/constructor-map/constructor-mobile-2.png", imageAlt: "Линии и области на карте" },
    { title: "Объекты под контролем", description: "Выбирайте объекты в списке или на карте, меняйте настройки и порядок наложения", imageSrc: "/images/image-feature-cards/constructor-map/constructor-desktop-3.png", mobileImageSrc: "/images/image-feature-cards/constructor-map/constructor-mobile-3.png", imageAlt: "Редактирование объектов на карте" },
    { title: "Размер карты для сайта", description: "Настройте ширину и высоту карты и получите готовый код для вставки", imageSrc: "/images/image-feature-cards/constructor-map/constructor-desktop-4.png", mobileImageSrc: "/images/image-feature-cards/constructor-map/constructor-mobile-4.png", imageAlt: "Настройка размеров карты и код для встраивания" },
  ],
};

export const intermediateCta: IntermediateCtaProps = {
  title: "Карта 2ГИС на вашем сайте за несколько минут",
  primaryAction: { label: "Создать карту", href: constructorUrl },
  image: {
    desktop: "/images/intermediate-cta/geoflow-route-desktop.png",
    mobile: "/images/intermediate-cta/geoflow-route-mobile.png",
    alt: "",
  },
};

export const technicalDemonstration: TechnicalDemonstrationProps = {
  title: "Один кабинет для конструктора карт, стилей и API-ключей",
  description: "В Менеджере Платформы 2ГИС собраны все инструменты: конструктор карт, редактор стилей, управление ключами и статистика",
  action: { label: "Получить демо-ключ", href: "https://platform.2gis.ru/" },
  variant: "framed",
  glowSrc: "/images/technical-demonstration/constructor map/glow.png",
  image: {
    desktop: "/images/technical-demonstration/constructor map/api-key-desktop.png",
    mobile: "/images/technical-demonstration/constructor map/api-key-mobile.png",
    alt: "Менеджер Платформы с настройками ключей API, редактором стилей и картой",
  },
};

export const startWork: StartWorkProps = {
  title: "От идеи до карты за несколько минут",
  items: [
    { heading: "Найдите место", text: "Откройте Конструктор карт и выберите нужный адрес или объект" },
    { heading: "Нанесите объекты", text: "Добавьте метки, линии и области. Настройте подписи, описания и оформление." },
    { heading: "Регистрация", text: "Создайте аккаунт в Менеджере Платформы 2ГИС для сохранения и управления картами" },
    { heading: "Вставьте карту", text: "Задайте размер, получите код и добавьте его в HTML страницы" },
  ],
  action: { label: "Открыть конструктор", href: "https://platform.2gis.ru/ru/my-maps" },
};

export const reasons: ReasonsProps = {
  title: "Четыре причины выбрать 2ГИС",
  items: [
    { iconSrc: "/icons/benefits/green icons 3d/database.png", text: "В основе всех решений — данные, которые мы сами собираем и обновляем" },
    { iconSrc: "/icons/benefits/green icons 3d/hand.png", text: "С 1999 года работаем с данными, которым можно верить" },
    { iconSrc: "/icons/benefits/green icons 3d/target.png", text: "95% — точность данных 2ГИС. Объясняем, как мы этого добились", href: "https://dev.2gis.ru/company", target: "_blank" },
    { iconSrc: "/icons/benefits/green icons 3d/handshake.png", text: "Нам доверяют тысячи клиентов в России и странах СНГ" },
  ],
};

export const faq: FaqProps = {
  title: "Вопросы и ответы",
  items: [
    { question: "Что такое Конструктор карт 2ГИС?", answer: "Бесплатный инструмент для создания карты с собственными объектами/ метками, линиями и областями. Готовую карту можно встроить в сайт без программирования." },
    { question: "Нужны ли знания программирования?", answer: "Нет. Создать карту и получить код можно без навыков разработки. Для размещения на сайте потребуется доступ к редактированию HTML или помощь администратора." },
    { question: "Как вставить готовую карту на сайт?", answer: "Нажмите «Получить код» в конструкторе, скопируйте его и добавьте в HTML-блок на странице." },
    { question: "Чем конструктор отличается от Редактора стилей?", answer: "Конструктор нужен для добавления своих объектов и встраивания карты на сайт, редактор стилей — для изменения внешнего вида базовой карты в продуктах, использующих API карт 2ГИС." },
  ],
};

export const leadForm: LeadFormProps = {
  title: "Расскажите о задаче — поможем её решить",
  productId: "map-constructor",
  productLabel: "Конструктор карт 2ГИС",
};
