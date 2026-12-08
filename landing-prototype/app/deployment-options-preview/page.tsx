import { DeploymentOptions } from "../../components/deployment-options/DeploymentOptions";
import { deploymentOptionsPreview } from "../../content/deployment-options-preview";

export default function DeploymentOptionsPreview() {
  return <main><DeploymentOptions {...deploymentOptionsPreview} /></main>;
}
