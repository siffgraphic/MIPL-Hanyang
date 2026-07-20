import { DetailPage } from "../DetailPage";
import { PublicationCarousel } from "../PublicationCarousel";

export default function PublicationsPage() {
  return (
    <DetailPage
      active="publications"
      eyebrow="Selected publications"
      title="Selected work,"
      italic="across metabolism."
      heroVisual={<PublicationCarousel />}
      entries={[
        {
          number: "2024/25",
          meta: "Molecular Oncology · Corresponding Author · Online 2024",
          title:
            "MASH as an Emerging Cause of Hepatocellular Carcinoma: Current Knowledge and Future Perspectives",
          copy:
            "A current perspective on the growing contribution of metabolic dysfunction-associated steatohepatitis to hepatocellular carcinoma.",
          doi: "10.1002/1878-0261.13685",
          image: "/publications/mash-2024.png",
          authors: ["Michael Karin", "Ju Youn Kim"],
          labAuthor: {
            name: "Ju Youn Kim",
            publishedAs: "Ju Youn Kim",
          },
        },
        {
          number: "2022",
          meta: "Cell Metabolism · First & Co-corresponding Author",
          title:
            "PIDDosome - SCAP Cross-talk Controls Fructose Diet-dependent Transition from Simple Steatosis to Steatohepatitis",
          copy:
            "Mechanistic insight into how fructose-responsive signaling promotes the transition from hepatic steatosis to steatohepatitis.",
          doi: "10.1016/j.cmet.2022.08.005",
          image: "/publications/piddosome-2022.png",
          authors: [
            "Ju Youn Kim",
            "Lily Q. Wang",
            "Valentina C. Sladky",
            "Tae Gyu Oh",
            "Junlai Liu",
            "Kaitlyn Trinh",
            "Felix Eichin",
            "Michael Downes",
            "Mojgan Hosseini",
            "Etienne D. Jacotot",
            "Ronald M. Evans",
            "Andreas Villunger",
            "Michael Karin",
          ],
          labAuthor: {
            name: "Ju Youn Kim",
            publishedAs: "Ju Youn Kim",
          },
        },
        {
          number: "2021",
          meta: "Cancers · First Author",
          title: "From Liver Fat to Cancer: Perils of the Western Diet",
          copy:
            "A review of the metabolic and molecular pathways connecting Western dietary patterns, fatty liver disease, and liver cancer.",
          doi: "10.3390/cancers13051095",
          image: "/publications/western-diet-2021.png",
          authors: ["Ju Youn Kim", "Feng He", "Michael Karin"],
          labAuthor: {
            name: "Ju Youn Kim",
            publishedAs: "Ju Youn Kim",
          },
        },
        {
          number: "2018",
          meta: "Cell · First Author",
          title:
            "ER Stress Drives Lipogenesis and Steatohepatitis via Caspase-2 Activation of S1P",
          copy:
            "Evidence that an ER stress–caspase-2 pathway activates S1P to drive hepatic lipogenesis and steatohepatitis.",
          doi: "10.1016/j.cell.2018.08.020",
          image: "/publications/er-stress-2018.png",
          authors: [
            "Ju Youn Kim",
            "Ricard Garcia-Carbonell",
            "Shinichiro Yamachika",
            "Peng Zhao",
            "Debanjan Dhar",
            "Rohit Loomba",
            "Randal J. Kaufman",
            "Alan R. Saltiel",
            "Michael Karin",
          ],
          labAuthor: {
            name: "Ju Youn Kim",
            publishedAs: "Ju Youn Kim",
          },
        },
        {
          number: "2012",
          meta: "Molecular Biology of the Cell · First Author",
          title:
            "The First Luminal Loop Confers Insulin Responsiveness to the Glucose Transporter 4",
          copy:
            "Identification of a GLUT4 luminal-loop determinant that contributes to the transporter’s insulin-responsive behavior.",
          doi: "10.1091/mbc.E11-10-0839",
          image: "/publications/glut4-2012.png",
          authors: ["Ju Youn Kim", "Konstantin V. Kandror"],
          labAuthor: {
            name: "Ju Youn Kim",
            publishedAs: "Ju Youn Kim",
          },
        },
      ]}
    />
  );
}
