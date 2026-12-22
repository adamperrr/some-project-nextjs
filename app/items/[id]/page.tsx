"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { Item } from "@/lib/item";

function ItemDetailsContent() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItem() {
      try {
        const response = await fetch(`/api/items/${encodeURIComponent(id)}`, {
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Item was not found."
              : "The item could not be loaded.",
          );
        }

        setItem((await response.json()) as Item);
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

    void loadItem();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <p className="items-status" role="status">
        Loading item…
      </p>
    );
  }

  if (error) {
    return (
      <section className="item-detail">
        <p className="items-status items-status-error" role="alert">
          {error}
        </p>
        <Link className="back-link" href="/items">
          ← Back to items
        </Link>
      </section>
    );
  }

  if (!item) {
    return null;
  }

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

export default function ItemDetailsPage() {
  return (
    <Suspense
      fallback={
        <p className="items-status" role="status">
          Loading item…
        </p>
      }
    >
      <ItemDetailsContent />
    </Suspense>
  );
}
