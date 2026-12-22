import type { Item } from "@/lib/types/item";

const items: Item[] = [
  {
    id: "welcome",
    title: "Welcome to Some project",
    content:
      "This item demonstrates public content loaded from the in-memory API.",
    public: true,
  },
  {
    id: "nextjs-architecture",
    title: "Next.js application structure",
    content:
      "The project separates pages, components, API Route Handlers, and server-side data for clear maintainability.",
    public: true,
  },
  {
    id: "private-note",
    title: "Private development note",
    content:
      "This item is private and demonstrates handling of both public and non-public records.",
    public: false,
  },
];

export function getItems(): Item[] {
  return items.map((item) => ({ ...item }));
}

export function getItemById(id: string): Item | undefined {
  const item = items.find((candidate) => candidate.id === id);
  return item ? { ...item } : undefined;
}
