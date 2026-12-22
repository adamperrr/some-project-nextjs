import Link from "next/link";
import type { Item } from "@/lib/types/item";

export function ItemCard({ item }: { item: Item }) {
  return (
    <article className="item-card">
      <div className="item-card-header">
        <h2>
          <Link href={`/items/${item.id}`}>{item.title}</Link>
        </h2>
        <span
          className={item.public ? "badge badge-public" : "badge badge-private"}
        >
          {item.public ? "Public" : "Private"}
        </span>
      </div>
      <p>{item.content}</p>
    </article>
  );
}
