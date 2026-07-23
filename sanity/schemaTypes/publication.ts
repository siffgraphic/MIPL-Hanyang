import { defineArrayMember, defineField, defineType } from "sanity";

export const publicationType = defineType({
  name: "publication",
  title: "Publication",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "shortTitle",
      title: "Short carousel title",
      type: "string",
      validation: (rule) => rule.required().max(70),
    }),
    defineField({
      name: "year",
      title: "Publication year",
      type: "number",
      validation: (rule) => rule.required().integer().min(1900).max(2100),
    }),
    defineField({
      name: "displayNumber",
      title: "Displayed year / number",
      type: "string",
      description: "Optional. Example: 2024/25",
    }),
    defineField({
      name: "journal",
      title: "Journal",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "authorRole",
      title: "MIPL author role",
      type: "string",
      description: "Example: First & Co-corresponding Author",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "abstract",
      title: "Short description",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required().max(500),
    }),
    defineField({
      name: "doi",
      title: "DOI",
      type: "string",
      description: "Enter the DOI only, without https://doi.org/",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "firstPageImage",
      title: "First-page image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "authors",
      title: "Full author list",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.min(1),
    }),
    defineField({
      name: "labAuthorName",
      title: "MIPL author display name",
      type: "string",
      initialValue: "Ju Youn Kim",
    }),
    defineField({
      name: "labAuthorPublishedAs",
      title: "Name used in the publication",
      type: "string",
      initialValue: "Ju Youn Kim",
    }),
    defineField({
      name: "featured",
      title: "Show in hero carousel",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "sortOrder",
      title: "Sort order",
      type: "number",
      description: "Lower numbers appear first.",
      initialValue: 100,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "journal",
      media: "firstPageImage",
      year: "year",
    },
    prepare({ title, subtitle, media, year }) {
      return {
        title,
        subtitle: `${year ?? ""}${year && subtitle ? " · " : ""}${subtitle ?? ""}`,
        media,
      };
    },
  },
});

