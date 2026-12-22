import type { ApiError, Item, ItemVisibilityFilter } from "@/lib/types/item";

export class ApiRequestError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ApiRequestError";
  }
}

async function readError(
  response: Response,
  fallback: string,
): Promise<string> {
  try {
    const body = (await response.json()) as ApiError;
    return body.error || fallback;
  } catch {
    return fallback;
  }
}

export async function getItems(
  visibility: ItemVisibilityFilter = "all",
  signal?: AbortSignal,
): Promise<Item[]> {
  const query = visibility === "all" ? "" : `?public=${visibility}`;
  const response = await fetch(`/api/items${query}`, {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new ApiRequestError(
      await readError(response, "The items could not be loaded."),
      response.status,
    );
  }

  return (await response.json()) as Item[];
}

export async function getItemById(
  id: string,
  signal?: AbortSignal,
): Promise<Item> {
  const response = await fetch(`/api/items/${encodeURIComponent(id)}`, {
    cache: "no-store",
    signal,
  });

  if (!response.ok) {
    throw new ApiRequestError(
      await readError(
        response,
        response.status === 404
          ? "Item was not found."
          : "The item could not be loaded.",
      ),
      response.status,
    );
  }

  return (await response.json()) as Item;
}
