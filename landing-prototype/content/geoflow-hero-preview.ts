import type { HeroProps } from "../components/hero/Hero";
import type { MainValuesProps } from "../components/main-values/MainValues";
import type { StartWorkProps } from "../components/start-work/StartWork";
import type { FaqProps } from "../components/faq/Faq";
import type { ImageFeatureCardsProps } from "../components/image-feature-cards/ImageFeatureCards";
import type { IconFeatureNumbersProps } from "../components/icon-feature-numbers/IconFeatureNumbers";
import type { DeliveryScenariosProps } from "../components/delivery-scenarios/DeliveryScenarios";
import type { IntermediateCtaProps } from "../components/intermediate-cta/IntermediateCta";
import type { AudienceScenariosProps } from "../components/audience-scenarios/AudienceScenarios";
import type { NumericFactsProps } from "../components/numeric-facts/NumericFacts";

export const hero: HeroProps = {
  eyebrow: "Бесплатно до 28 февраля 2027 года",
  eyebrowIconSrc: "/icons/geoflow-holiday/snowflake-stroke.svg",
  title: "Планируйте маршруты вашей доставки за минуты",
  titleBreakAfter: "маршруты",
  description: "Соберите заказы, задайте время доставки и получите готовые маршруты на завтра, неделю или месяц вперёд с сервисом 2ГИС ГеоПоток",
  offerTitle: "До 3 месяцев за 0 ₽ новым клиентам сервиса 2ГИС ГеоПоток",
  offerNote: "Акция действует с 1 декабря 2026 года по 28 февраля 2027 года",
  actions: [
    { kind: "primary", label: "Подготовить маршрут", href: "https://geoflow.2gis.ru/auth/register?utm_content=landing_page&utm_source=dev.2gis-geoflow&utm_medium=dev.2gis-geoflow&utm_campaign=dev.2gis-geoflow", target: "_blank" },
    { kind: "secondary", label: "Посмотреть, как считается маршрут", video: { title: "Как строится маршрут в ГеоПотоке", src: "/videos/geoflow-hero-preview/geoflow-route-demo-final.mp4", poster: "/videos/geoflow-hero-preview/route-building-poster.png?v=20261203-optimized" } },
  ],
  media: {
    kind: "meaningful",
    video: "/videos/geoflow-hero-preview/christmas-tree.webm?v=20261204-compact",
    desktop: { src: "/images/hero/geopotok-actions/Christmas-tree-desktop.png?v=20261201", placement: "contain" },
    mobile: { src: "/images/hero/geopotok-actions/Christmas-tree-mobile.png?v=20261201", placement: "contain" },
    alt: "Зелёная новогодняя ёлка в форме маршрута с метками ГеоПотока",
  },
};

export const keyPoints: MainValuesProps = {
  id: "key-points",
  orientation: "horizontal",
  items: [
    { title: "До 3 месяцев за 0 ₽", description: "Для новых клиентов", iconSrc: "/icons/benefits/blue icons 3d/96px/clock blue.png" },
    { title: "До 5 курьеров", description: "Вместе с диспетчером", iconSrc: "/icons/benefits/blue icons 3d/96px/courier.png" },
    { title: "Без ограничений", description: "На количество маршрутов", iconSrc: "/icons/benefits/blue icons 3d/96px/gear.png" },
  ],
};

export const audienceScenarios: AudienceScenariosProps = {
  id: "audience-scenarios",
  title: "Подключите команду и планируйте маршруты заранее",
  description: "Подключитесь к 2ГИС ГеоПотоку, подготовьте маршрут следующего рабочего дня/недели/месяца",
  panelTitle: "Что входит",
  items: [
    "Планирование и перепланирование маршрутов",
    "Мобильное приложение с навигатором для курьеров",
    "Выгрузка построенных маршрутов в Excel",
    "Сравнение плана и факта",
  ],
  image: {
    desktop: "/images/audience-scenarios/geopotok/geopotok-image-desktop.png?v=20261127",
    mobile: "/images/audience-scenarios/geopotok/geopotok-image-mobile.png?v=20261127",
    alt: "Мобильный навигатор курьера на фоне карты с маршрутами доставки",
  },
};

export const workflow: StartWorkProps = {
  id: "workflow",
  title: "От списка заказов до маршрута в телефоне",
  description: "Логист готовит план на завтра, курьеры начинают день с распределенными задачами",
  desktopColumns: 2,
  items: [
    {
      heading: "Загрузите заказы",
      text: "Добавьте адреса через веб-панель или публичный API, укажите время доставки и особенности заказа",
    },
    {
      heading: "Рассчитайте маршруты",
      text: "Система распределит точки с учётом временных окон заказов, параметров груза, навыков курьеров, параметров транспорта, параметров складов и способа оптимизации",
    },
    {
      heading: "Передайте план курьерам",
      text: "Каждый сотрудник увидит свой порядок адресов и задачи в мобильном приложении",
    },
    {
      heading: "Следите за выполнением",
      text: "Веб-панель показывает маршруты и статус задач на карте в течение рабочего дня",
    },
  ],
};

