import { defineArrayMember, defineField, defineType } from "sanity";

export const memberType = defineType({
  name: "member",
  title: "Member",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "role",
      title: "Role",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        layout: "radio",
        list: [
          { title: "Professor / PI", value: "professor" },
          { title: "Graduate student", value: "graduate" },
          { title: "Undergraduate researcher", value: "undergraduate" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "photo",
      title: "Profile photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({
      name: "contact",
      title: "Telephone",
      type: "string",
    }),
    defineField({
      name: "research",
      title: "Current research",
      type: "string",
    }),
    defineField({
      name: "major",
      title: "Major",
      type: "string",
      hidden: ({ document }) => document?.category !== "professor",
    }),
    defineField({
      name: "education",
      title: "Education",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      hidden: ({ document }) => document?.category !== "professor",
    }),
    defineField({
      name: "appointments",
      title: "Academic appointments",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      hidden: ({ document }) => document?.category !== "professor",
    }),
    defineField({
      name: "researchInterests",
      title: "Research interests",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      hidden: ({ document }) => document?.category !== "professor",
    }),
    defineField({
      name: "courses",
      title: "Teaching",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      hidden: ({ document }) => document?.category !== "professor",
    }),
    defineField({
      name: "selectedResearch",
      title: "Selected research",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: [{ type: "publication" }],
        }),
      ],
      hidden: ({ document }) => document?.category !== "professor",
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
      title: "name",
      subtitle: "role",
      media: "photo",
    },
  },
});

