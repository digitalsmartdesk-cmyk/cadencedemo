"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "About" },
  { href: "/portrait", label: "Portrait" },
  { href: "/choice-sheet", label: "Choice Sheet" },
];

/** Product nav. Forest on the home page, paper elsewhere. No auth in this build, so no user chip. */
export default function Header() {
  const path = usePathname() || "/";
  const dark = path === "/";
  const current = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <header className={"shell" + (dark ? " dark" : "")}>
      <Link className="mark" href="/">Cadence</Link>
      <nav aria-label="Primary">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={current(n.href) ? "is-current" : undefined} aria-current={current(n.href) ? "page" : undefined}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
