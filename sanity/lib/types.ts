export type Publication = {
  _id?: string;
  number: string;
  year: string;
  journal: string;
  authorRole: string;
  title: string;
  shortTitle: string;
  copy: string;
  doi: string;
  image?: string;
  authors: string[];
  labAuthor: {
    name: string;
    publishedAs: string;
  };
};

export type MemberCategory = "professor" | "graduate" | "undergraduate";

export type Member = {
  _id?: string;
  name: string;
  role: string;
  category: MemberCategory;
  image?: string;
  email?: string;
  contact?: string;
  research?: string;
  major?: string;
  education?: string[];
  appointments?: string[];
  researchInterests?: string[];
  courses?: string[];
  selectedResearch?: Array<{
    title: string;
    meta: string;
  }>;
};

