# Items API

The Items API is implemented with Next.js Route Handlers. It uses an in-memory store and does not require a database.

## Base URL

The API is available below the application origin:

```text
/api/items
```

## Get all items

```http
GET /api/items
```

Optional query parameter:

| Parameter | Values            | Description                 |
| --------- | ----------------- | --------------------------- |
| `public`  | `true` or `false` | Filters items by visibility |

Examples:

```text
GET /api/items
GET /api/items?public=true
GET /api/items?public=false
```

Successful response: `200 OK`

```json
[
  {
    "id": "welcome",
    "title": "Welcome to Some project",
    "content": "Public item content.",
    "public": true
  }
]
```

## Get one item

```http
GET /api/items/{id}
```

Successful response: `200 OK`

```json
{
  "id": "welcome",
  "title": "Welcome to Some project",
  "content": "Public item content.",
  "public": true
}
```

Error responses:

| Status | Description                                       |
| ------ | ------------------------------------------------- |
| `400`  | The `public` query parameter has an invalid value |
| `404`  | The item with the requested id does not exist     |

## Client functions

The browser code uses `lib/api/items.ts`:

- `getItems(visibility, signal)`
- `getItemById(id, signal)`

The shared data model is in `lib/types/item.ts`.

## OpenAPI

A machine-readable OpenAPI description is available in `docs/api/items.openapi.yaml`.
