import Link from "next/link";
import type { Item } from "@/lib/types/item";

export function ItemDetails({ item }: { item: Item }) {
  return (
    <article className="item-detail">
      <Link className="back-link" href="/items">
        ← Back to items
      </Link>

      <p className="eyebrow">Item details</p>

      <div className="item-detail-heading">
        <h1>{item.title}</h1>
        <span
          className={item.public ? "badge badge-public" : "badge badge-private"}
        >
          {item.public ? "Public" : "Private"}
        </span>
      </div>

      <p className="item-detail-content">{item.content}</p>
    </article>
  );
}
