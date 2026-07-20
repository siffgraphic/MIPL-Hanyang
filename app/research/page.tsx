import { DetailPage } from "../DetailPage";
import { ResearchCultivationGraphic } from "../ResearchCultivationGraphic";

export default function ResearchPage() {
  return (
    <DetailPage
      active="research"
      eyebrow="Research territories"
      title="Three ways"
      italic="of seeing."
      heroVisual={<ResearchCultivationGraphic />}
      entries={[
        { number: "01", meta: "Protein homeostasis", title: "Cellular Stress", copy: "We trace how disrupted protein production and quality control reshape inflammatory signaling and determine cell fate." },
        { number: "02", meta: "Living structure", title: "Tissue Architecture", copy: "We build three-dimensional human models that preserve the spatial relationships through which tissue becomes functional." },
        { number: "03", meta: "Repair and adaptation", title: "Regenerative Signals", copy: "We decode the molecular conversations that allow damaged tissue to adapt, rebuild, or progress toward disease." },
      ]}
    />
  );
}
