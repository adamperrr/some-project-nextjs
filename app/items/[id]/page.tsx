import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ItemDetails } from "@/components/items/ItemDetails";
import { getServerItemById } from "@/lib/server/items";

async function ItemDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await getServerItemById(id);

  if (!item) {
    notFound();
  }

  return <ItemDetails item={item} />;
}

export default function ItemDetailsPage({ params }: PageProps<"/items/[id]">) {
  return (
    <Suspense
      fallback={
        <p className="items-status" role="status">
          Loading item…
        </p>
      }
    >
      <ItemDetailsContent params={params} />
    </Suspense>
  );
}
