import type { ImageFeatureCardItem } from "../components/image-feature-cards/ImageFeatureCards";

const imageBase = "/images/image-feature-cards/retail-tech-hub";

// Prefer verified product pages; services without a landing link to their own docs.
const productPages: Record<string, NonNullable<ImageFeatureCardItem["action"]>> = {
  "map-tiles-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/map-tiles" },
  "static-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/map" },
  "mobile-sdk": { label: "Подробнее", href: "https://dev.2gis.ru/api/mobile-sdk" },
  "routing-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/routing-api" },
  "distance-matrix-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/matrix-api" },
  "tsp-api": { label: "Подробнее", href: "https://docs.2gis.com/api/navigation/tsp/overview" },
  "isochrone-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/isochrone-api" },
  "map-matching-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/map-matching" },
  "radar-api": { label: "Подробнее", href: "https://docs.2gis.com/api/navigation/radar/overview" },
  "suggest-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/suggest-api" },
  geocoder: { label: "Подробнее", href: "https://dev.2gis.ru/api/geocoder" },
  "places-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/places-api" },
  "markers-api": { label: "Подробнее", href: "https://docs.2gis.com/api/search/markers/overview" },
  "categories-api": { label: "Подробнее", href: "https://dev.2gis.ru/api/catalog" },
};

const service = (title: string, description: string, imageName: string, hasMobileImage = true, imageVersion?: string): ImageFeatureCardItem => ({
  title,
  description,
  imageSrc: `${imageBase}/${imageName}-desktop.webp${imageVersion ? `?v=${imageVersion}` : ""}`,
  mobileImageSrc: hasMobileImage ? `${imageBase}/${imageName}-mobile.webp${imageVersion ? `?v=${imageVersion}` : ""}` : undefined,
  imageAlt: `Пример работы ${title}`,
  action: productPages[imageName],
});

// Existing 14-card layout and grouping with copy from the editor column.
export const retailApiGroups = [
  {
    title: "Карты",
    items: [
      service("Map Tiles API / MapGL JS API", "Интерактивная карта магазинов, ПВЗ, зон доставки и курьеров на сайте и во внутренних сервисах", "map-tiles-api"),
      service("Raster Tiles API / Static API", "Растровые карты и статичные изображения для внутренних систем, карточек пунктов и уведомлений", "static-api"),
      service("Mobile SDK", "Карты, поиск и навигация для мобильных приложений покупателей и курьеров", "mobile-sdk", false),
    ],
  },
  {
    title: "Маршруты и доставка",
    items: [
      service("Routing API", "Маршруты, расстояние и время в пути с учётом дорожной обстановки", "routing-api"),
      service("Distance Matrix API", "Сравнение времени пути между магазинами, складами, курьерами и адресами заказов", "distance-matrix-api"),
      service("TSP API", "Распределение адресов между исполнителями и оптимизация порядка объезда", "tsp-api"),
      service("Isochrone API", "Зоны доставки и доступности по времени в пути", "isochrone-api"),
      service("Map Matching API", "Восстановление наиболее вероятного автомобильного маршрута по GPS-точкам для анализа поездок", "map-matching-api"),
      service("Radar API", "Определение местоположения устройства при слабом спутниковом сигнале", "radar-api"),
    ],
  },
  {
    title: "Поиск и геоданные",
    items: [
      service("Suggest API", "Подсказки адресов и мест при оформлении заказа", "suggest-api"),
      service("Geocoder API", "Преобразование адресов в координаты и обратно", "geocoder"),
      service("Places API", "Поиск организаций, магазинов и объектов инфраструктуры для клиентских сервисов и аналитики", "places-api"),
      service("Markers API", "Поиск и отображение ваших объектов на карте, в том числе точек самовывоза", "markers-api"),
      service("Categories API / Regions API", "Данные о категориях и регионах для уточнения поиска", "categories-api", true, "20261221-0949"),
    ],
  },
];
