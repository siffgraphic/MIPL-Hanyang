import { defineQuery } from "next-sanity";
import { fallbackMembers, fallbackPublications } from "./fallbackData";
import { sanityClient } from "./client";
import type { Member, Publication } from "./types";

const publicationsQuery = defineQuery(`*[
  _type == "publication" && defined(title) && defined(year)
] | order(sortOrder asc, year desc) {
  _id,
  "number": coalesce(displayNumber, string(year)),
  "year": string(year),
  journal,
  authorRole,
  title,
  shortTitle,
  "copy": abstract,
  doi,
  "image": firstPageImage.asset->url,
  authors,
  "labAuthor": {
    "name": coalesce(labAuthorName, "Ju Youn Kim"),
    "publishedAs": coalesce(labAuthorPublishedAs, labAuthorName, "Ju Youn Kim")
  }
}`);

const membersQuery = defineQuery(`*[
  _type == "member" && defined(name) && defined(category)
] | order(sortOrder asc, name asc) {
  _id,
  name,
  role,
  category,
  "image": photo.asset->url,
  email,
  contact,
  research,
  major,
  education,
  appointments,
  researchInterests,
  courses,
  "selectedResearch": selectedResearch[]->{
    title,
    "meta": journal + " · " + authorRole + " · " + string(year)
  }
}`);

export async function getPublications(): Promise<Publication[]> {
  try {
    const publications = await sanityClient.fetch<Publication[]>(
      publicationsQuery,
      {},
      { next: { revalidate: 60 } },
    );

    return publications.length ? publications : fallbackPublications;
  } catch {
    return fallbackPublications;
  }
}

export async function getMembers(): Promise<Member[]> {
  try {
    const members = await sanityClient.fetch<Member[]>(
      membersQuery,
      {},
      { next: { revalidate: 60 } },
    );

    return members.length ? members : fallbackMembers;
  } catch {
    return fallbackMembers;
  }
}

