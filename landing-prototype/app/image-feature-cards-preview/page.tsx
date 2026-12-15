import { ImageFeatureCards, type ImageFeatureCardItem } from "../../components/image-feature-cards/ImageFeatureCards";
import { retailApiGroups } from "../../content/retail-api-groups";

const withButton: ImageFeatureCardItem = {
  title: "Текст блока",
  description: "Описание в две или три строки",
  action: { label: "Текст кнопки", href: "#image-feature-cards-four" },
};

const withoutButton: ImageFeatureCardItem = {
  title: "Текст блока",
  description: "Описание в две или три строки",
};

export default function ImageFeatureCardsPreview() {
  return (
    <main>
      <ImageFeatureCards id="image-feature-cards-two" title="Заголовок" items={[withButton, withButton]} />
      <ImageFeatureCards id="image-feature-cards-three" title="Три возможности" items={[withButton, withoutButton, withoutButton]} />
      <ImageFeatureCards id="image-feature-cards-four" title="Возможности продукта" items={[withoutButton, withoutButton, withoutButton, withoutButton]} />
      <ImageFeatureCards id="image-feature-cards-wide-cta" title="Широкая CTA-карточка" columns={3} items={[withoutButton, withoutButton, withoutButton, withoutButton]} cta={{ title: "Обсудим вашу задачу", primaryAction: { label: "Обсудить задачу", href: "#image-feature-cards-groups" }, span: 2 }} />
      <ImageFeatureCards
        id="image-feature-cards-groups"
        title="Сервисы 2ГИС API для ритейла"
        description="Подключайте отдельные сервисы или комбинируйте их под ваши задачи"
        columns={3}
        groups={retailApiGroups}
        cta={{ title: "Не знаете, какие сервисы нужны? Подберём связку API для вашей задачи", primaryAction: { label: "Обсудить задачу", href: "#image-feature-cards-groups" } }}
      />
    </main>
  );
}