export const deliveryScenarios: DeliveryScenariosProps = {
  id: "delivery-scenarios",
  title: "Сценарий для доставки, где важно выполнить задачу вовремя",
  description: "Сценарии для команд, которые сейчас распределяют заказы в CRM, Service desk, таблицах, мессенджерах и по телефону",
  items: [
    { title: "Интернет-магазины с собственной доставкой", color: "#12951a", iconSrc: "/icons/scenarios/24/shopping-bag-fill.svg", situation: "Вечером заказы нужно распределить по районам", automation: "Постройте маршруты, чтобы утром каждый курьер получил свой план" },
    { title: "Подарки и праздничная атрибутика", color: "#f4776e", iconSrc: "/icons/scenarios/24/star-fill.svg", situation: "В пиковый день адресов больше, а подарок нужен к точному времени", automation: "Задайте время доставки — маршрут учтёт временные окна" },
    { title: "Дистрибьюторы", color: "#ffbf45", iconSrc: "/icons/scenarios/24/truck-3t-fill.svg", situation: "Товар нужно забрать у производителя и развезти по торговым точкам. У каждой — своё время приёмки.", automation: "Рассчитайте маршрут от производителя до торговых точек с учётом времени доставки" },
    { title: "Документы и полиграфия", color: "#65aaff", iconSrc: "/icons/scenarios/24/document-text-fill.svg", situation: "Оригиналы и тиражи нужно передать в офисы до конца рабочего дня", automation: "Укажите сроки доставки для каждого получателя при построении маршрута" },
    { title: "Строительные и хозяйственные магазины", color: "#a892ff", iconSrc: "/icons/scenarios/24/wrench-fill.svg", situation: "В фургон помещается не всё: важно, что и в каком порядке везти", automation: "Группируйте точки по объёму заказа и району доставки" },
    { title: "Зоомагазины и ветаптеки", color: "#ef75b0", iconSrc: "/icons/scenarios/24/teddybear-head-fill.svg", situation: "Корм заказывают регулярно, по одним и тем же адресам", automation: "Добавляйте повторные доставки в маршрут в один клик" },
    { title: "Цветы и флористика", color: "#40c4b3", iconSrc: "/icons/scenarios/24/flower-fill.svg", situation: "Букет нужен к часу, а получателя может не быть дома", automation: "Задайте временное окно и запас времени на вручение при построении маршрута" },
    { title: "Фермерские продукты и подписки", color: "#a5d65b", iconSrc: "/icons/scenarios/24/fork-knife-fill.svg", situation: "Каждую неделю — одни и те же клиенты в разных районах", automation: "Сохраните регулярные маршруты и повторяйте их по расписанию" },
    { title: "Аптеки и медтовары", color: "#59bed4", iconSrc: "/icons/scenarios/24/pills-fill.svg", situation: "Часть заказов срочные, часть — плановые на день", automation: "Поставьте срочные точки в начало маршрута" },
    { title: "Коммунальные службы и управляющие компании", color: "#f4a261", iconSrc: "/icons/scenarios/24/city-fill.svg", situation: "В течение дня поступили срочные заявки. Нужно определить ответственных.", automation: "Перепланирование списка задач с учётом доступных исполнителей и отправка им уведомлений об изменениях" },
  ],
};

export const capabilities: ImageFeatureCardsProps = {
  id: "capabilities",
  title: "Логист работает в браузере, курьер в приложении",
  titleBreakBefore: "курьер",
  description: "Планирование и контроль остаются в веб-панели, маршрут сотрудника всегда под рукой",
  items: [
    {
      title: "Веб-панель администратора",
      description: "Управляйте маршрутами и загрузкой курьеров, отслеживайте точки доставки и порядок их посещения на карте. Настраивайте временные окна и контролируйте статус задач в реальном времени.",
      imageSrc: "/images/image-feature-cards/geopotok-actions/Web-logistics-desktops.png",
      mobileImageSrc: "/images/image-feature-cards/geopotok-actions/Web-logistics-mobile-2.png",
      imageAlt: "Маршруты курьеров и точки доставки на карте веб-панели",
    },
    {
      title: "Приложение курьера",
      description: "Получайте готовую последовательность адресов на рабочий день и детальный список задач для каждой точки. Удобный мобильный интерфейс поможет эффективно выполнять работу без лишних действий.",
      imageSrc: "/images/image-feature-cards/geopotok-actions/Web-logistics-desktop.png",
      mobileImageSrc: "/images/image-feature-cards/geopotok-actions/Web-logistics-mobile.png",
      imageAlt: "Маршрут курьера на карте в мобильном приложении",
    },
  ],
};

