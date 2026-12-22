# 03. In-memory Items API

## Goal

Add a simple frontend and API for items stored in server memory. No database is used at this stage.

## Structure

- `lib/item.ts` defines the `Item` type.
- `lib/items-store.ts` contains the in-memory item collection.
- `app/api/items/route.ts` exposes `GET /api/items`.
- `app/api/items/[id]/route.ts` exposes `GET /api/items/[id]`.
- `app/items/page.tsx` displays items fetched in the browser.
- `app/items/[id]/page.tsx` displays one item by id.
- `components/items/` contains reusable item presentation components.

## Item model

```ts
{
  id: string;
  title: string;
  content: string;
  public: boolean;
}
```

## API behavior

- `GET /api/items` returns all items.
- `GET /api/items?public=true` returns only public items.
- `GET /api/items?public=false` returns only private items.
- `GET /api/items/[id]` returns one item or a `404` response.

The `/items` and `/items/[id]` routes fetch data from these APIs in the browser.

## Memory limitation

Items are kept only in a module-level array. Changes or restarts of the Next.js server can reset the data. A database will be added in a later implementation step.
