import { TimedTabs } from "../../components/timed-tabs/TimedTabs";
import { timedTabsPreview } from "../../content/timed-tabs-preview";

export default function TimedTabsPreview() {
  const fiveItems = timedTabsPreview.items.slice(0, 5).map((item, index) => index === 1
    ? { ...item, caption: "Данные по каждому объекту остаются на карте. Сравните точки маршрута, проверьте события и передайте команде участки, которым требуется дополнительное внимание." }
    : item);
  return <main>
    <TimedTabs {...timedTabsPreview} />
    <TimedTabs {...timedTabsPreview} id="timed-tabs-five" title="Те же табы с пятью пунктами" description="Изображение сохраняет пропорцию, а список и карточка выравниваются по нижнему краю" items={fiveItems} />
  </main>;
}
