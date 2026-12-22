# 03. In-memory Items API

## Goal

Add a simple frontend and API for items stored in server memory. No database is used at this stage.

## Structure

- `lib/types/item.ts` defines `Item`, `ItemVisibilityFilter`, and `ApiError`.
- `lib/api/items.ts` contains browser-side API client functions.
- `lib/items-store.ts` contains the in-memory item collection.
- `app/api/items/route.ts` exposes `GET /api/items`.
- `app/api/items/[id]/route.ts` exposes `GET /api/items/[id]`.
- `app/items/page.tsx` displays items through `getItems()`.
- `app/items/[id]/page.tsx` displays one item through `getItemById()`.
- `components/items/` contains reusable item presentation components.
- `docs/api/items.md` describes the REST endpoints.
- `docs/api/items.openapi.yaml` provides a machine-readable OpenAPI description.

## Item model

```ts
{
  id: string;
  title: string;
  content: string;
  public: boolean;
}
```

## API client

Frontend components do not construct item endpoints with direct `fetch` calls. They use:

- `getItems(visibility, signal)` for `/api/items`
- `getItemById(id, signal)` for `/api/items/{id}`

## API behavior

- `GET /api/items` returns all items.
- `GET /api/items?public=true` returns only public items.
- `GET /api/items?public=false` returns only private items.
- `GET /api/items/[id]` returns one item or a `404` response.

The `/items` and `/items/[id]` routes fetch data from these APIs in the browser.

## Server and client rendering

The item-details route is now split:

- `app/items/[id]/page.tsx` is a Server Component. It resolves `params`, calls the async Server Function `getServerItemById()` from `lib/server/items.ts`, and calls `notFound()` when the item is missing.
- `lib/server/items.ts` begins with `"use server"`; every exported function is a server-only async Server Function used for server-side item lookup.
- `components/items/ItemDetails.tsx` is a server-rendered presentation component. It does not need a client boundary because it has no browser interaction or state.
- `app/items/page.tsx` remains a Client Component because it fetches API data and changes the visibility filter interactively.

## Status pages

All not-found and request-error screens use `components/status/StatusPage.tsx`.

- `app/not-found.tsx` handles routes outside the application's defined pages.
- `app/items/[id]/not-found.tsx` handles item-route not-found files.
- Missing item ids call `notFound()` and use the item-route not-found file.

## Memory limitation

Items are kept only in a module-level array. Changes or restarts of the Next.js server can reset the data. A database will be added in a later implementation step.
