import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "labName",
      title: "Laboratory name",
      type: "string",
      initialValue: "Metabolism & Integrative Physiology Laboratory",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "acronym",
      title: "Acronym",
      type: "string",
      initialValue: "MIPL",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "affiliation",
      title: "Affiliation",
      type: "string",
      initialValue: "Hanyang University ERICA",
    }),
    defineField({
      name: "generalEmail",
      title: "General email",
      type: "string",
      initialValue: "happymiplab@gmail.com",
    }),
    defineField({
      name: "labPhone",
      title: "Laboratory phone",
      type: "string",
      initialValue: "+82 31-400-4629",
    }),
    defineField({
      name: "address",
      title: "Postal address",
      type: "text",
      rows: 3,
      initialValue:
        "Room 325, Science and Technology Building 1, Hanyang University ERICA, 55 Hanyangdaehak-ro, Sangnok-gu, Ansan-si, Gyeonggi-do 15588, Republic of Korea",
    }),
    defineField({
      name: "mapUrl",
      title: "Map URL",
      type: "url",
    }),
  ],
  preview: {
    prepare() {
      return { title: "MIPL website settings" };
    },
  },
});

