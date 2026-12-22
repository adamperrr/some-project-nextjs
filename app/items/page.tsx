"use client";

import { useEffect, useState } from "react";
import { ItemCard } from "@/components/items/ItemCard";
import { ItemStatus } from "@/components/items/ItemStatus";
import { getItems } from "@/lib/api/items";
import type { Item, ItemVisibilityFilter } from "@/lib/types/item";

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState<ItemVisibilityFilter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      setLoading(true);
      setError(null);

      try {
        setItems(await getItems(filter, controller.signal));
      } catch (caughtError) {
        if (
          caughtError instanceof DOMException &&
          caughtError.name === "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof Error ? caughtError.message : "Unknown error.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadItems();
    return () => controller.abort();
  }, [filter]);

  return (
    <section className="items-page">
      <div className="items-heading">
        <div>
          <p className="eyebrow">API example</p>
          <h1>Items</h1>
        </div>

        <label className="filter-control">
          <span>Visibility</span>
          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as ItemVisibilityFilter)
            }
          >
            <option value="all">All items</option>
            <option value="true">Public only</option>
            <option value="false">Private only</option>
          </select>
        </label>
      </div>

      <ItemStatus loading={loading} error={error} />

      {!loading && !error && (
        <div className="items-grid">
          {items.length > 0 ? (
            items.map((item) => <ItemCard key={item.id} item={item} />)
          ) : (
            <p className="items-status">No items match this filter.</p>
          )}
        </div>
      )}
    </section>
  );
}