export const workTools: IconFeatureNumbersProps = {
  id: "work-tools",
  title: "Рабочие инструменты для логиста и курьеров",
  items: [
    {
      title: "Веб-панель администратора",
      description: "Удобная загрузка заказов, настройка расчёта и контроль на карте",
      iconSrc: "/icons/feature-cards/image-stroke.svg",
    },
    {
      title: "Простое мобильное приложение сотрудника",
      description: "Маршрут, список точек и задачи курьера на Android 10 и iOS",
      iconSrc: "/icons/feature-cards/point-top-right-to-bottom-left-fill.svg",
    },
    {
      title: "Публичный API",
      description: "Передача заказов из вашей учётной системы. Настройка обмена выполняется отдельно.",
      iconSrc: "/icons/feature-cards/globe-stroke.svg",
      action: { label: "Публичный API", href: "https://docs.2gis.com/logistics/api/overview", target: "_blank" },
    },
  ],
  metrics: [
    { value: "до 350", label: "задач в одном маршрутном плане" },
    { value: "до 200", label: "исполнителей в одном маршруте" },
  ],
  note: "В рамках акции доступ предоставляется до пяти исполнителей (курьеров)",
};

export const faq: FaqProps = {
  id: "faq",
  title: "Вопросы и ответы",
  defaultOpenIndex: 0,
  items: [
    { question: "Что будет после окончания акции?", answer: "По окончании акции аккаунт станет неактивным. Все данные сохранятся: вы сможете приобрести полный доступ и продолжить работу с созданными маршрутами или просматривать ретроспективные данные" },
    { question: "Что делать, если нужно больше 5 курьеров?", answer: "Свяжитесь с менеджером 2ГИС по контактам, указанным в личном кабинете. Менеджер предложит решение для вашей команды" },
    { question: "Где посмотреть, сколько времени осталось до окончания акции?", answer: "Оставшийся срок участия отображается в личном кабинете вашего профиля" },
    { question: "Как узнать цену и купить полный доступ?", answer: "Обратитесь к команде менеджеров 2ГИС. Они расскажут о тарифах, помогут выбрать подходящий вариант и при необходимости подготовят коммерческое предложение. Контакты менеджера доступны в личном кабинете" },
    { question: "Что входит в акционный доступ?", answer: "Доступ не более чем для 5 исполнителей и одного главного веб-пользователя. Количество построений маршрутов не ограничено. Одна компания может участвовать в акции один раз" },
    { question: "До какого числа действует акция?", answer: "Акция действует с 1 декабря 2026 года по 28 февраля 2027. Оставшееся время участия можно посмотреть в личном кабинете" },
    { question: "Что нужно сделать, чтобы участвовать?", answer: "Достаточно зарегистрироваться в сервисе в период действия акции. Бесплатный доступ откроется до 28 февраля 2027 года независимо от даты регистрации на срок до 3 месяцев с даты регистрации, но не менее 14 дней" },
    { question: "Что делать, если не получается решить задачу или нужна дополнительная функция?", answer: "Продукт создавался с учётом разных процессов компаний. Если ваш сценарий не удалось настроить, обратитесь в техническую поддержку. Команда поможет разобраться в задаче и обсудить возможное решение вашей бизнес-потребности. Контакты поддержки находятся в профиле компании" },
    { question: "Как добавить заказы?", answer: "Адреса и задачи можно добавить вручную, загрузить через веб-панель или передать через публичный API" },
    { question: "Нужна ли интеграция с учётной системой?", answer: "Для начала работы можно использовать веб-панель. Передачу заказов из учётной системы можно настроить через публичный API" },
    { question: "На каких устройствах работает приложение курьера?", answer: "Приложение курьера работает на Android 10 и выше, а также на iOS" },
    { question: "Сколько занимает внедрение?", answer: "Подключиться и начать работать можно сразу после регистрации в продукте" },
  ],
};

export const numericFacts: NumericFactsProps = {
  id: "implementation-results",
  title: "Результаты внедрения",
  items: [
    { value: "≥ 3 раза", label: "сокращение времени на планирование задач и контроль выполнения" },
    { value: "до 60%", label: "уменьшение опозданий по заказам" },
    { value: "до 25%", label: "рост эффективности персонала" },
    { value: "до 30%", label: "экономия затрат на логистику", footnote: "За счёт оптимизации времени сотрудников, сокращения маршрутов и, как следствие, расходов на ГСМ." },
  ],
};

export const connectCta: IntermediateCtaProps = {
  id: "connect",
  title: "Подготовьте маршруты следующего рабочего дня",
  description: "Оставьте рабочие контакты, чтобы обсудить подключение команды к ГеоПотоку",
  primaryAction: {
    label: "Подготовить маршрут",
    href: "https://geoflow.2gis.ru/auth/register?utm_content=landing_page&utm_source=dev.2gis-geoflow&utm_medium=dev.2gis-geoflow&utm_campaign=dev.2gis-geoflow",
    target: "_blank",
  },
  image: {
    desktop: "/images/intermediate-cta/geoflow-route-desktop.png",
    mobile: "/images/intermediate-cta/geoflow-route-mobile.png",
    alt: "",
    fit: "contain",
  },
};
