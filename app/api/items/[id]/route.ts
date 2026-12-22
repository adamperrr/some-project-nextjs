import { getItemById } from "@/lib/items-store";

export async function GET(
  _request: Request,
  context: RouteContext<"/api/items/[id]">,
) {
  const { id } = await context.params;
  const item = getItemById(id);

  if (!item) {
    return Response.json(
      { error: `Item with id '${id}' was not found.` },
      { status: 404 },
    );
  }

  return Response.json(item, {
    headers: { "Cache-Control": "no-store" },
  });
}
