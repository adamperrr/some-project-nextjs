import Link from "next/link";

export function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Main navigation">
      <nav className="sidebar-nav">
        <Link href="/" className="nav-link" aria-current="page">
          Home
        </Link>
        <Link href="/items" className="nav-link">
          Items
        </Link>
      </nav>
    </aside>
  );
}
