"use client";

import { useEffect, useState } from "react";
import { ItemCard } from "@/components/items/ItemCard";
import { ItemStatus } from "@/components/items/ItemStatus";
import type { Item } from "@/lib/item";

export default function ItemsPage() {
  const [items, setItems] = useState<Item[]>([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      setLoading(true);
      setError(null);

      const query = filter === "all" ? "" : `?public=${filter}`;

      try {
        const response = await fetch(`/api/items${query}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("The items could not be loaded.");
        }

        setItems((await response.json()) as Item[]);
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
            onChange={(event) => setFilter(event.target.value)}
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
