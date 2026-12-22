# Some project

A Next.js application with a shared header, sidebar, main content area, and footer.

## Development

```powershell
npm run dev
```

Open `http://localhost:3000`.

## Current routes

- `/` - static home page
- `/items` - item list loaded from the API
- `/items/[id]` - item details
- `/api/items` - all items or items filtered with `?public=true|false`
- `/api/items/[id]` - item details by id

## Implementation documentation

Implementation notes are stored in `docs/history/` in chronological order.

## Technology

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
