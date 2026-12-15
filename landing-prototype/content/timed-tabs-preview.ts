import type { TimedTabsProps } from "../components/timed-tabs/TimedTabs";

const icons = "/icons/timed-tabs";
const images = "/images/timed-tabs/preview";

export const timedTabsPreview: TimedTabsProps = {
  id: "timed-tabs-demo",
  title: "Как карта помогает работать с городом",
  description: "Шесть этапов демонстрации: выберите любой или дождитесь автоматического переключения",
  items: [
    { id: "plan", title: "Планирование маршрутов", iconSrc: `${icons}/route.svg`, imageSrc: `${images}/plan.webp`, imageAlt: "Карта города для планирования маршрута", caption: "Нанесите точки на карту и подготовьте маршрут" },
    { id: "track", title: "Отслеживание объектов", iconSrc: `${icons}/location.svg`, imageSrc: `${images}/track.webp`, imageAlt: "Карта с отмеченными объектами и счётчиком детекций", imagePosition: "right center", caption: "Отслеживайте найденные объекты и связанные с ними события на карте" },
    { id: "share", title: "Передача маршрута команде", iconSrc: `${icons}/share.svg`, imageSrc: `${images}/share.webp`, imageAlt: "Интерфейс карты с данными маршрута", caption: "Передайте подготовленный маршрут коллегам и продолжайте работу в едином пространстве" },
    { id: "capture", title: "Загрузка изображений", iconSrc: `${icons}/image.svg`, imageSrc: `${images}/capture.webp`, imageAlt: "Картографический интерфейс с изображениями", caption: "Добавьте изображения к точкам и сохраните контекст каждого участка" },
    { id: "result", title: "Анализ результатов", iconSrc: `${icons}/flag.svg`, imageSrc: `${images}/result.webp`, imageAlt: "Карта с результатами анализа", imagePosition: "right center", caption: "Сравните данные по районам и выделите места, которым требуется внимание" },
    { id: "report", title: "Отчёт на карте", iconSrc: `${icons}/flag.svg`, imageSrc: `${images}/report.webp`, imageAlt: "Итоговая карта в интерфейсе конструктора", caption: "Соберите результаты на одной карте, чтобы показать их команде" },
  ],
};
