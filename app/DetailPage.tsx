import type { ReactNode } from "react";
import { LabFooter } from "./LabFooter";
import { ScrollCue } from "./ScrollCue";
import { SiteNav } from "./SiteNav";

type Entry = {
  number: string;
  title: string;
  meta: string;
  copy: string;
  doi?: string;
  image?: string;
  authors?: string[];
  labAuthor?: {
    name: string;
    publishedAs: string;
  };
};

export function DetailPage({
  active,
  eyebrow,
  title,
  italic,
  introduction,
  entries,
  heroVisual,
}: {
  active: string;
  eyebrow: string;
  title: string;
  italic: string;
  introduction?: string;
  entries: Entry[];
  heroVisual?: ReactNode;
}) {
  return (
    <main
      className={`detailPage ${
        active === "publications" ? "publicationPage" : ""
      } ${active === "approach" ? "approachPage" : ""} ${
        active === "research" ? "researchPage" : ""
      }`}
    >
      <header className="detailHero">
        <SiteNav active={active} />
        <div
          className={`detailHeroGrid${heroVisual ? " hasHeroVisual" : ""}`}
        >
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>
              {title}
              <br />
              <em>{italic}</em>
            </h1>
          </div>
          {heroVisual ? (
            <div className="detailVisualColumn">
              <div className="detailHeroVisual">{heroVisual}</div>
              {introduction && (
                <p className="detailIntro">{introduction}</p>
              )}
            </div>
          ) : (
            introduction && <p className="detailIntro">{introduction}</p>
          )}
        </div>
        {!heroVisual && (
          <div className="detailOrb" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        )}
        <ScrollCue target="detail-content" />
      </header>

      <section className="detailEntries" id="detail-content">
        {entries.map((entry) => (
          <article className="detailEntry" key={entry.number}>
            <div className="entryAside">
              <span>{entry.number}</span>
              {entry.image && (
                <div
                  className="paperPreview"
                  aria-label={`${entry.title} first page`}
                >
                  <img src={entry.image} alt={`${entry.title} first page`} />
                </div>
              )}
            </div>
            <div>
              <p>{entry.meta}</p>
              <h2>{entry.title}</h2>
              {entry.authors && (
                <div className="paperAuthorship">
                  {entry.labAuthor && (
                    <p className="labAuthor">
                      <span>MIPL author</span>
                      <strong>{entry.labAuthor.name}</strong>
                      <small>Published as {entry.labAuthor.publishedAs}</small>
                    </p>
                  )}
                  <p className="authorLine">
                    <span className="authorLabel">Full author list</span>
                    {entry.authors.map((author, index) => (
                      <span
                        className={
                          author === entry.labAuthor?.publishedAs
                            ? "authorName isLabAuthor"
                            : "authorName"
                        }
                        key={author}
                      >
                        {author}
                        {index < entry.authors!.length - 1 ? ", " : ""}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </div>
            <div className="detailEntryCopy">
              <p>{entry.copy}</p>
              {entry.doi && (
                <a
                  className="doiLink"
                  href={`https://doi.org/${entry.doi}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  DOI · {entry.doi} <span>↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className="detailClosing">
        <p className="sectionMark">
          MIPL / Metabolism &amp; Integrative Physiology Laboratory
        </p>
        <h2>
          Questions become clearer
          <br />
          when we look <em>closer.</em>
        </h2>
        <a className="pill" href="mailto:happymiplab@gmail.com">
          Start a conversation <span>↗</span>
        </a>
      </section>

      <LabFooter />
    </main>
  );
}
