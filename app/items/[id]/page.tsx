"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ApiRequestError, getItemById } from "@/lib/api/items";
import type { Item } from "@/lib/types/item";
import { StatusPage } from "@/components/status/StatusPage";

function ItemDetailsContent() {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<Item | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<{
    message: string;
    status: number | null;
  } | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadItem() {
      try {
        setItem(await getItemById(id, controller.signal));
      } catch (caughtError) {
        if (
          caughtError instanceof DOMException &&
          caughtError.name === "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof ApiRequestError
            ? { message: caughtError.message, status: caughtError.status }
            : {
                message:
                  caughtError instanceof Error
                    ? caughtError.message
                    : "Unknown error.",
                status: null,
              },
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
      <StatusPage
        eyebrow={error.status === 404 ? "404 — Not found" : "Request error"}
        title={error.status === 404 ? "Item not found" : "Could not load item"}
        description={error.message}
        backHref="/items"
        backLabel="Back to items"
      />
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
