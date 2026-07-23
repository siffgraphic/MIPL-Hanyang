import { DetailPage } from "../DetailPage";
import { PublicationCarousel } from "../PublicationCarousel";
import { getPublications } from "../../sanity/lib/queries";

export default async function PublicationsPage() {
  const publications = await getPublications();

  return (
    <DetailPage
      active="publications"
      eyebrow="Selected publications"
      title="Selected work,"
      italic="across metabolism."
      heroVisual={<PublicationCarousel papers={publications} />}
      entries={publications.map((paper) => ({
        number: paper.number,
        meta: `${paper.journal} · ${paper.authorRole}`,
        title: paper.title,
        copy: paper.copy,
        doi: paper.doi,
        image: paper.image,
        authors: paper.authors,
        labAuthor: paper.labAuthor,
      }))}
    />
  );
}
