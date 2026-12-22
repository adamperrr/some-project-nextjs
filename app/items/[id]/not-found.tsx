import { StatusPage } from "@/components/status/StatusPage";

export default function ItemNotFound() {
  return (
    <StatusPage
      eyebrow="404 — Not found"
      title="Item not found"
      description="The item you requested does not exist or may have been removed."
      backHref="/items"
      backLabel="Back to items"
    />
  );
}
