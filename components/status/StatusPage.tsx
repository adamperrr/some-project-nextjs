import Link from "next/link";

export function StatusPage({
  eyebrow,
  title,
  description,
  backHref,
  backLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  backHref: string;
  backLabel: string;
}) {
  return (
    <section className="status-page" role="alert">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{description}</p>
      <Link className="primary-link" href={backHref}>
        {backLabel}
      </Link>
    </section>
  );
}
