import type { CaseItem } from "../components/cases/Cases";

export const customerCases: Record<"restaurant" | "pharmacy" | "cafe", CaseItem> = {
  restaurant: {
    title: "Выбираем помещение для ресторана",
    description: "Анализируем с помощью 2ГИС Про спрос, цены на аренду недвижимости, конкурентов в сегменте «Грузинская кухня» по среднему чеку, рейтингу отзывов и трафику.",
    href: "https://dev.2gis.ru/cases/georgian_restaurant_2gispro",
    image: "/images/cases/restaurant.webp",
    categories: ["Общепит", "Недвижимость", "Бизнес"],
    products: ["2ГИС Про"],
  },
  pharmacy: {
    title: "Карта для интернет-аптеки Мегаптека.ру",
    description: "Иммерсивная карта помогает клиентам Мегаптеки выбирать ближайшую аптеку для самовывоза, а переход на API и SDK 2ГИС оказался выгодным для сервиса с большой аудиторией.",
    href: "https://dev.2gis.ru/cases/megapteka_api",
    image: "/images/cases/megapteka.webp",
    categories: ["E-commerce", "Ритейл", "Бизнес"],
    products: ["API и SDK", "Mobile SDK", "API карт", "API поиска"],
  },
  cafe: {
    title: "Как выбрать помещение для нового кафе",
    description: "Выбираем с помощью 2ГИС Про помещение для открытия кафе быстрого питания в Москве, учитывая конкурентную ситуацию, пеший трафик в разные часы и цены на доступные помещения.",
    href: "https://dev.2gis.ru/cases/cafe_2gispro",
    image: "/images/cases/cafe.webp",
    categories: ["Общепит", "Бизнес", "Недвижимость"],
    products: ["2ГИС Про"],
  },
};
