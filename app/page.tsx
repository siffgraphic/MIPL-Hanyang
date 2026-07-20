const areas = [
  {
    number: "01",
    title: "Cellular\nStress",
    copy: "Tracing how disrupted protein homeostasis rewrites the fate of liver cells.",
  },
  {
    number: "02",
    title: "Tissue\nArchitecture",
    copy: "Building three-dimensional models that preserve the language of living tissue.",
  },
  {
    number: "03",
    title: "Regenerative\nSignals",
    copy: "Decoding the molecular conversations that guide repair, adaptation, and disease.",
  },
];

import { SiteNav } from "./SiteNav";
import { DnaHelix } from "./DnaHelix";
import { LabFooter } from "./LabFooter";

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <SiteNav />

        <div className="heroGrid">
          <div className="heroCopy">
            <p className="eyebrow">
              Metabolism &amp; Integrative Physiology Laboratory
            </p>
            <p className="heroAffiliation">Hanyang University ERICA</p>
            <h1>
              Life, observed
              <br />
              <em>from within.</em>
            </h1>
            <p className="heroIntro">
              We study how cells sense pressure, reshape tissue, and reveal new
              paths toward regeneration.
            </p>
            <a className="textLink" href="/research">
              Explore our research <span>↗</span>
            </a>
          </div>

          <div className="specimen">
            <DnaHelix />
          </div>
        </div>

        <div className="heroFoot">
          <span>Ansan · Gyeonggi-do · Republic of Korea</span>
          <span>Scroll to observe</span>
          <span>Est. 2026</span>
        </div>
      </section>

      <section className="manifesto" id="approach">
        <p className="sectionMark">Our premise</p>
        <p className="manifestoText">
          Biology is not a collection of parts.
          <br />
          It is a <em>continuous conversation</em>—
          <br />
          delicate, adaptive, and alive.
        </p>
        <div className="manifestoNote">
          <span>OUR APPROACH</span>
          <p>
            We combine organoid systems, molecular imaging, and computational
            analysis to study living structures at their most revealing scale.
          </p>
        </div>
      </section>

      <section className="research" id="research">
        <header className="sectionHeader">
          <p className="sectionMark">Research territories</p>
          <h2>Three ways of seeing.</h2>
        </header>
        <div className="areaList">
          {areas.map((area) => (
            <article className="area" key={area.number}>
              <span className="areaNumber">{area.number}</span>
              <h3>
                {area.title.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <p>{area.copy}</p>
              <a href="/research" aria-label={`Read about ${area.title}`}>
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="feature" id="publications">
        <div className="featureVisual" aria-hidden="true">
          <div className="tissue tissueA" />
          <div className="tissue tissueB" />
          <div className="tissue tissueC" />
          <p>CONFOCAL STUDY / 40×</p>
        </div>
        <div className="featureCopy">
          <p className="sectionMark">Selected inquiry</p>
          <h2>
            When tissue
            <br />
            remembers.
          </h2>
          <p>
            Our current work examines how stress leaves a lasting molecular
            imprint—and how that memory may be redirected toward repair.
          </p>
          <dl>
            <div>
              <dt>Model</dt>
              <dd>Human liver organoids</dd>
            </div>
            <div>
              <dt>Lens</dt>
              <dd>Spatial proteomics</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Regenerative plasticity</dd>
            </div>
          </dl>
          <a className="textLink light" href="/publications">
            View selected work <span>↗</span>
          </a>
        </div>
      </section>

      <section className="people" id="people">
        <p className="sectionMark">The laboratory</p>
        <div>
          <h2>
            Science thrives
            <br />
            in good company.
          </h2>
          <p>
            We are a collaborative group of biologists, engineers, and curious
            minds. We welcome people who enjoy precise questions and unexpected
            answers.
          </p>
          <a className="pill" href="mailto:happymiplab@gmail.com">
            Join the laboratory <span>↗</span>
          </a>
        </div>
      </section>

      <LabFooter />
    </main>
  );
}
