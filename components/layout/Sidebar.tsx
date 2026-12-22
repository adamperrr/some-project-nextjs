import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <nav>
        <Link href="/" className="nav-link" aria-current="page">
          Home
        </Link>
      </nav>
    </aside>
  );
}
