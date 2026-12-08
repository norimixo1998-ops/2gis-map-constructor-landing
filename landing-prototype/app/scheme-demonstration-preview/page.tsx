import { SchemeDemonstration } from "../../components/scheme-demonstration/SchemeDemonstration";
import { schemeDemonstrationPreview } from "../../content/scheme-demonstration-preview";

export default function SchemeDemonstrationPreview() {
  return (
    <main>
      {schemeDemonstrationPreview.map((props) => <SchemeDemonstration key={props.id} {...props} />)}
    </main>
  );
}
