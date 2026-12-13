"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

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
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    function positionIndicator() {
      if (!nav || !indicator) return;
      const active = nav.querySelector<HTMLElement>('a[aria-current="page"]');
      if (!active || !active.offsetWidth) {
        indicator.removeAttribute("data-visible");
        return;
      }

      // Measure the active link so the same underline can slide between rows as well as columns.
      const inset = Math.min(9, active.offsetWidth * .12);
      indicator.style.width = `${active.offsetWidth - 2 * inset}px`;
      indicator.style.transform = `translate(${active.offsetLeft + inset}px, ${active.offsetTop + active.offsetHeight - 2}px)`;
      indicator.setAttribute("data-visible", "");
    }

    positionIndicator();
    const observer = new ResizeObserver(positionIndicator);
    observer.observe(nav);
    nav.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [pathname, menuOpen]);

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
          ref={navRef}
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
                onNavigate={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
          <span ref={indicatorRef} className="navIndicator" aria-hidden="true" />
        </nav>
      </div>
    </header>
  );
}
