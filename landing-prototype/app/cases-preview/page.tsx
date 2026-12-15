import { Cases } from "../../components/cases/Cases";
import { casePreviewItems } from "../../content/cases-preview";

export default function CasesPreview() {
  return <main><Cases id="cases" title="Как решения 2ГИС помогают нашим клиентам" items={casePreviewItems} allCases={{ label: "Посмотреть все", href: "https://dev.2gis.ru/cases" }} /></main>;
}
