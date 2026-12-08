import type { DeploymentOptionsProps } from "../components/deployment-options/DeploymentOptions";

export const deploymentOptionsPreview: DeploymentOptionsProps = {
  title: "Способы развёртывания",
  cloud: {
    name: "В облаке",
    badge: "Cloud",
    benefits: [
      "Доступно за минуты",
      "Быстрый запуск и масштабирование",
      "Высокая производительность",
      "Моментальное бесшовное обновление данных",
    ],
    action: { label: "Начать бесплатно", href: "https://platform.2gis.ru/" },
  },
  onPremise: {
    name: "Локально",
    badge: "On-Premise",
    benefits: [
      "Полный контроль над данными и сервисами",
      "Гибкая настройка под инфраструктуру заказчика",
      "Соответствие требованиям безопасности",
      "Регулярное обновление данных",
    ],
    action: { label: "Подробнее", href: "https://dev.2gis.ru/onpremise" },
  },
};
