"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ProgressHeader } from "@/app/progress/ProgressHeader";

const navigation = [
  { href: "/", label: "Learn" },


  { href: "/pattern-guide", label: "Pattern Guide" },
  { href: "/practice", label: "Practice" },
  { href: "/progress", label: "My Progress" },
  { href: "/about", label: "Contribute" }
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  if (pathname === "/progress") return <ProgressHeader />;

  return (
    <header className="siteHeader">
      <div className="headerInner">
        <Link className="brand" href="/" aria-label="Patternify Lab home" onClick={() => setMenuOpen(false)}>
          <Image src="/icon.png" className="brandMark" alt="" width={56} height={56} />
          <span>
            Patternify Lab
            <span className="brandSub"> · learn by seeing</span>
          </span>
        </Link>
        <button
          className="navToggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close menu" : "Explore"}
        </button>
        <nav
          id="primary-navigation"
          className={"siteNav" + (menuOpen ? " siteNavOpen" : "")}
          aria-label="Main navigation"
        >
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link
                key={item.href}
                className={"navLink" + (active ? " navLinkActive" : "")}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
