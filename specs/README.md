# Паспорта блоков

Обязательная [шкала типографики и правила применения](typography-spec.md) действуют для всех блоков и страниц. Каждый паспорт ниже использует роли из этой шкалы.

Названия и ID типов секций совпадают с [каталогом и правилами сборки](landing-blocks-spec.md) и [корневым README](../README.md). ID `S01`–`S19` обозначают тип, а не порядок на странице: последовательность задаётся ТЗ конкретного лендинга. Технические имена файлов и React-компонентов связаны с типами через каталог; [правила именования](file-naming-conventions.md) описывают формат новых путей.

| ID | Название типа | Паспорт |
| --- | --- | --- |
| S01 | Первый экран | [Вариант 1](hero-variant-1-spec.md) · [Вариант 2](hero-variant-2-spec.md) |
| S02 | Ключевые тезисы — вертикальные карточки | [main-values-spec.md](main-values-spec.md) |
| S03 | Ключевые тезисы — горизонтальные карточки | [main-values-horizontal-spec.md](main-values-horizontal-spec.md) |
| S04 | Возможности в карточках (с изображениями) | [image-feature-cards-spec.md](image-feature-cards-spec.md) |
| S05 | Возможности в карточках с показателями | [icon-feature-numbers-spec.md](icon-feature-numbers-spec.md) |
| S06 | Возможности в карточках (с иконками) | [icon-feature-cards-spec.md](icon-feature-cards-spec.md) |
| S07 | Сферы применения | [audience-scenarios-spec.md](audience-scenarios-spec.md) |
| S08 | Техническая демонстрация | [technical-demonstration-spec.md](technical-demonstration-spec.md) |
| S09 | Шаги запуска | [start-work-spec.md](start-work-spec.md) |
| S10 | Причины выбрать 2ГИС | [reasons-spec.md](reasons-spec.md) |
| S11 | CTA с кнопкой | [intermediate-cta-spec.md](intermediate-cta-spec.md) |
| S12 | Вопросы и ответы | [faq-spec.md](faq-spec.md) |
| S13 | Форма заявки | [cta-form-spec.md](cta-form-spec.md) |
| S14 | Горизонтальная панель | [horizontal-panel-spec.md](horizontal-panel-spec.md) |
| S15 | Числовые факты о продукте | [numeric-facts-spec.md](numeric-facts-spec.md) |
| S16 | Способы развёртывания | [deployment-options-spec.md](deployment-options-spec.md) |
| S17 | Горизонтальные табы с таймером | [timed-tabs-spec.md](timed-tabs-spec.md) |
| S18 | Схема с пояснениями | [scheme-demonstration-spec.md](scheme-demonstration-spec.md) |
| S19 | Кейсы клиентов | [cases-spec.md](cases-spec.md) |

## Вспомогательные блоки

| ID | Название типа | Паспорт | Где используется |
| --- | --- | --- | --- |
| O01 | Видео в поп-апе | [video-popup-spec.md](video-popup-spec.md) | Второе действие S01 на `/geoflow-hero-preview` |

O01 открывается поверх страницы и не занимает место в последовательности секций. Отдельно также описаны общие [Header](header-spec.md), [Footer](footer-spec.md), [упрощённый Header для отдельных лендингов](campaign-header-spec.md), [состояния кнопок](button-states-spec.md), [ИИ-чат](ai-chat-handoff.md) и [сборка акции «ГеоПоток: Логистика»](geoflow-holiday-blocks-spec.md).

Паспорт сборки акции относится к раннему маршруту `/geoflow-holiday`. Фактический состав новой сборки `/geoflow-hero-preview` приведён в [каталоге секций](landing-blocks-spec.md) и [README приложения](../landing-prototype/README.md); тексты — в [`content/geoflow-hero-preview.ts`](../landing-prototype/content/geoflow-hero-preview.ts).
