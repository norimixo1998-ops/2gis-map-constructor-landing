import { customerCases } from "./customer-cases";

// Структурированный контент страницы. Исходный бриф сохранён в truck-routes-copy.json.
export type CopyPair = { title: string; description: string };
export type IconCopyPair = CopyPair & { iconSrc: string };
export type TruckRoutesCopy = {
  hero: { title: string; description: string; actionLabel: string };
  mainValues: { items: IconCopyPair[] };
  problems: { title: string; description: string; items: string[] };
  demonstration: { title: string; description: string; features: CopyPair[] };
  audiences: { title: string; items: IconCopyPair[] };
  tasks: { title: string; items: (CopyPair & { id: string; iconSrc: string; imageSrc: string; mobileImageSrc: string; imageAlt: string })[] };
  demonstrationCta: { title: string; actionLabel: string };
  services: { title: string; description: string; items: (CopyPair & { imageSrc: string; mobileImageSrc: string; imageAlt: string; action: { label: string; href: string } })[]; cta: { title: string; actionLabel: string } };
  startWork: { title: string; items: { heading: string; text: string }[] };
  integration: { footerText: string };
  deployment: { title: string; cloud: { name: string; description: string; actionLabel: string }; onPremise: { name: string; description: string; actionLabel: string } };
  reasons: { title: string; items: { text: string; description: string; iconSrc: string }[] };
  faq: { items: { question: string; answer: string }[] };
};

