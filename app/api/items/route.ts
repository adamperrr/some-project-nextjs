import { getItems } from "@/lib/items-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const publicFilter = searchParams.get("public");

  if (
    publicFilter !== null &&
    publicFilter !== "true" &&
    publicFilter !== "false"
  ) {
    return Response.json(
      { error: "The public query parameter must be true or false." },
      { status: 400 },
    );
  }

  let items = getItems();

  if (publicFilter === "true") {
    items = items.filter((item) => item.public);
  } else if (publicFilter === "false") {
    items = items.filter((item) => !item.public);
  }

  return Response.json(items, {
    headers: { "Cache-Control": "no-store" },
  });
}
