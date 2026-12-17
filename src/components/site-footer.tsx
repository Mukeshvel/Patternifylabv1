import Link from "next/link";
import { ThemeControls } from "@/components/theme-controls";

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footerInner">
        <div>
          <strong>Patternify Lab</strong>
          <span> · Open learning, built together.</span>
        </div>
        <nav className="footerLinks" aria-label="Footer navigation">
          <Link href="/">Learning roadmap</Link>
          <Link href="/about">Contribute</Link>
        </nav>
        <ThemeControls />
      </div>
    </footer>
  );
}
