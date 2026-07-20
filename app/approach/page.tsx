import { DetailPage } from "../DetailPage";
import { LdlFlowGraphic } from "../LdlFlowGraphic";

export default function ApproachPage() {
  return (
    <DetailPage
      active="approach"
      eyebrow="Experimental approach"
      title="Observe the system,"
      italic="not only the parts."
      heroVisual={<LdlFlowGraphic />}
      entries={[
        { number: "01", meta: "Human models", title: "Organoid Systems", copy: "Patient-relevant three-dimensional cultures let us preserve key cell interactions while controlling the experimental environment." },
        { number: "02", meta: "Spatial evidence", title: "Molecular Imaging", copy: "High-resolution microscopy makes structure measurable and reveals where signaling events unfold inside living tissue." },
        { number: "03", meta: "Integrated interpretation", title: "Computational Analysis", copy: "Quantitative image and molecular data are combined to identify patterns that cannot be resolved by a single method." },
      ]}
    />
  );
}