export const truckRoutesCopy: TruckRoutesCopy = {
  "hero": {
    "title": "Маршруты для грузового транспорта с API 2ГИС",
    "description": "Оптимизируйте рейсы автопарка с учётом габаритов, массы грузовиков и дорожных ограничений. Распределяйте заказы и контролируйте рейсы в своей TMS.",
    "actionLabel": "Обсудить задачу автопарка"
  },
  "mainValues": {
    "items": [
      {
        "title": "Маршруты с учётом грузовых ограничений",
        "description": "Габариты, масса, нагрузка на ось, пропускные зоны и дорожные ограничения",
        "iconSrc": "/icons/benefits/blue icons 3d/96px/truck.png"
      },
      {
        "title": "Оптимизация рейсов всего автопарка",
        "description": "Распределение адресов с учётом грузоподъёмности, времени погрузки и выгрузки",
        "iconSrc": "/icons/benefits/blue icons 3d/96px/gear.png"
      },
      {
        "title": "Планирование на актуальных данных",
        "description": "Время в пути, расстояния, пробки, адреса и объекты из одного источника",
        "iconSrc": "/icons/benefits/blue icons 3d/96px/database_plus.png"
      },
      {
        "title": "Встраивание в системы компании",
        "description": "API и SDK для TMS, диспетчерских и водительских приложений. Облако или On-Premise",
        "iconSrc": "/icons/benefits/blue icons 3d/96px/sdk.png"
      }
    ]
  },
  "problems": {
    "title": "Где грузовой автопарк теряет деньги",
    "description": "Маршрут легкового автомобиля не всегда подходит грузовику. Запреты проезда, ограничения по массе и высоте, ошибки в адресах и несогласованные окна приёмки приводят к лишним объездам и простоям. При ручном планировании сложнее учесть эти факторы сразу для всего парка и вовремя перестроить рейсы.",
    "items": [
      "Запрещённые участки дорог",
      "Лишний и холостой пробег",
      "Простои на погрузке и выгрузке",
      "Неравномерное использование машин",
      "Опоздания к окнам приёмки",
      "Отклонения от маршрутного плана"
    ]
  },
  "demonstration": {
    "title": "От заявки на перевозку до выполнения рейса",
    "description": "Объедините адреса погрузки и выгрузки, параметры грузовиков и данные о дорожной сети в одной системе. API 2ГИС рассчитывают порядок посещения точек и маршруты, а ваша TMS или диспетчерская система назначает транспорт, передаёт задания водителям и сравнивает план с фактом.",
    "features": [
      {
        "title": "Карты",
        "description": "Отображайте машины, склады, точки разгрузки и рейсы на одной карте"
      },
      {
        "title": "Справочник",
        "description": "Находите адреса грузополучателей, склады, АЗС и другие объекты"
      },
      {
        "title": "Маршруты",
        "description": "Планируйте проезд с учётом параметров грузовика и дорожной обстановки"
      }
    ]
  },
  "audiences": {
    "title": "Сценарии использования 2ГИС API",
    "items": [
      {
        "title": "Грузоперевозчики и экспедиторы",
        "description": "Городские и междугородные рейсы, расчёт пробега и времени в пути до следующей погрузки",
        "iconSrc": "/icons/Сommon icons/24/route-mini-map-stroke.svg"
      },
      {
        "title": "3PL и распределительная логистика",
        "description": "Распределение заявок между грузовиками и многоточечные маршруты со складами и окнами приёмки",
        "iconSrc": "/icons/Сommon icons/24/route-travel-time-stroke.svg"
      },
      {
        "title": "Производители и дистрибьюторы",
        "description": "Развоз от завода или склада до торговых точек и оптовых клиентов",
        "iconSrc": "/icons/Сommon icons/24/map-pins-stroke.svg"
      },
      {
        "title": "Торговые сети",
        "description": "Поставки в магазины по графику с учётом площадок разгрузки и вместимости машин",
        "iconSrc": "/icons/Сommon icons/24/cart-stroke.svg"
      },
      {
        "title": "Строительство и промышленность",
        "description": "Подвоз материалов и оборудования по дорогам, разрешённым для тяжёлого транспорта",
        "iconSrc": "/icons/Сommon icons/24/map-stroke.svg"
      },
      {
        "title": "Разработчики TMS и телематики",
        "description": "Грузовая маршрутизация, геокодирование, карты и восстановление поездок в ваших продуктах",
        "iconSrc": "/icons/Сommon icons/24/gear-stroke.svg"
      }
    ]
  },
  "tasks": {
    "title": "Какие задачи грузового автопарка решают API 2ГИС",
    "items": [
      {
        "title": "Построение грузовых маршрутов с учётом ограничений",
        "description": "Задавайте габариты, массу, нагрузку на ось и пропуска, чтобы маршрут учитывал запреты для грузовиков.",
        "id": "task-1",
        "iconSrc": "/icons/Сommon icons/24/point-bottom-left-to-top-right-fill.svg",
        "imageSrc": "/images/timed-tabs/truck route/route truck_desktop.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/route truck_mobile.webp",
        "imageAlt": "Построение грузовых маршрутов с учётом ограничений"
      },
      {
        "title": "Оптимизация многоточечных рейсов",
        "description": "Распределяйте точки погрузки и выгрузки между машинами с учётом грузоподъёмности, временных окон и смен",
        "id": "task-2",
        "iconSrc": "/icons/Сommon icons/24/map-pins-stroke.svg",
        "imageSrc": "/images/timed-tabs/truck route/point distributions_desktop.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/point distributions_mobile.webp",
        "imageAlt": "Оптимизация многоточечных рейсов"
      },
      {
        "title": "Снижение лишнего пробега",
        "description": "Сравнивайте время и расстояние до заказа для разных машин и складов и сокращайте порожние переезды",
        "id": "task-3",
        "iconSrc": "/icons/Сommon icons/24/ruler-fill.svg",
        "imageSrc": "/images/timed-tabs/truck route/comparison of cars_desktop.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/comparison of cars_mobile.webp",
        "imageAlt": "Снижение лишнего пробега"
      },
      {
        "title": "Прогноз времени прибытия (ETA)",
        "description": "Рассчитывайте время в пути по текущим пробкам или статистике и обновляйте прогноз при изменении обстановки",
        "id": "task-4",
        "iconSrc": "/icons/Сommon icons/24/clock-stroke.svg",
        "imageSrc": "/images/timed-tabs/truck route/Time_desktop.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/Time_mobile-v2.webp",
        "imageAlt": "Прогноз времени прибытия (ETA)"
      },
      {
        "title": "Планирование затрат на рейс",
        "description": "Сравнивайте варианты проезда, исключайте платные и грунтовые дороги и передавайте данные в свою модель себестоимости",
        "id": "task-5",
        "iconSrc": "/icons/Сommon icons/24/percent-rectangle-stroke.svg",
        "imageSrc": "/images/timed-tabs/truck route/route comparison_desktop.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/route comparison_mobile.webp",
        "imageAlt": "Планирование затрат на рейс"
      },
      {
        "title": "Удобная навигация для водителя",
        "description": "Встраивайте карту, поиск и грузовые маршруты в рабочее приложение, чтобы задания и путь были в одном окне",
        "id": "task-6",
        "iconSrc": "/icons/Сommon icons/24/navigation-pole-stroke.svg",
        "imageSrc": "/images/timed-tabs/truck route/navigator_desktop.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/navigator_mobile.webp",
        "imageAlt": "Удобная навигация для водителя"
      },
      {
        "title": "Контроль выполнения рейсов",
        "description": "Восстанавливайте маршрут по GPS-точкам телематики и сравнивайте его с планом по пробегу и отклонениям",
        "id": "task-7",
        "iconSrc": "/icons/Сommon icons/24/location-waves-north-fill.svg",
        "imageSrc": "/images/timed-tabs/truck route/route comparison_desktop-1.webp",
        "mobileImageSrc": "/images/timed-tabs/truck route/route comparison_mobile-1.webp",
        "imageAlt": "Контроль выполнения рейсов"
      }
    ]
  },
  "demonstrationCta": {
    "title": "Проверьте, как API 2ГИС могут оптимизировать рейсы вашего грузового автопарка",
    "actionLabel": "Получить демонстрацию"
  },
  "services": {
    "title": "Сервисы 2ГИС API для планирования грузовых маршрутов",
    "description": "Выберите отдельный сервис или соберите решение для планирования, диспетчеризации и анализа рейсов",
    "items": [
      {
        "title": "Routing API",
        "description": "Строит детальный маршрут грузовика с учётом дорожных ограничений, габаритов, массы и пробок. Возвращает время, расстояние и геометрию маршрута.",
        "imageSrc": "/images/image-feature-cards/truck-route/Routing API_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Routing API_desktop-1.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/routing-api"
        }
      },
      {
        "title": "TSP API (Route Planner)",
        "description": "Распределяет адреса между исполнителями и определяет порядок посещения точек с учётом вместимости машин и временных окон. Подходит для многоточечной развозки.",
        "imageSrc": "/images/image-feature-cards/truck-route/TSP API_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/TSP API_mobile.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://docs.2gis.com/api/navigation/tsp/overview"
        }
      },
      {
        "title": "Distance Matrix API",
        "description": "Рассчитывает расстояние и время в пути между множеством точек в грузовом режиме. Позволяет сравнить склады, машины и заказы при назначении рейса.",
        "imageSrc": "/images/image-feature-cards/truck-route/Distance Matrix API.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Distance Matrix API-1.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/matrix-api"
        }
      },
      {
        "title": "Map Matching API",
        "description": "Восстанавливает вероятный путь по GPS-точкам на дорогах общего пользования. Показывает фактический пробег и отклонения от плана.",
        "imageSrc": "/images/image-feature-cards/truck-route/Map Matching API_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Map Matching API_mobile.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/map-matching"
        }
      },
      {
        "title": "Map Tiles API",
        "description": "Показывает машины, склады, точки погрузки и разгрузки, маршруты и собственные слои данных на интерактивной карте диспетчера. Подходит для веб-интерфейсов TMS.",
        "imageSrc": "/images/image-feature-cards/truck-route/Map Tiles API_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Map Tiles API_mobile.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/map-tiles"
        }
      },
      {
        "title": "Geocoder API",
        "description": "Переводит адреса в координаты и обратно. Привязывает заявки, склады и точки выгрузки к карте для расчёта рейсов.",
        "imageSrc": "/images/image-feature-cards/truck-route/Geocoder_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Geocoder_mobile.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/geocoder"
        }
      },
      {
        "title": "Suggest API",
        "description": "Предлагает адреса и организации при вводе заявки. Сокращает ручной ввод и риск ошибки в точке назначения.",
        "imageSrc": "/images/image-feature-cards/truck-route/Suggest API_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Suggest API_desktop-1.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/suggest-api"
        }
      },
      {
        "title": "Places API",
        "description": "Находит склады, терминалы, АЗС, парковки и другие объекты по справочнику 2ГИС. Дополняет данные о точках остановки и назначения.",
        "imageSrc": "/images/image-feature-cards/truck-route/Places API_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Places API_desktop-1.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/places-api"
        }
      },
      {
        "title": "Mobile SDK",
        "description": "Добавляет карты, поиск и грузовую маршрутизацию в приложение водителя. Состав функций зависит от комплектации SDK",
        "imageSrc": "/images/image-feature-cards/truck-route/Mobile SDK_desktop.png",
        "mobileImageSrc": "/images/image-feature-cards/truck-route/Mobile SDK_mobile.png",
        "imageAlt": "",
        "action": {
          "label": "Подробнее",
          "href": "https://dev.2gis.ru/api/mobile-sdk"
        }
      }
    ],
    "cta": {
      "title": "Подберём API под задачи вашего автопарка",
      "actionLabel": "Обсудить интеграцию"
    }
  },
  "startWork": {
    "title": "Как 2ГИС API встраиваются в работу грузового автопарка",
    "items": [
      {
        "heading": "Получите точные адреса рейса",
        "text": "Suggest API подсказывает адрес или организацию, Geocoder API переводит адреса погрузки и разгрузки в координаты."
      },
      {
        "heading": "Подготовьте данные по машинам и грузам",
        "text": "Ваша система передаёт характеристики транспорта, массу груза, доступность машин, временные окна и другие условия."
      },
      {
        "heading": "Сравните варианты назначения транспорта",
        "text": "Distance Matrix API рассчитывает время и расстояние от машин и складов до точек в грузовом режиме. Ваша система выбирает машину по своим правилам."
      },
      {
        "heading": "Оптимизируйте рейсы",
        "text": "TSP API распределяет точки между машинами и определяет порядок посещения с учётом вместимости и временных окон. Для каждого типа грузовика можно задать свои параметры."
      },
      {
        "heading": "Постройте подробный маршрут",
        "text": "Routing API возвращает геометрию, расстояние и время проезда с учётом параметров грузовика. Если обстановка меняется, оставшийся путь можно пересчитать."
      },
      {
        "heading": "Передайте задание водителю",
        "text": "Map Tiles API и Mobile SDK показывают маршрут и точки рейса в диспетчерской и в приложении водителя."
      },
      {
        "heading": "Сравните план с фактом",
        "text": "Map Matching API восстанавливает маршрут по GPS-точкам вашей телематики. Ваша система сравнивает плановый и фактический пробег и находит отклонения."
      }
    ]
  },
  "integration": {
    "footerText": "Выбор машины, выдача задания и сравнения результата — в вашей системе TMS. API 2ГИС дают адреса и карты."
  },
  "deployment": {
    "title": "Способы развёртывания",
    "cloud": {
      "name": "В облаке",
      "description": "Готовые API на инфраструктуре 2ГИС. Подключайте нужные сервисы без собственных серверов",
      "actionLabel": "Обсудить подключение"
    },
    "onPremise": {
      "name": "Локально (On-Premise)",
      "description": "Размещайте API-Платформу на инфраструктуре компании, чтобы работать с геоданными и расчётами внутри своего контура",
      "actionLabel": "Подробнее"
    }
  },
  "reasons": {
    "title": "Четыре причины выбрать 2ГИС",
    "items": [
      {
        "text": "Данные собственного производства",
        "description": "Картография, адресная база и дорожные данные 2ГИС регулярно обновляются и проверяются",
        "iconSrc": "/icons/benefits/green icons 3d/database.png"
      },
      {
        "text": "Единая API-Платформа",
        "description": "Карты, поиск и маршрутизация в одном технологическом контуре - не нужно подбирать отдельного поставщика для каждого геосценария",
        "iconSrc": "/icons/benefits/green icons 3d/hand.png"
      },
      {
        "text": "Документация и поддержка",
        "description": "Примеры интеграции, справочники методов и техническая поддержка помогают команде разработчиков внедрить нужные сервисы",
        "iconSrc": "/icons/benefits/green icons 3d/target.png"
      },
      {
        "text": "Гибкая архитектура",
        "description": "Облачные API или серверная поставка в контур компании - под требования к эксплуатации и информационной безопасности",
        "iconSrc": "/icons/benefits/green icons 3d/handshake.png"
      }
    ]
  },
  "faq": {
    "items": [
      {
        "question": "Что такое грузовая маршрутизация с помощью API?",
        "answer": "Это расчёт маршрутов для грузовиков с учётом параметров транспорта и известных дорожных ограничений. API встраивается в систему планирования перевозок, и маршруты для всего парка считаются автоматически."
      },
      {
        "question": "Какие параметры грузовика можно учитывать при построении маршрута?",
        "answer": "Routing API учитывает высоту, ширину, длину, фактическую и разрешённую максимальную массу, нагрузку на ось и тип груза. В поддерживаемых пропускных зонах можно передать данные о действующем пропуске."
      },
      {
        "question": "Можно ли исключить платные дороги и ограничения проезда грузовиков?",
        "answer": "Да. Routing API учитывает известные ограничения дорожной сети для заданного грузовика. Можно также исключить отдельные типы дорог, например платные или грунтовые, и заданные области. Водитель при этом соблюдает фактические дорожные знаки и действующие правила."
      },
      {
        "question": "Можно ли планировать маршруты сразу для нескольких грузовых автомобилей?",
        "answer": "Да. TSP API распределяет точки между исполнителями и определяет порядок их посещения. Можно задать вместимость, параметры груза и временные ограничения. Параметры для парка с разными типами грузовиков согласуем на этапе интеграции."
      },
      {
        "question": "Учитываются ли окна доставки и время погрузки или разгрузки?",
        "answer": "Да. В TSP API можно передать временные окна, время обслуживания точек и смены исполнителей. Если условия выполнить нельзя, часть точек останется неназначенной."
      },
      {
        "question": "Как рассчитывается время в пути для грузового транспорта?",
        "answer": "Routing API и Distance Matrix API учитывают дорожную сеть и доступные данные о пробках. Можно использовать текущий трафик или статистику на выбранное время. Время остановок и обслуживания учитывается отдельно при планировании рейса"
      },
      {
        "question": "Подходит ли решение для междугородных перевозок?",
        "answer": "Да, в пределах поддерживаемых территорий и дорожной сети. До интеграции стоит проверить покрытие грузовых ограничений и качество расчётов на типичных направлениях вашего парка."
      },
      {
        "question": "Как рассчитать стоимость перевозки по маршруту?",
        "answer": "API возвращают расстояние и расчётное время, которые можно использовать в TMS или ERP вместе с вашими ставками, расходом топлива, стоимостью платных дорог и другими статьями затрат. Итоговый тариф рассчитывается по правилам компании"
      },
      {
        "question": "Можно ли отслеживать грузовики и сравнивать запланированный маршрут с фактическим?",
        "answer": "Да. Карты 2ГИС показывают позиции транспорта из вашей системы мониторинга. Map Matching API восстанавливает вероятный путь по GPS-трекам. Сравнение плана и факта, статусы и уведомления работают в вашей системе."
      },
      {
        "question": "Можно ли подключить грузовую навигацию в приложение водителя?",
        "answer": "Да. Mobile SDK позволяет встроить карту, поиск и построение маршрутов для грузового транспорта. Для расчёта грузового маршрута требуются онлайн-данные. Набор функций и режимы работы зависят от комплектации SDK"
      },
      {
        "question": "2ГИС API — это готовая TMS или система мониторинга автопарка?",
        "answer": "Нет. Это геосервисы для разработчиков, которые встраиваются в вашу TMS, ERP, диспетчерскую, телематическую платформу или мобильное приложение. Заказы, данные автопарка и бизнес-логика остаются в вашей системе."
      },
      {
        "question": "Можно ли развернуть решение внутри компании?",
        "answer": "Да. API-Платформа доступна в облаке и в серверной поставке On-Premise. Состав сервисов, покрытие данных и требования к инфраструктуре уточним при обсуждении проекта."
      },
      {
        "question": "Сколько стоит API для грузовых маршрутов и как протестировать?",
        "answer": "Стоимость зависит от сервисов, объёма расчётов и способа размещения. Для технического теста можно получить демо-ключ в Менеджере Платформы, но у демо-доступа есть ограничения для протяжённых междугородных рейсов. Чтобы подобрать условия тестирования под ваш парк, оставьте заявку."
      },
      {
        "question": "Как начать интеграцию?",
        "answer": "Оставьте заявку в форме ниже. Расскажите, сколько у вас машин и рейсов, какие типы грузовиков используете, где работает парк и в какую систему нужно встроить API."
      }
    ]
  }
};

// Порядок кейсов задан исходным брифом: кейс аптеки не первый.
export const truckRoutesCases = [customerCases.restaurant, customerCases.cafe, customerCases.pharmacy];
