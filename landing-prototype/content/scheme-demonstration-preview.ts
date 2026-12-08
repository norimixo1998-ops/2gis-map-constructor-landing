import type { SchemeDemonstrationProps } from "../components/scheme-demonstration/SchemeDemonstration";

const items: SchemeDemonstrationProps["items"] = Array.from({ length: 4 }, () => ({
  title: "Заголовок",
  description: "Описание",
}));

const base = {
  title: "Заголовок",
  description: "Описание",
} satisfies Omit<SchemeDemonstrationProps, "items" | "id" | "footer">;

export const schemeDemonstrationPreview: SchemeDemonstrationProps[] = [
  {
    ...base,
    id: "scheme-four",
    items,
    footer: {
      text: "Текст",
      action: { label: "Кнопка", href: "#scheme-four" },
    },
  },
  {
    ...base,
    id: "scheme-three",
    items: items.slice(0, 3),
    image: {
      desktop: "/images/scheme-demonstration/placeholder-desktop.svg",
      mobile: "/images/scheme-demonstration/placeholder-mobile-short.svg",
      alt: "",
    },
  },
  { ...base, id: "scheme-two", items: items.slice(0, 2) },
];
