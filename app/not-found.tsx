import { StatusPage } from "@/components/status/StatusPage";

export default function NotFound() {
  return (
    <StatusPage
      eyebrow="404 — Not found"
      title="Page not found"
      description="The page you requested does not exist or may have been moved."
      backHref="/"
      backLabel="Back to Home"
    />
  );
}
